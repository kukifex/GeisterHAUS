/* GeisterHAUS - licht.js: the picture. PixiJS 8 is the renderer; everything drawn goes through the shaders in this file.

   One frame:
     1 G buffer    all sprites of the room: colour | direction (normal) + height | glow + gloss          (3 textures at once)
     2 light       every lantern is a square with its own radius; each point looks towards the lantern through the height map:
                   furniture throws real, soft shadows. Low resolution; stores light colour and light direction separately, so that
                   the relief (wallpaper, wood, cloth) is computed sharp in step 4.
     3 fog         a small texture remembers where fingers have pushed the fog aside
     4 picture     colour x (moonlight + lanterns) + glow + fog
     5 ghosts      springy nets (geist.js), see-through, bend what is behind them; furniture nearer than the ghost hides it
     6 shine       additive sprites: light beams, dust, sparks, halos
     7 screen      bloom, colour grading, soft edges, then the controls on top

   Batch b (GH.bild.b), filled anew every frame:
     b.bild(phase, sprite, x, y, { rot, sx, sy, z, dick, a, ton, leucht })      phase: 'welt' | 'glanz' | 'vorn' | 'ui'
     b.netz(phase, sprite, cols, rows, fn(u, v, out), opt)                       bent sprite (curtains, ghosts)
     b.licht(x, y, z, radius, [r, g, b], strength, shadow)
   Heights are 0..1 = 0..400 world units in front of the back wall. */
(function () {
    'use strict';
    const GH = window.GH, P = window.PIXI, B = GH.bild = {};
    const MAXV = 24000, MAXI = 60000, VS = 14, MAXL = 24;
    B.breite = 0; B.hoehe = 0; B.messung = { zeichnen: 0, dreiecke: 0 };

    // ---------- quality steps: picture scale, light lines, shadow steps, particles, bloom ----------
    B.STUFEN = [
        { bild: .62, licht: 200, schritte: 7, teilchen: .35, bloom: false },
        { bild: .8, licht: 250, schritte: 9, teilchen: .5, bloom: true },
        { bild: 1, licht: 310, schritte: 11, teilchen: .75, bloom: true },
        { bild: 1.25, licht: 380, schritte: 14, teilchen: 1, bloom: true },
        { bild: 1.6, licht: 460, schritte: 18, teilchen: 1, bloom: true }];
    Object.defineProperty(B, 'q', { get: () => B.STUFEN[GH.klemm(GH.einst.stufe, 0, 4)] });

    // ---------- shaders ----------
    const KOPF = '#version 300 es\nprecision highp float;\nprecision highp int;\n';
    const V_STAPEL = KOPF + `
in vec2 aPos; in vec2 aUV; in vec4 aZ; in vec4 aFarbe; in vec2 aMehr;
out vec2 vUV; out vec2 vBild; out vec4 vZ; out vec4 vFarbe; out vec2 vMehr;
uniform vec4 uSicht;      // half width, height, flip, time
void main(){ vUV=aUV; vZ=aZ; vFarbe=aFarbe; vMehr=aMehr;
    vec2 p=vec2(aPos.x/uSicht.x, aPos.y/uSicht.y*2.-1.); vBild=p*.5+.5; gl_Position=vec4(p.x,p.y*uSicht.z,0.,1.); }`;
    const F_PUFFER = KOPF + `
in vec2 vUV; in vec4 vZ; in vec4 vFarbe; in vec2 vMehr;
layout(location=0) out vec4 oF; layout(location=1) out vec4 oN; layout(location=2) out vec4 oM;
uniform sampler2D uFarb; uniform sampler2D uNorm;
void main(){ vec4 c=texture(uFarb,vUV); if(c.a<.004) discard; vec4 n=texture(uNorm,vUV);
    float a=c.a*vFarbe.a; vec2 d=n.xy*2.-1.; d.x*=vMehr.x; d=vec2(d.x*vZ.z-d.y*vZ.w, d.x*vZ.w+d.y*vZ.z);
    float h=clamp(vZ.x+n.z*vZ.y,0.,1.); float leucht=max(0.,n.w*2.-1.), glanz=n.w<.5?1.-n.w*2.:0.;
    oF=vec4(c.rgb*vFarbe.rgb*vFarbe.a,a); oN=vec4((d*.5+.5)*a,h*a,a); oM=vec4(clamp(leucht*(1.+vMehr.y)+max(0.,vMehr.y)*.25,0.,1.)*a,glanz*a,0.,a); }`;
    const F_GLANZ = KOPF + `
in vec2 vUV; in vec4 vFarbe; out vec4 o; uniform sampler2D uFarb;
void main(){ vec4 c=texture(uFarb,vUV); o=vec4(c.rgb*vFarbe.rgb,c.a)*vFarbe.a; o.a=0.; }`;
    const F_EINFACH = KOPF + `
in vec2 vUV; in vec4 vFarbe; out vec4 o; uniform sampler2D uFarb;
void main(){ vec4 c=texture(uFarb,vUV); o=vec4(c.rgb*vFarbe.rgb,c.a)*vFarbe.a; }`;

    const V_LICHT = KOPF + `
in vec2 aPos; in vec4 aL; in vec4 aF; in vec2 aS; out vec2 vP; flat out vec4 vL; flat out vec4 vF; flat out vec2 vS;
uniform vec4 uSicht;
void main(){ vP=aPos; vL=aL; vF=aF; vS=aS; gl_Position=vec4(aPos.x/uSicht.x, aPos.y/uSicht.y*2.-1.,0.,1.); }`;
    const F_LICHT = KOPF + `
in vec2 vP; flat in vec4 vL; flat in vec4 vF; flat in vec2 vS;
layout(location=0) out vec4 oL; layout(location=1) out vec4 oR;
uniform vec4 uSicht; uniform sampler2D uN; uniform float uSkala;
float hoehe(vec2 p){ return texture(uN,vec2(p.x/uSicht.x*.5+.5,p.y/uSicht.y)).b; }
void main(){
    float h=hoehe(vP); vec3 d=vec3(vL.xy-vP,(vL.z-h)*400.); float e2=dot(d,d)/(vL.w*vL.w); if(e2>1.) discard;
    float a=1.-e2; a=a*a*(.30+.70/(1.+e2*6.)); float s=1.;
    if(vS.x>0. && vL.z>h+.02){
        // walk towards the lantern, only as far as anything can be high enough to stand in the way
        float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        float ende=min(1.,(.93-h)/(vL.z-h)), dunkel=0.; float n=vS.x;
        for(float i=0.;i<n;i+=1.){ float t=(i+j)/n; t=t*t*.6+t*.4; t*=ende; float r=h+.012+(vL.z-h)*t; float hh=hoehe(vP+(vL.xy-vP)*t);
            dunkel=max(dunkel,clamp((hh-r)/(.022+t*.30),0.,1.)); }
        s=1.-dunkel*.92; }
    float k=a*s*vF.a*uSkala; vec3 r=normalize(d);
    oL=vec4(vF.rgb*k,1.); oR=vec4((r.xy)*k,abs(r.z)*k,1.); }`;

    const V_VOLL = KOPF + `
in vec2 aPos; out vec2 vUV; uniform float uFlip; void main(){ vUV=aPos*.5+.5; gl_Position=vec4(aPos.x,aPos.y*uFlip,0.,1.); }`;
    const F_WEICH = KOPF + `
in vec2 vUV; out vec4 o; uniform sampler2D uT; uniform vec4 uD; uniform vec4 uK;     // uD: step xy, weight of threshold, only channel .b
void main(){ vec4 s=vec4(0.); float g=0.; for(int i=-4;i<=4;i++){ float w=exp(-float(i*i)/8.); vec4 c=texture(uT,vUV+uD.xy*float(i)); if(uK.y>.5) c=vec4(c.b); if(uK.z>.5) c=vec4(c.r*c.a); s+=c*w; g+=w; }
    s/=g; if(uK.x>0.){ float l=max(s.r,max(s.g,s.b)); s.rgb*=smoothstep(uK.x,uK.x+.5,l); } o=s; }`;
    // drawing -> relief: three widths of blur added up give soft, clay-like edges; the brightness of the paint adds grain and weave
    // (gloss counts downwards from .5, glow upwards: a soft edge between glowing and plain never passes through 'shiny')
    const F_RELIEF = KOPF + `
in vec2 vUV; out vec4 o; uniform sampler2D uC; uniform sampler2D uT; uniform sampler2D uM; uniform sampler2D uG; uniform vec4 uP;  // texel xy, strength, grain
float h1(vec2 p){ vec2 e=uP.xy; vec4 a=texture(uT,p),b=texture(uT,p+vec2(e.x,0.)),c=texture(uT,p-vec2(e.x,0.)),d=texture(uT,p+vec2(0.,e.y)),f=texture(uT,p-vec2(0.,e.y));
    return (a.r*a.a*2.+b.r*b.a+c.r*c.a+d.r*d.a+f.r*f.a)/6.; }
float H(vec2 p){ return h1(p)*.20+texture(uM,p).r*.38+texture(uG,p).r*.62; }
float L(vec2 p){ vec4 c=texture(uC,p); return dot(c.rgb,vec3(.35,.5,.15)); }
void main(){ vec2 e=uP.xy*1.5; vec4 t=texture(uT,vUV);
    vec2 g=vec2(H(vUV+vec2(e.x,0.))-H(vUV-vec2(e.x,0.)),H(vUV+vec2(0.,e.y))-H(vUV-vec2(0.,e.y)))*uP.z;
    vec2 e2=uP.xy; g+=vec2(L(vUV+vec2(e2.x,0.))-L(vUV-vec2(e2.x,0.)),L(vUV+vec2(0.,e2.y))-L(vUV-vec2(0.,e2.y)))*uP.w;
    vec3 n=normalize(vec3(-g,1.)); float l=t.g, gl=t.b; o=vec4(n.xy*.5+.5,t.r,l>.02?.5+l*.5:.5-gl*.5); }`;
    const F_NEBEL = KOPF + `
in vec2 vUV; out vec4 o; uniform sampler2D uT; uniform vec4 uF[8]; uniform vec4 uD;   // finger: x y (0..1) vx vy; uD: dt, aspect, -, -
void main(){ vec4 a=texture(uT,vUV); a=texture(uT,vUV-a.xy*uD.x*.35); vec2 e=vec2(.01,.016);
    vec4 n=(texture(uT,vUV+vec2(e.x,0.))+texture(uT,vUV-vec2(e.x,0.))+texture(uT,vUV+vec2(0.,e.y))+texture(uT,vUV-vec2(0.,e.y)))*.25;
    a=mix(a,n,.12); a.xy*=exp(-1.1*uD.x); a.z*=exp(-.45*uD.x);
    for(int i=0;i<8;i++){ vec2 d=(vUV-uF[i].xy)*vec2(uD.y,1.); float k=exp(-dot(d,d)*140.); a.xy+=uF[i].zw*k*uD.x*5.; a.z+=k*min(length(uF[i].zw)*3.+.25*step(-.5,uF[i].x),1.)*uD.x*2.4; }
    a.xy=clamp(a.xy,-1.5,1.5); a.z=min(a.z,1.); o=a; }`;
    const F_BILD = KOPF + `
in vec2 vUV; out vec4 o;
uniform sampler2D uF, uN, uM, uL, uR, uAO, uFog, uRausch;
uniform vec4 uOben, uUnten, uMond, uNebel, uZ;     // sky-side ambient, floor-side ambient, moon colour+strength, fog colour+amount, time width/1000 1/lightscale fogtop
uniform vec4 uMondR;                                // moon direction, outline strength
void main(){
    vec4 f=texture(uF,vUV), n=texture(uN,vUV), m=texture(uM,vUV);
    vec3 N=vec3(n.xy*2.-1.,0.); N.z=sqrt(max(.05,1.-dot(N.xy,N.xy)));
    vec2 e=.75/vec2(textureSize(uL,0)); vec3 L=vec3(0.),R=vec3(0.);              // four soft samples swallow the dither of the shadow steps
    for(int i=0;i<4;i++){ vec2 q=vUV+vec2(i<2?-1.:1.,(i&1)==0?-1.:1.)*e; L+=texture(uL,q).rgb; R+=texture(uR,q).rgb; } L*=.25*uZ.z; R*=.25*uZ.z;
    float lr=length(R); vec3 D=lr>.0001?R/lr:vec3(0.,0.,1.); float lm=max(L.r,max(L.g,L.b)); L*=lm>.8?(.8+(lm-.8)/(1.+(lm-.8)*.85))/lm:1.;   // many lanterns: brighter, never white
    float nl=max(0.,dot(N,D)), nd=.12+1.05*nl;
    float ao=clamp(1.-(texture(uAO,vUV).b-n.b)*1.7,.42,1.08);
    vec3 amb=mix(uOben.rgb,uUnten.rgb,smoothstep(.1,.95,vUV.y-N.y*.22)); float mo=max(0.,dot(N,normalize(uMondR.xyz)));
    vec3 licht=amb*ao*(.72+.28*N.z)+uMond.rgb*uMond.a*mo*mo*ao*1.15;
    vec3 warm=mix(f.rgb,vec3(dot(f.rgb,vec3(.34,.5,.16)))*1.12,.36);                // lantern light keeps its own colour even on a violet wall
    vec3 c=f.rgb*licht+warm*L*nd;
    float rand=1.-N.z; c+=(uMond.rgb*.12+L*.07)*rand*uMondR.w*(.35+f.rgb);        // edges catch a little light: outlines always stay readable
    vec3 V=vec3(0.,0.,1.), Hv=normalize(D+V); float sp=pow(max(0.,dot(N,Hv)),42.)*m.g; vec3 Hm=normalize(normalize(uMondR.xyz)+V);
    c+=L*sp*1.15+uMond.rgb*pow(max(0.,dot(N,Hm)),26.)*m.g*.5*ao;
    c+=f.rgb*m.r*1.55;
    // fog: rolls over the floor, glows in the light, moves aside for fingers
    vec4 w=texture(uFog,vUV); vec2 q=vec2(vUV.x*uZ.y,vUV.y)-w.xy*.10; float t=uZ.x;
    float r=texture(uRausch,q*vec2(.55,1.1)+vec2(t*.011,t*.004)).r*.55+texture(uRausch,q*vec2(1.3,2.3)+vec2(-t*.019,t*.007)).r*.3+texture(uRausch,q*vec2(2.9,4.6)+vec2(t*.03,0.)).r*.15;
    float boden=smoothstep(uZ.w,1.02,vUV.y+(r-.5)*.34); float dicht=boden*smoothstep(.30,.74,r+boden*.22)*uNebel.a*(1.-.85*w.z);
    dicht*=1.-smoothstep(.75,1.,n.b)*.5; dicht+=smoothstep(.42,.8,r)*.055*uNebel.a;
    c=mix(c,uNebel.rgb*(amb*1.25+L*.85+.05),clamp(dicht,0.,.85));
    o=vec4(c,1.); }`;
    const F_GEIST = KOPF + `
in vec2 vUV; in vec2 vBild; in vec4 vZ; in vec4 vFarbe; in vec2 vMehr; out vec4 o;
uniform sampler2D uFarb, uNorm, uN, uL, uR, uHinten; uniform vec4 uZ;               // time, -, 1/lightscale, -
void main(){ vec4 c=texture(uFarb,vUV); if(c.a<.004) discard; vec4 t=texture(uNorm,vUV); float vor=texture(uN,vBild).b;
    float da=smoothstep(-.05,.02,vZ.x-vor); if(da<.01) discard;                        // furniture in front hides it
    vec3 N=vec3(t.xy*2.-1.,0.); N.x*=vMehr.x; N.z=sqrt(max(.05,1.-dot(N.xy,N.xy)));
    vec3 L=texture(uL,vBild).rgb*uZ.z, R=texture(uR,vBild).rgb*uZ.z; float lr=length(R); vec3 D=lr>.0001?R/lr:vec3(0.,0.,1.);
    vec3 b=c.rgb/c.a*vFarbe.rgb; float leucht=max(0.,t.w*2.-1.); float a=c.a;
    float rand=pow(1.-N.z,1.5); float hell=vZ.y;                                        // vZ.y = own glow 0..1, vMehr.y = solidity
    float lm=max(L.r,max(L.g,L.b)); L*=lm>.5?(.5+(lm-.5)/(1.+(lm-.5)*1.4))/lm:1.; vec3 innen=b*(.90+.18*hell)*(.80+.25*N.z)+b*L*(.05+.30*max(0.,dot(N,D)))+mix(b,vec3(1.),.40)*rand*(.38+.2*hell);
    float sp=pow(max(0.,dot(N,normalize(D+vec3(0.,0.,1.)))),30.); innen+=L*sp*.4+vec3(.75,.85,1.)*pow(max(0.,dot(N,normalize(vec3(-.45,-.65,.75)))),22.)*.34;
    innen+=b*leucht*.8;
    vec3 hinten=texture(uHinten,clamp(vBild+N.xy*.022,0.,1.)).rgb*mix(vec3(1.),b,.45)*1.12+b*.10;
    float deck=mix(clamp(vMehr.y+rand*.35,0.,1.),1.,leucht);
    o=vec4(mix(hinten,innen,deck),1.)*a*da*vFarbe.a; }`;
    const F_ENDE = KOPF + `
in vec2 vUV; out vec4 o; uniform sampler2D uT, uB; uniform vec4 uZ; uniform vec4 uBlende;   // time, bloom, saturation, aspect | circle x y r(0..) dark
void main(){ vec3 c=texture(uT,vUV).rgb; c+=texture(uB,vUV).rgb*uZ.y;
    c=c*(1.+c*.10)/(1.+c*.46); c=pow(max(c,0.),vec3(.94)); float g=dot(c,vec3(.3,.55,.15)); c=mix(vec3(g),c,uZ.z);
    vec2 p=vUV-.5; c*=1.-dot(p,p)*vec3(.62,.58,.40);
    float d=length((vUV-uBlende.xy)*vec2(uZ.w,1.)); c=mix(c,vec3(.075,.05,.20),(1.-smoothstep(uBlende.z+.004,uBlende.z-.05,d))*uBlende.w);
    c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+uZ.x)*43758.5453)-.5)/200.; o=vec4(c,1.); }`;

    // ---------- set-up ----------
    let R = null, gl = null, flott = false;
    const U = (werte) => { const o = {}; for (const k in werte) { const v = werte[k]; o[k] = typeof v === 'number' ? { value: v, type: 'f32' } : v.length > 4 ? { value: new Float32Array(v), type: 'vec4<f32>', size: v.length / 4 } : { value: new Float32Array(v), type: 'vec4<f32>' }; } return new P.UniformGroup(o); };
    const mach = (v, f, werte, tex) => { const u = U(werte); const r = { u }; for (const t of tex) { r[t] = leer; } const s = P.Shader.from({ gl: { vertex: v, fragment: f }, resources: r }); s.u = u.uniforms; s.gruppe = u; return s; };
    const zustand = misch => { const s = new P.State(); s.blend = misch !== 'keine'; if (s.blend) { s.blendMode = misch; } s.culling = false; s.depthTest = false; return s; };
    let leer, Z, G = {}, S = {}, ziel = {}, V, I, VL, IL, voll, rausch;
    const quelle = (b, h, format, filter) => new P.TextureSource({ width: b, height: h, format: format || 'rgba8unorm', scaleMode: filter || 'linear', addressMode: 'clamp-to-edge', antialias: false, autoGarbageCollect: false, alphaMode: 'no-premultiply-alpha' });
    const auffang = (...q) => { const t = new P.RenderTarget({ colorTextures: q }); t.q = q; return t; };

    B.start = async feld => {
        R = new P.WebGLRenderer();
        await R.init({ canvas: feld, width: 64, height: 64, resolution: 1, antialias: false, preferWebGLVersion: 2, powerPreference: 'high-performance', backgroundColor: 0x0d0b33, clearBeforeRender: false, eventMode: 'none', eventFeatures: { move: false, globalMove: false, click: false, wheel: false }, textureGCActive: false, preserveDrawingBuffer: GH.frage.has('bilder') || GH.frage.has('demo') });
        gl = R.gl; B.renderer = R;
        flott = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));
        gl.getExtension('OES_texture_float_linear');
        B.flott = flott; B.karte = (() => { const e = gl.getExtension('WEBGL_debug_renderer_info'); return e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : ''; })();
        feld.addEventListener('webglcontextlost', ev => { ev.preventDefault(); setTimeout(() => location.reload(), 400); });      // drawings are not kept: start again, the save is safe
        leer = quelle(1, 1); Z = { keine: zustand('keine'), normal: zustand('normal'), plus: zustand('add') };
        const attr = (buf, liste, st) => { const a = {}; let o = 0; for (const [n, k] of liste) { a[n] = { buffer: buf, format: 'float32x' + k, stride: st * 4, offset: o * 4 }; o += k; } return a; };
        V = new Float32Array(MAXV * VS); I = new Uint16Array(MAXI);
        const vb = new P.Buffer({ data: V, usage: P.BufferUsage.VERTEX | P.BufferUsage.COPY_DST, shrinkToFit: false }), ib = new P.Buffer({ data: I, usage: P.BufferUsage.INDEX | P.BufferUsage.COPY_DST, shrinkToFit: false });
        G.stapel = new P.Geometry({ attributes: attr(vb, [['aPos', 2], ['aUV', 2], ['aZ', 4], ['aFarbe', 4], ['aMehr', 2]], VS), indexBuffer: ib }); G.vb = vb; G.ib = ib;
        VL = new Float32Array(MAXL * 4 * 12); IL = new Uint16Array(MAXL * 6); for (let i = 0; i < MAXL; i++) { IL.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3], i * 6); }
        const vl = new P.Buffer({ data: VL, usage: P.BufferUsage.VERTEX | P.BufferUsage.COPY_DST });
        G.licht = new P.Geometry({ attributes: attr(vl, [['aPos', 2], ['aL', 4], ['aF', 4], ['aS', 2]], 12), indexBuffer: IL }); G.vl = vl;
        voll = new P.Geometry({ attributes: { aPos: { buffer: new Float32Array([-1, -1, 3, -1, -1, 3]), format: 'float32x2' } } });
        // Pixi only writes shader errors to the console: here they are found, so that every test turns red
        const quellen = { V_STAPEL, V_LICHT, V_VOLL, F_PUFFER, F_GLANZ, F_EINFACH, F_LICHT, F_WEICH, F_RELIEF, F_NEBEL, F_BILD, F_GEIST, F_ENDE };
        if (GH.frage.has('bilder') || GH.frage.has('zeig')) { for (const n in quellen) { const s = gl.createShader(n[0] === 'V' ? gl.VERTEX_SHADER : gl.FRAGMENT_SHADER); gl.shaderSource(s, quellen[n]); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { GH.fehlerMelden(new Error('Shader ' + n + ': ' + gl.getShaderInfoLog(s))); } gl.deleteShader(s); } }
        S.puffer = mach(V_STAPEL, F_PUFFER, { uSicht: [1, 1, 1, 0] }, ['uFarb', 'uNorm']);
        S.glanz = mach(V_STAPEL, F_GLANZ, { uSicht: [1, 1, 1, 0] }, ['uFarb']);
        S.einfach = mach(V_STAPEL, F_EINFACH, { uSicht: [1, 1, 1, 0] }, ['uFarb']);
        S.geist = mach(V_STAPEL, F_GEIST, { uSicht: [1, 1, 1, 0], uZ: [0, 0, 1, 0] }, ['uFarb', 'uNorm', 'uN', 'uL', 'uR', 'uHinten']);
        S.licht = mach(V_LICHT, F_LICHT, { uSicht: [1, 1, 1, 0], uSkala: 1 }, ['uN']);
        S.weich = mach(V_VOLL, F_WEICH, { uFlip: 1, uD: [0, 0, 0, 0], uK: [0, 0, 0, 0] }, ['uT']);
        S.relief = mach(V_VOLL, F_RELIEF, { uFlip: 1, uP: [0, 0, 1, 1] }, ['uC', 'uT', 'uM', 'uG']);
        S.nebel = mach(V_VOLL, F_NEBEL, { uFlip: 1, uF: new Array(32).fill(-9), uD: [0, 1, 0, 0] }, ['uT']);
        S.bild = mach(V_VOLL, F_BILD, { uFlip: 1, uOben: [0, 0, 0, 0], uUnten: [0, 0, 0, 0], uMond: [0, 0, 0, 0], uNebel: [0, 0, 0, 0], uZ: [0, 1, 1, .6], uMondR: [0, 0, 1, 1] }, ['uF', 'uN', 'uM', 'uL', 'uR', 'uAO', 'uFog', 'uRausch']);
        S.ende = mach(V_VOLL, F_ENDE, { uFlip: -1, uZ: [0, .5, 1.1, 1], uBlende: [.5, .5, 2, 0] }, ['uT', 'uB']);
        rausch = macheRausch();
        ziel.nebel = [0, 1].map(() => auffang(quelle(160, 100, flott ? 'rgba16float' : 'rgba8unorm')));
        B.groesse();
        window.addEventListener('resize', () => B.groesse());
    };

    // tileable cloud noise, 256 x 256
    function macheRausch() {
        const n = 256, d = new Uint8Array(n * n * 4), z = GH.wuerfel(77), F = new Float32Array(n * n);
        for (let o = 0; o < 6; o++) {
            const g = 4 << o, r = Array.from({ length: g * g }, z), am = Math.pow(.56, o);
            for (let y = 0; y < n; y++) { for (let x = 0; x < n; x++) { const fx = x / n * g, fy = y / n * g, ix = fx | 0, iy = fy | 0, tx = GH.weich(fx - ix), ty = GH.weich(fy - iy), a = r[iy * g + ix], b = r[iy * g + (ix + 1) % g], c = r[(iy + 1) % g * g + ix], e = r[(iy + 1) % g * g + (ix + 1) % g]; F[y * n + x] += (a + (b - a) * tx + (c - a) * ty + (a - b - c + e) * tx * ty) * am; } }
        }
        let lo = 9, hi = 0; for (const v of F) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
        F.forEach((v, i) => { d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = (v - lo) / (hi - lo) * 255; d[i * 4 + 3] = 255; });
        return new P.BufferImageSource({ resource: d, width: n, height: n, format: 'rgba8unorm', scaleMode: 'linear', addressMode: 'repeat', alphaMode: 'no-premultiply-alpha', autoGarbageCollect: false });
    }

    B.groesse = () => {
        const w = Math.max(320, window.innerWidth), h = Math.max(240, window.innerHeight);
        const dpr = GH.frage.has('dpr') ? +GH.frage.get('dpr') : Math.min(window.devicePixelRatio || 1, 3);
        const s = Math.min(dpr, Math.max(B.q.bild, h < 500 ? B.q.bild * 1.5 : 0)) * (GH.einst.qualitaet === 'hoch' ? 1.25 : 1);
        const pw = Math.round(w * s), ph = Math.round(h * s), lh = Math.min(B.q.licht, ph), lw = Math.round(lh * w / h);
        GH.breit = w / h * 1000;
        if (B.breite === pw && B.hoehe === ph && B.lh === lh) { return; }
        B.breite = pw; B.hoehe = ph; B.lh = lh; R.resize(pw, ph); R.canvas.style.width = '100%'; R.canvas.style.height = '100%';
        for (const k in ziel) { if (k !== 'nebel') { ziel[k].q.forEach(q => q.destroy()); ziel[k].destroy(); delete ziel[k]; } }
        const F = flott ? 'rgba16float' : 'rgba8unorm', hw = Math.ceil(pw / 2), hh = Math.ceil(ph / 2);
        ziel.g = auffang(quelle(pw, ph), quelle(pw, ph), quelle(pw, ph));
        ziel.licht = auffang(quelle(lw, lh, F), quelle(lw, lh, F));
        ziel.bild = auffang(quelle(pw, ph, F)); ziel.halb = auffang(quelle(hw, hh, F));
        ziel.ao1 = auffang(quelle(lw >> 1, lh >> 1)); ziel.ao2 = auffang(quelle(lw >> 1, lh >> 1));
        ziel.b1 = auffang(quelle(hw >> 1, hh >> 1, F)); ziel.b2 = auffang(quelle(hw >> 1, hh >> 1, F));
        GH.melde('groesse');
    };

    // ---------- turning drawings into light-ready pictures ----------
    // farbe, technik: canvases of the same size (stift.js). Returns a page { farb, norm } whose sprites share the two textures.
    B.seite = (farbe, technik, staerke, korn) => {
        const w = farbe.width, h = farbe.height, s = GH.S;
        const ladung = (c, pre) => { const q = new P.CanvasSource({ resource: c, width: c.width, height: c.height, resolution: 1, autoDensity: false, scaleMode: 'linear', addressMode: 'clamp-to-edge', alphaMode: pre ? 'premultiply-alpha-on-upload' : 'no-premultiply-alpha', autoGarbageCollect: false }); R.texture.initSource(q); return q; };
        const farb = ladung(farbe, true), t = ladung(technik, false);
        const F = flott ? 'rgba16float' : 'rgba8unorm', w2 = w >> 1, h2 = h >> 1, w4 = w >> 2, h4 = h >> 2;
        const m1 = auffang(quelle(w2, h2, F)), m2 = auffang(quelle(w2, h2, F)), g1 = auffang(quelle(w4, h4, F)), g2 = auffang(quelle(w4, h4, F)), n = auffang(quelle(w, h));
        const wisch = (von, nach, dx, dy, kanal) => { const u = S.weich.u; u.uD[0] = dx; u.uD[1] = dy; u.uK[0] = 0; u.uK[1] = 0; u.uK[2] = kanal ? 1 : 0; S.weich.resources.uT = von; vollbild(nach, S.weich); };
        const r1 = 1.0 * s, r2 = 3.0 * s;
        wisch(t, m1, r1 / w, 0, true); wisch(m1.q[0], m2, 0, r1 / h, false); wisch(m2.q[0], g1, r2 / w, 0, false); wisch(g1.q[0], g2, 0, r2 / h, false);
        const k = S.relief; k.u.uP[0] = 1 / w; k.u.uP[1] = 1 / h; k.u.uP[2] = 15 * s * (staerke || 1); k.u.uP[3] = 1.5 * (korn == null ? 1 : korn);
        k.resources.uC = farb; k.resources.uT = t; k.resources.uM = m2.q[0]; k.resources.uG = g2.q[0]; vollbild(n, k);
        for (const x of [m1, m2, g1, g2]) { x.q[0].destroy(); x.destroy(); }
        k.resources.uC = k.resources.uT = k.resources.uM = k.resources.uG = leer; S.weich.resources.uT = leer;
        t.destroy();
        const seite = { farb, norm: n.q[0], w, h, frei: () => { farb.destroy(); n.q[0].destroy(); n.destroy(); } };
        return seite;
    };

    function vollbild(nach, sh, misch) {
        R.renderTarget.bind({ target: nach, clear: false }); sh.gruppe.update();
        R.encoder.draw({ geometry: voll, shader: sh, state: Z[misch || 'keine'], topology: 'triangle-list', size: 3, start: 0 }); B.messung.zeichnen++;
    }

    // ---------- the batch ----------
    let nv = 0, ni = 0, nl = 0; const laeufe = { welt: [], geist: [], glanz: [], vorn: [], ui: [] };
    // phases are filled in any order: every phase collects its own index list; indices are joined at the end
    const samm = { welt: [], geist: [], glanz: [], vorn: [], ui: [] };
    const lauf = (phase, seite) => { const l = laeufe[phase]; let a = l[l.length - 1]; if (!a || a.seite !== seite) { a = { seite, ab: samm[phase].length, n: 0 }; l.push(a); } return a; };
    const WEISS = [1, 1, 1];
    const b = B.b = {
        // sprite = { seite, u0, v0, u1, v1, w, h, ax, ay } (ax, ay = turning point in world units from its top left corner)
        bild(phase, s, x, y, o) {
            if (nv + 4 > MAXV || !s) { return; }
            o = o || WEISS; const a = o.a == null ? 1 : o.a; if (a <= .003) { return; }
            const sx = o.sx == null ? 1 : o.sx, sy = o.sy == null ? 1 : o.sy, rot = o.rot || 0, c = Math.cos(rot), si = Math.sin(rot), t = o.ton || WEISS;
            const x0 = -s.ax * sx, x1 = (s.w - s.ax) * sx, y0 = -s.ay * sy, y1 = (s.h - s.ay) * sy, z = o.z || 0, d = o.dick == null ? .1 : o.dick, sp = sx < 0 ? -1 : 1, le = o.leucht || 0;
            const xs = [x0, x1, x1, x0], ys = [y0, y0, y1, y1], us = [s.u0, s.u1, s.u1, s.u0], vs = [s.v0, s.v0, s.v1, s.v1];
            for (let i = 0; i < 4; i++) { const k = (nv + i) * VS; V[k] = x + xs[i] * c - ys[i] * si; V[k + 1] = y + xs[i] * si + ys[i] * c; V[k + 2] = us[i]; V[k + 3] = vs[i]; V[k + 4] = z; V[k + 5] = d; V[k + 6] = c; V[k + 7] = si; V[k + 8] = t[0]; V[k + 9] = t[1]; V[k + 10] = t[2]; V[k + 11] = a; V[k + 12] = sp; V[k + 13] = le; }
            const l = lauf(phase, s.seite), I2 = samm[phase]; I2.push(nv, nv + 1, nv + 2, nv, nv + 2, nv + 3); l.n += 6; nv += 4;
        },
        // bent sprite: fn(u, v, p) sets p[0], p[1] = world position of the point u, v (0..1) of the picture
        netz(phase, s, nx, ny, fn, o) {
            if (nv + (nx + 1) * (ny + 1) > MAXV || !s) { return; }
            o = o || {}; const a = o.a == null ? 1 : o.a; if (a <= .003) { return; }
            const t = o.ton || WEISS, z = o.z || 0, d = o.dick == null ? .1 : o.dick, p = [0, 0], ab = nv, c = o.cos == null ? 1 : o.cos, si = o.sin || 0, sp = o.spiegel ? -1 : 1, le = o.leucht || 0;
            for (let j = 0; j <= ny; j++) { for (let i = 0; i <= nx; i++) { const u = i / nx, v = j / ny; fn(u, v, p); const k = nv++ * VS; V[k] = p[0]; V[k + 1] = p[1]; V[k + 2] = s.u0 + (s.u1 - s.u0) * u; V[k + 3] = s.v0 + (s.v1 - s.v0) * v * (o.v1 == null ? 1 : o.v1); V[k + 4] = z; V[k + 5] = d; V[k + 6] = c; V[k + 7] = si; V[k + 8] = t[0]; V[k + 9] = t[1]; V[k + 10] = t[2]; V[k + 11] = a; V[k + 12] = sp; V[k + 13] = le; } }
            const l = lauf(phase, s.seite), I2 = samm[phase];
            for (let j = 0; j < ny; j++) { for (let i = 0; i < nx; i++) { const q = ab + j * (nx + 1) + i; I2.push(q, q + 1, q + nx + 2, q, q + nx + 2, q + nx + 1); } }
            l.n += nx * ny * 6;
        },
        licht(x, y, z, r, farbe, st, schatten) {
            if (nl >= MAXL || st <= .004) { return; }
            const n = schatten ? B.q.schritte : 0;
            for (let i = 0; i < 4; i++) { VL.set([x + (i === 1 || i === 2 ? r : -r), y + (i > 1 ? r : -r), x, y, z, r, farbe[0], farbe[1], farbe[2], st, n, 0], (nl * 4 + i) * 12); }
            nl++;
        }
    };
    B.lichter = () => nl;

    // ---------- one frame ----------
    // look of the room, set by the scene: B.stimmung = { oben, unten, mond, mondR, nebel, rand, saettigung }
    B.stimmung = { oben: [.30, .27, .55], unten: [.24, .20, .46], mond: [.55, .62, 1, .55], mondR: [-.5, -.5, .7], nebel: [.62, .60, .95, .56], nebelOben: .66, rand: 1, saettigung: 1.12 };
    B.blende = { x: .5, y: .5, r: 2, an: 0 };
    let nebelNr = 0;
    const setz = (z, ...w) => { for (let i = 0; i < w.length; i++) { z[i] = w[i]; } };
    B.leeren = () => { nv = ni = nl = 0; for (const k in samm) { samm[k].length = 0; laeufe[k].length = 0; } };
    const stapel = (phase, sh, misch, flip) => {
        const l = laeufe[phase]; if (!l.length) { return; }
        setz(sh.u.uSicht, GH.breit / 2, 1000, flip || 1, GH.zeit);
        sh.gruppe.update();
        for (const a of l) { sh.resources.uFarb = a.seite.farb; if (sh.resources.uNorm !== undefined && sh !== S.glanz && sh !== S.einfach) { sh.resources.uNorm = a.seite.norm || leer; } R.encoder.draw({ geometry: G.stapel, shader: sh, state: Z[misch], topology: 'triangle-list', size: a.n, start: samm[phase].start + a.ab }); B.messung.zeichnen++; }
    };
    B.zeichne = dt => {
        if (!R || !GH.szene || !GH.szene.zeichne) { return; }
        const T = B.stimmung, q = B.q, w = GH.breit; B.messung.zeichnen = 0;
        B.leeren(); GH.szene.zeichne(b, dt); if (GH.szene.oberflaeche) { GH.szene.oberflaeche(b, dt); } GH.melde('zeichnen', b);
        for (const k in samm) { samm[k].start = ni; const l = samm[k]; for (let i = 0; i < l.length && ni < MAXI; i++) { I[ni++] = l[i]; } }
        G.vb.update(Math.max(4, nv * VS * 4)); G.ib.update(Math.max(4, ni * 2 + 2 & ~3)); if (nl) { G.vl.update(); }
        B.messung.ecken = nv; B.messung.lichter = nl;
        R.renderTarget.renderStart({ target: ziel.g, clear: true, clearColor: [0, 0, 0, 0] });
        stapel('welt', S.puffer, 'normal');
        // light
        R.renderTarget.bind({ target: ziel.licht, clear: true, clearColor: [0, 0, 0, 0] });
        const skala = flott ? 1 : .4;
        if (nl) { const s = S.licht; setz(s.u.uSicht, w / 2, 1000, 1, 0); s.u.uSkala = skala; s.resources.uN = ziel.g.q[1]; s.gruppe.update(); R.encoder.draw({ geometry: G.licht, shader: s, state: Z.plus, topology: 'triangle-list', size: nl * 6, start: 0 }); B.messung.zeichnen++; }
        // blurred heights: soft contact shadows around everything
        const we = S.weich, wisch = (von, nach, dx, dy, schwelle, kanal) => { setz(we.u.uD, dx, dy, 0, 0); setz(we.u.uK, schwelle || 0, kanal ? 1 : 0, 0, 0); we.resources.uT = von; vollbild(nach, we); };
        const aw = ziel.ao1.q[0].width, ah = ziel.ao1.q[0].height; wisch(ziel.g.q[1], ziel.ao1, 1.7 / aw, 0, 0, true); wisch(ziel.ao1.q[0], ziel.ao2, 0, 1.7 / ah);
        // fog
        if (flott && dt > 0) {
            const n = S.nebel, a = ziel.nebel[nebelNr], z2 = ziel.nebel[1 - nebelNr]; let i = 0;
            n.u.uF.fill(-9); for (const f of GH.finger.values()) { if (i < 8) { setz2(n.u.uF, i * 4, f.x / w + .5, f.y / 1000, GH.klemm(f.vx / 900, -1.4, 1.4), GH.klemm(f.vy / 900, -1.4, 1.4)); i++; } }
            for (const f of GH.stoerer || []) { if (i < 8) { setz2(n.u.uF, i * 4, f.x / w + .5, f.y / 1000, GH.klemm(f.vx / 900, -1, 1), GH.klemm(f.vy / 900, -1, 1)); i++; } }
            for (; i < 8; i++) { setz2(n.u.uF, i * 4, -9, -9, 0, 0); }
            setz(n.u.uD, Math.min(dt, .05), w / 1000, 0, 0); n.resources.uT = a.q[0]; vollbild(z2, n); nebelNr = 1 - nebelNr;
        }
        // picture
        const m = S.bild, u = m.u; setz(u.uOben, ...T.oben); setz(u.uUnten, ...T.unten); setz(u.uMond, ...T.mond); setz(u.uNebel, ...T.nebel); setz(u.uZ, GH.zeit % 1000, w / 1000, 1 / skala, T.nebelOben); setz(u.uMondR, ...T.mondR, T.rand);
        const r = m.resources; r.uF = ziel.g.q[0]; r.uN = ziel.g.q[1]; r.uM = ziel.g.q[2]; r.uL = ziel.licht.q[0]; r.uR = ziel.licht.q[1]; r.uAO = ziel.ao2.q[0]; r.uFog = ziel.nebel[nebelNr].q[0]; r.uRausch = rausch; vollbild(ziel.bild, m);
        if (laeufe.geist.length) {
            wisch(ziel.bild.q[0], ziel.halb, .6 / ziel.halb.q[0].width, .6 / ziel.halb.q[0].height);
            const g = S.geist; setz(g.u.uZ, GH.zeit, 0, 1 / skala, 0); const o = g.resources; o.uN = ziel.g.q[1]; o.uL = ziel.licht.q[0]; o.uR = ziel.licht.q[1]; o.uHinten = ziel.halb.q[0];
            R.renderTarget.bind({ target: ziel.bild, clear: false }); stapel('geist', g, 'normal');
        } else { R.renderTarget.bind({ target: ziel.bild, clear: false }); }
        stapel('vorn', S.einfach, 'normal'); stapel('glanz', S.glanz, 'plus');
        if (q.bloom) { const bw = ziel.b1.q[0].width, bh = ziel.b1.q[0].height; wisch(ziel.bild.q[0], ziel.b1, 1.5 / bw, 0, .95); wisch(ziel.b1.q[0], ziel.b2, 0, 1.5 / bh); wisch(ziel.b2.q[0], ziel.b1, 3.2 / bw, 0); wisch(ziel.b1.q[0], ziel.b2, 0, 3.2 / bh); }
        const e = S.ende; setz(e.u.uZ, GH.zeit % 100, q.bloom ? .42 : 0, T.saettigung, w / 1000); setz(e.u.uBlende, B.blende.x, B.blende.y, B.blende.r, B.blende.an); e.resources.uT = ziel.bild.q[0]; e.resources.uB = q.bloom ? ziel.b2.q[0] : leer;
        R.renderTarget.bind({ target: R.view.texture, clear: true, clearColor: [0, 0, 0, 1] });
        e.gruppe.update(); R.encoder.draw({ geometry: voll, shader: e, state: Z.keine, topology: 'triangle-list', size: 3, start: 0 }); B.messung.zeichnen++;
        stapel('ui', S.einfach, 'normal', -1);
        // free the inputs that are render targets of the next frame
        r.uF = r.uN = r.uM = r.uL = r.uR = r.uAO = r.uFog = leer;
    };
    const setz2 = (z, ab, ...w) => { for (let i = 0; i < w.length; i++) { z[ab + i] = w[i]; } };

    // ---------- quality adjusts itself: frame times decide ----------
    let schlecht = 0, gut = 0, gesperrt = false;
    GH.an('bildzeit', () => {
        if (GH.einst.qualitaet !== 'auto' || GH.zeiten.length < 90 || GH.bildNr % 45) { return; }
        const z = GH.zeiten.slice().sort((x, y) => x - y), m = z[45];
        if (m > 19.5) { schlecht++; gut = 0; } else { gut++; schlecht = 0; }
        if (schlecht >= 2 && GH.einst.stufe > 0) { GH.einst.stufe--; schlecht = 0; gesperrt = GH.einst.stufe < 3; GH.zeiten.length = 0; B.groesse(); GH.einstSichern(); }
        else if (gut > 40 && !gesperrt && m < 17.6 && GH.einst.stufe < 3) { GH.einst.stufe++; gut = 0; GH.zeiten.length = 0; B.groesse(); }
    });
})();
