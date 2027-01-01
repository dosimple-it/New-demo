(() => {
'use strict';
/* Dhyven Solutions 3D stage. Native WebGL2, no library, no network requests.
   A plain script, not a module, so it also runs when the page is opened straight from a folder.
   DhyvenScene.mount(canvas, sceneName, options) -> { ready, anchors, setHover, destroy } */

const NAVY = 0, GOLD = 1, WHITE = 2, CHAMP = 3, GREY = 4, BLUE = 5;
/* linear colour, roughness, glow. Index 1 is the only metal. */
const PAL = [[.002,.02,.118,.22,0],[1,.58,.11,.2,0],[.86,.88,.92,.4,0],[.84,.68,.38,.42,0],[.58,.64,.74,.45,0],[.02,.11,.42,.25,0],
  [.10,.30,.62,.08,.05],[.10,.36,.07,.7,0],[.20,.50,.10,.7,0],[.72,.42,.26,.6,0],[.02,.015,.015,.5,0],[.92,.34,.05,.4,0],
  [.06,.22,.60,.5,0],[.10,.75,1.0,.4,1.1],[1.0,.62,.16,.4,1.1],[.004,.03,.13,.15,.25],[.80,.05,.04,.4,0],[.02,.42,.36,.45,0],
  [.006,.035,.12,.6,0],[.62,.80,.98,.35,.12],[.42,.20,.07,.5,0],[1.0,.80,.42,.5,1.0],[.16,.08,.03,.7,0],[.22,.52,.92,.3,.1],[.90,.48,.045,.3,.22]];

/* ---------- maths ---------- */
const sub = (a, b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]];
const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
const dot = (a, b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const norm = a => { const l = Math.hypot(...a) || 1; return [a[0]/l, a[1]/l, a[2]/l]; };
const mul = (a, b) => { const o = new Float32Array(16); for (let c=0;c<4;c++) for (let r=0;r<4;r++) o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3]; return o; };
const persp = (f, a, n, z) => { const t = 1/Math.tan(f/2); return new Float32Array([t/a,0,0,0, 0,t,0,0, 0,0,(z+n)/(n-z),-1, 0,0,2*z*n/(n-z),0]); };
const ortho = (s, n, f) => new Float32Array([1/s,0,0,0, 0,1/s,0,0, 0,0,-2/(f-n),0, 0,0,-(f+n)/(f-n),1]);
const look = (e, t, u) => { const z = norm(sub(e,t)), x = norm(cross(u,z)), y = cross(z,x); return new Float32Array([x[0],y[0],z[0],0, x[1],y[1],z[1],0, x[2],y[2],z[2],0, -dot(x,e),-dot(y,e),-dot(z,e),1]); };
/* translate * rotY * rotX * rotZ * scale */
const trs = (p=[0,0,0], r=[0,0,0], s=1) => {
  const S = Array.isArray(s) ? s : [s,s,s];
  const [cx,sx,cy,sy,cz,sz] = [Math.cos(r[0]),Math.sin(r[0]),Math.cos(r[1]),Math.sin(r[1]),Math.cos(r[2]),Math.sin(r[2])];
  return new Float32Array([
    (cy*cz+sy*sx*sz)*S[0], (cx*sz)*S[0], (-sy*cz+cy*sx*sz)*S[0], 0,
    (-cy*sz+sy*sx*cz)*S[1], (cx*cz)*S[1], (sy*sz+cy*sx*cz)*S[1], 0,
    (sy*cx)*S[2], (-sx)*S[2], (cy*cx)*S[2], 0, p[0],p[1],p[2],1]);
};
const I = trs();

/* ---------- geometry ---------- */
class Mesh {
  constructor() { this.v = []; this.i = []; }
  grid(nu, nv, f, mat, flip) {
    const b = this.v.length / 7;
    for (let u=0;u<=nu;u++) for (let v=0;v<=nv;v++) { const [p,n] = f(u,v); this.v.push(...p, ...n, mat); }
    for (let u=0;u<nu;u++) for (let v=0;v<nv;v++) { const a=b+u*(nv+1)+v, c=a+nv+1; flip ? this.i.push(a,c,a+1, a+1,c,c+1) : this.i.push(a,a+1,c, a+1,c+1,c); }
    return this;
  }
  add(m, x = I) {
    const b = this.v.length / 7, s = m.v;
    for (let k=0;k<s.length;k+=7) {
      const [a,c,d,e,f,g] = [s[k],s[k+1],s[k+2],s[k+3],s[k+4],s[k+5]];
      const n = norm([x[0]*e+x[4]*f+x[8]*g, x[1]*e+x[5]*f+x[9]*g, x[2]*e+x[6]*f+x[10]*g]);
      this.v.push(x[0]*a+x[4]*c+x[8]*d+x[12], x[1]*a+x[5]*c+x[9]*d+x[13], x[2]*a+x[6]*c+x[10]*d+x[14], ...n, s[k+6]);
    }
    for (const q of m.i) this.i.push(q + b);
    return this;
  }
}
const box = (w, h, d, r, mat, k = 4) => {
  const m = new Mesh(), q = []; r = Math.min(r, w/2, h/2, d/2);
  for (let i=0;i<=k;i++) q.push([-1, -Math.tan((1-i/k)*Math.PI/4)]);
  for (let i=0;i<=k;i++) q.push([1, Math.tan(i/k*Math.PI/4)]);
  const inn = [w/2-r, h/2-r, d/2-r];
  for (let ax=0;ax<3;ax++) for (const s of [-1,1]) {
    const a1=(ax+1)%3, a2=(ax+2)%3;
    m.grid(q.length-1, q.length-1, (u,v) => {
      const d0=[0,0,0]; d0[ax]=s; d0[a1]=q[u][1]; d0[a2]=q[v][1]; const n = norm(d0), p=[0,0,0];
      p[ax]=s*inn[ax]+r*n[ax]; p[a1]=q[u][0]*inn[a1]+r*n[a1]; p[a2]=q[v][0]*inn[a2]+r*n[a2];
      return [p,n];
    }, mat, s > 0);
  }
  return m;
};
/* profile: [radius, y] bottom to top; repeat a point to make a hard edge */
const lathe = (pr, mat, seg = 40) => {
  const m = new Mesh(); let run = [pr[0]];
  const flush = () => { if (run.length > 1) { const R = run;
    const N = R.map((_,j) => { const a=R[Math.max(0,j-1)], b=R[Math.min(R.length-1,j+1)]; const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1; return [(b[1]-a[1])/l, -(b[0]-a[0])/l]; });
    m.grid(seg, R.length-1, (u,v) => { const t=u/seg*Math.PI*2, c=Math.cos(t), s=Math.sin(t); return [[R[v][0]*c,R[v][1],R[v][0]*s],[N[v][0]*c,N[v][1],N[v][0]*s]]; }, mat); } };
  for (let j=1;j<pr.length;j++) { if (pr[j][0]===pr[j-1][0] && pr[j][1]===pr[j-1][1]) { flush(); run=[pr[j]]; } else run.push(pr[j]); }
  flush(); return m;
};
const sphere = (r, mat, seg = 32) => lathe(Array.from({length:21},(_,i)=>{const a=-Math.PI/2+i/20*Math.PI;return [Math.max(0,Math.cos(a))*r,Math.sin(a)*r];}), mat, seg);
const cyl = (r, h, b, mat, seg = 40) => { const q=[[0,0],[r-b,0]]; for(let i=1;i<=5;i++){const a=-Math.PI/2+i/5*Math.PI/2;q.push([r-b+b*Math.cos(a),b+b*Math.sin(a)]);} for(let i=0;i<=5;i++){const a=i/5*Math.PI/2;q.push([r-b+b*Math.cos(a),h-b+b*Math.sin(a)]);} q.push([0,h]); 
  const p=[q[0],q[1],q[1],...q.slice(2)]; const e=p.length-2; p.splice(e+1,0,p[e]); return lathe(p, mat, seg); };
const torus = (R, r, mat, a0 = 0, a1 = Math.PI*2, seg = 56) => new Mesh().grid(seg, 16, (u,v) => { const t=a0+(a1-a0)*u/seg, q=v/16*Math.PI*2, c=Math.cos(t), s=Math.sin(t); return [[(R+r*Math.cos(q))*c,(R+r*Math.cos(q))*s,r*Math.sin(q)],[Math.cos(q)*c,Math.cos(q)*s,Math.sin(q)]]; }, mat, true);
/* tapering ribbon along a Catmull-Rom path, like the swoosh in the emblem */
const REF = [-.25,.85,-.5];
const curve = pts => t => { const s=t*(pts.length-1), i=Math.min(pts.length-2,Math.floor(s)), f=s-i, g=k=>pts[Math.max(0,Math.min(pts.length-1,k))]; const [a,b,c,d]=[g(i-1),g(i),g(i+1),g(i+2)];
    return [0,1,2].map(k=>.5*((2*b[k])+(-a[k]+c[k])*f+(2*a[k]-5*b[k]+4*c[k]-d[k])*f*f+(-a[k]+3*b[k]-3*c[k]+d[k])*f*f*f)); };
const ribbon = (pts, width, thick, mat, N = 200, ref = REF) => {
  const P = curve(pts);
  const S = 20;
  return new Mesh().grid(N, S, (u,v) => {
    const t=u/N, p=P(t), T=norm(sub(P(Math.min(1,t+.004)),P(Math.max(0,t-.004)))), B=norm(cross(T,ref)), F=cross(B,T);
    const q=v/S*Math.PI*2, w=width(t), h=Math.min(thick,w*.6), c=Math.cos(q), s=Math.sin(q), cw=Math.sign(c)*Math.pow(Math.abs(c),.7), sh=Math.sign(s)*Math.pow(Math.abs(s),.7);
    return [[0,1,2].map(k=>p[k]+F[k]*cw*w+B[k]*sh*h), norm([0,1,2].map(k=>F[k]*c*h*1.6+B[k]*s*w))];
  }, mat);
};
/* the D of the emblem as a solid block */
const dBlock = (r, h, mat, bev) => slab(dOutline(r), h, mat, bev);
const dOutline = r => {
  const a = r*.82, o = [], q = (x,z,nx,nz)=>o.push([x,z,nx,nz]);
  q(-a,r,-1,0); q(-a,-r,-1,0); q(-a,-r,0,-1); q(0,-r,0,-1);
  for (let i=1;i<40;i++){const t=-Math.PI/2+i/40*Math.PI;q(Math.cos(t)*r,Math.sin(t)*r,Math.cos(t),Math.sin(t));}
  q(0,r,0,1); q(-a,r,0,1); q(-a,r,-1,0); return o;
};
const roundOutline = (w, d, r, k = 8) => { const o=[]; [[1,1],[-1,1],[-1,-1],[1,-1]].forEach(([sx,sz],c)=>{ for(let i=0;i<=k;i++){const t=(c+i/k)*Math.PI/2,nx=Math.cos(t),nz=Math.sin(t); o.push([sx*(w/2-r)+nx*r,sz*(d/2-r)+nz*r,nx,nz]);} }); o.push(o[0]); return o; };
const slab = (o, h, mat, bev = .035) => {
  const m = new Mesh(), R = [[0,0,0]], K=5; for(let i=0;i<=K;i++){const t=i/K*Math.PI/2; R.push([bev*(1-Math.cos(t)),h-bev+bev*Math.sin(t),t]);}
  m.grid(o.length-1, R.length-1, (u,v) => { const [x,z,nx,nz]=o[u],[ins,y,t]=R[v]; const sx=(Math.abs(x)-ins)/(Math.abs(x)||1), sz=(Math.abs(z)-ins)/(Math.abs(z)||1); return [[x?x*sx:0,y,z?z*sz:0],[nx*Math.cos(t),Math.sin(t),nz*Math.cos(t)]]; }, mat, false);
  const b = m.v.length/7; m.v.push(0,h,0,0,1,0,mat);
  for (const [x,z] of o) m.v.push(x?x*(Math.abs(x)-bev)/Math.abs(x):0,h,z?z*(Math.abs(z)-bev)/Math.abs(z):0,0,1,0,mat);
  for (let i=1;i<o.length;i++) m.i.push(b,b+i+1,b+i);
  return m;
};

/* ---------- objects ---------- */
const M = () => new Mesh();
const podium = (r, h) => M().add(dBlock(r,h-.1,WHITE)).add(dBlock(r*1.012,.045,GOLD,.012),trs([0,h-.1,0])).add(dBlock(r,.055,NAVY,.03),trs([0,h-.055,0]));
const person = (mat, s = 1, arms) => { const m = M()
  .add(lathe([[0,0],[.19,0],[.19,0],[.205,.02],[.2,.05],[.15,.24],[.135,.36],[.15,.44],[.17,.5],[.155,.56],[.1,.6],[0,.615]], mat))
  .add(sphere(.145,mat),trs([0,.775,0]));
  if (arms) for (const d of [-1,1]) m.add(lathe([[0,-.06],[.045,-.04],[.062,0],[.05,.4],[.045,.44],[.025,.475],[0,.485]],mat,20),trs([d*.12,.5,0],[0,0,-d*.72]));
  return M().add(m,trs([0,0,0],[0,0,0],s)); };
const browser = (w = 1.25, h = .9) => { const m = M(), z=.05, L=(x,y,a,b,c,d=.03)=>m.add(box(a,b,d,.014,c,2),trs([x,y,z+d/2-.006]));
  m.add(box(w,h,.09,.045,WHITE),trs([0,h/2,0])).add(box(w,.13,.1,.045,NAVY),trs([0,h-.065,0]));
  [-.53,-.46,-.39].forEach((x,i)=>m.add(sphere(.02,i?CHAMP:GOLD,12),trs([x*w/1.25,h-.065,.055])));
  const k=w/1.25; L(-.26*k,h-.31,.6*k,.07,NAVY); L(-.31*k,h-.42,.5*k,.04,GREY); L(-.4*k,h-.53,.3*k,.09,GOLD,.05); L(.32*k,h-.4,.44*k,.34,BLUE);
  [-.4,0,.4].forEach(x=>L(x*k,.13,.34*k,.16,x?GREY:CHAMP)); return m; };
const phone = () => M().add(box(.3,.58,.06,.045,NAVY),trs([0,.29,0])).add(box(.26,.5,.02,.01,WHITE,2),trs([0,.29,.028])).add(box(.2,.14,.02,.01,BLUE,2),trs([0,.43,.036])).add(box(.2,.03,.02,.008,GREY,2),trs([0,.31,.036])).add(box(.14,.03,.02,.008,GREY,2),trs([-.03,.25,.036])).add(box(.2,.07,.03,.01,GOLD,2),trs([0,.13,.036]));
const megaphone = () => M()
  .add(lathe([[.12,-.1],[.14,0],[.17,.12],[.3,.42],[.46,.62],[.46,.62],[.43,.63],[.27,.42],[.1,.14],[0,.12]],NAVY))
  .add(torus(.455,.032,GOLD),trs([0,.625,0],[Math.PI/2,0,0]))
  .add(lathe([[0,-.36],[.1,-.36],[.135,-.32],[.135,-.1],[.12,-.08]],GOLD)).add(box(.09,.34,.1,.03,NAVY),trs([.16,-.14,0],[0,0,1.35])).add(sphere(.09,CHAMP),trs([0,.3,0]));
const bars = (n = 4) => { const m=M(); for(let i=0;i<n;i++) m.add(box(.2,.22+i*.2,.2,.03,i===n-1?GOLD:i%2?WHITE:NAVY),trs([i*.27-(n-1)*.135,(.22+i*.2)/2,0])); return m; };
const steps = () => { const m=M(); for(let i=0;i<3;i++) m.add(box(.34,.2*(i+1),.62,.025,i%2?CHAMP:WHITE),trs([i*.34-.34,.1*(i+1),0])); return m; };
const laptop = () => M().add(box(1.3,.06,.85,.028,GREY),trs([0,.03,0])).add(box(1.1,.012,.42,.005,NAVY,2),trs([0,.063,-.1])).add(box(.34,.012,.2,.005,WHITE,2),trs([0,.063,.27]))
  .add(M().add(box(1.3,.84,.05,.028,NAVY),trs([0,.42,0])).add(box(1.18,.72,.02,.008,BLUE,2),trs([0,.43,.022]))
    .add([[-.3,.68,.4,GOLD],[-.12,.58,.6,WHITE],[-.22,.48,.4,WHITE],[-.02,.38,.6,GREY],[-.2,.28,.44,CHAMP],[-.3,.18,.24,WHITE]].reduce((m,[x,y,w,c])=>m.add(box(w,.04,.02,.01,c,2),trs([x,y,.036])),M())),trs([0,.05,-.42],[-.28,0,0]));
const gear = (R, mat, hub = GOLD, n = 10) => { const m=M().add(torus(R*.74,R*.24,mat)).add(torus(R*.44,R*.07,hub)); for(let i=0;i<n;i++){const a=i/n*Math.PI*2; m.add(box(R*.34,R*.3,R*.4,R*.05,mat),trs([Math.cos(a)*R,Math.sin(a)*R,0],[0,0,a]));} return m; };
const magnifier = () => M().add(torus(.42,.06,GOLD)).add(torus(.37,.018,NAVY)).add(lathe([[0,0],[.05,0],[.06,.03],[.06,.1],[.06,.1],[.085,.13],[.085,.55],[.06,.62],[0,.63]],NAVY),trs([.33,-.33,0],[0,0,-Math.PI*.75]));
const bubble = (w, h, mat, dot, tail) => { const m=M().add(box(w,h,.2,.1,mat,6)).add(lathe([[.13,0],[.09,.1],[0,.26]],mat),trs([tail*w*.28,-h/2+.04,0],[Math.PI,0,tail*.35])); [-1,0,1].forEach(i=>m.add(sphere(.055,dot,18),trs([i*.19,0,.1]))); return m; };
const bag = () => M().add(box(.58,.62,.3,.05,NAVY),trs([0,.31,0])).add(torus(.15,.022,GOLD,0,Math.PI),trs([0,.61,.1])).add(torus(.15,.022,GOLD,0,Math.PI),trs([0,.61,-.1])).add(box(.24,.06,.02,.01,GOLD,2),trs([0,.3,.15]));
const sheet = () => { const m=M().add(box(.92,1.22,.05,.03,WHITE),trs([0,.61,0])), L=(x,y,w,c,h=.035)=>m.add(box(w,h,.02,.008,c,2),trs([x,y,.03]));
  m.add(sphere(.075,NAVY,20),trs([-.28,1.06,.01])).add(box(.22,.1,.04,.02,NAVY),trs([-.28,.95,.015])); L(.12,1.07,.4,NAVY,.055); L(.06,.97,.28,GOLD);
  [.8,.72,.64].forEach((y,i)=>L(-.02-i*.03,y,.72-i*.06,GREY)); L(-.24,.51,.28,NAVY,.045); [.42,.34,.26].forEach((y,i)=>L(-.03*i,y,.72-i*.06,GREY)); L(-.26,.13,.24,GOLD,.06); return m; };
const pen = () => M().add(lathe([[0,0],[.012,.02],[.06,.2],[.06,.2],[.065,.22],[.065,.95],[.065,.95],[.05,.97],[.05,1.05],[0,1.06]],NAVY)).add(lathe([[0,-.002],[.013,.02],[.045,.15]],GOLD)).add(torus(.066,.014,GOLD),trs([0,.68,0],[Math.PI/2,0,0]));
const briefcase = () => M().add(box(1.1,.72,.32,.07,NAVY),trs([0,.36,0])).add(box(1.11,.05,.33,.02,GOLD),trs([0,.44,0])).add(box(.16,.16,.05,.03,GOLD),trs([0,.42,.16])).add(torus(.17,.035,GOLD,0,Math.PI),trs([0,.7,0]));
const pin = () => { const q=[[0,0]]; for(let i=1;i<=6;i++) q.push([.055+.3*Math.pow(i/7,1.15)*.9,.62*i/7]); for(let i=0;i<=14;i++){const a=-.35+i/14*(Math.PI/2+.35); q.push([Math.cos(a)*.38,.78+Math.sin(a)*.38]);} q[q.length-1][0]=0;
  return M().add(lathe(q,NAVY,48)).add(sphere(.19,GOLD),trs([0,.79,.24])); };

/* ---------- scenes ----------
   group: {m:mesh, at, rot, float, spin, tag: which step it belongs to} */
/* campus.js adds the home page scene */
const SCENES = {};

/* ---------- shaders ---------- */
const VS = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in float m;
uniform mat4 uM,uVP,uL; out vec3 P,N; out vec4 S; flat out int K;
void main(){ vec4 w=uM*vec4(p,1.); P=w.xyz; N=mat3(uM)*n; S=uL*w; K=int(m+.5); gl_Position=uVP*w; }`;
const SH = `
float shade(vec4 s,float r){ vec3 q=s.xyz/s.w*.5+.5; if(q.x<0.||q.x>1.||q.y<0.||q.y>1.) return 1.; float a=0.;
 for(int i=-2;i<=2;i++) for(int j=-2;j<=2;j++) a+=texture(uSh,vec3(q.xy+vec2(i,j)*r,q.z-.0016)); return a/25.; }`;
const FS = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec3 P,N; in vec4 S; flat in int K; out vec4 o; uniform vec3 uE,uS; uniform sampler2DShadow uSh; uniform float uG;
uniform vec4 uC[25]; uniform float uW[25];
${SH}
float sb(vec3 d,vec3 z,float w,float h,float b){ vec3 x=normalize(cross(vec3(0,1,.01),z)),y=cross(z,x); float k=dot(d,z); if(k<=.02) return 0.; vec2 u=abs(vec2(dot(d,x),dot(d,y))/k); return smoothstep(w+b,w-b,u.x)*smoothstep(h+b,h-b,u.y); }
vec3 env(vec3 d,float r){ float b=.05+r*.9;
 vec3 c=mix(vec3(.20,.17,.15),vec3(.52,.56,.64),smoothstep(-.5,.9,d.y)); c*=mix(1.,.55,smoothstep(.35,.0,abs(d.y+.05)));
 c+=vec3(1.9)*sb(d,normalize(vec3(-.65,.75,.6)),.55,.42,b)+vec3(1.25)*sb(d,normalize(vec3(.95,.35,.35)),.22,.9,b)+vec3(.34,.36,.42)*sb(d,normalize(vec3(.1,.5,-1.)),1.2,.25,b)+vec3(.55)*sb(d,normalize(vec3(-.9,.05,.5)),.12,.8,b); return c; }
void main(){ vec3 n=normalize(N),v=normalize(uE-P); if(dot(n,v)<0.) n=-n; float s=shade(S,.0009), l=max(dot(n,uS),0.); vec3 a=uC[K].rgb; float r=uC[K].a; bool g=K==1;
 float nv=max(dot(n,v),0.); vec3 F0=g?a:vec3(.045); vec3 F=F0+(1.-F0)*pow(1.-nv,5.)*(1.-r);
 float ao=mix(.62,1.,smoothstep(0.,.5,P.y)); vec3 c=env(reflect(-v,n),r)*F*mix(.55,1.,s)*ao*(g?1.12:1.);
 vec3 h=normalize(uS+v); float e=mix(900.,30.,sqrt(r)); c+=F*pow(max(dot(n,h),0.),e)*s*(g?.7:1.6);
 if(g) c+=a*(.1+.22*l*s); else c+=a*(mix(vec3(.34,.33,.34),vec3(.62,.66,.74),n.y*.5+.5)*ao*mix(.78,1.,s)+vec3(1.,.97,.92)*l*s*.78);
 c=mix(c,a*1.15,min(uW[K],1.)*.8)+a*max(uW[K]-.9,0.); c=c*(1.+c*.12)/(1.+c*.42); o=vec4(pow(clamp(c,0.,1.),vec3(.4545)),1.); }`;
const GS = `#version 300 es
precision highp float; precision highp sampler2DShadow; in vec3 P,N; in vec4 S; flat in int K; out vec4 o; uniform sampler2DShadow uSh; uniform float uG,uN; ${SH}
void main(){ float d=(1.-shade(S,.0026))*smoothstep(uG,uG*.35,length(P.xz)); float a=d*(uN>.5?.55:.34); o=vec4((uN>.5?vec3(0.,.02,.07):vec3(.02,.07,.2))*a,a); }`;
/* light strips: normal holds (distance along, across -1..1, colour) */
const LV = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec3 n; uniform mat4 uVP; out vec3 Q; void main(){ Q=n; gl_Position=uVP*vec4(p,1.); }`;
const LF = `#version 300 es
precision highp float; in vec3 Q; out vec4 o; uniform float uT,uP;
void main(){ float v=abs(Q.y), e=1.-v, core=smoothstep(.16,.05,v), halo=e*e*e*.34; vec3 c=Q.z<.5?vec3(1.,.66,.2):Q.z<1.5?vec3(.16,.72,1.):vec3(1.,.84,.5);
 float k=fract(Q.x*.34-uT*.42), s=smoothstep(.0,.62,k)*smoothstep(1.,.9,k); if(Q.z>1.5){ core=0.; halo=e*e*.5; s=.25; }
 vec3 l=c*(core*(.5+1.7*s)+halo*(.55+1.3*s)); if(uP>.5){ l=c*s*(core*1.5+halo*1.5); core=0.; } o=vec4(l,clamp(core*.5,0.,1.)); }`;
const DS = `#version 300 es
precision mediump float; void main(){}`;
/* shadow that the moving parts throw on the picture */
const HS = `#version 300 es
precision highp float; precision highp sampler2DShadow; in vec3 P,N; in vec4 S; flat in int K; out vec4 o; uniform sampler2DShadow uSh; uniform vec3 uS; ${SH}
void main(){ float a=(1.-shade(S,.0016))*smoothstep(.05,.45,dot(normalize(N),uS))*.42; o=vec4(vec3(.0,.02,.08)*a,a); }`;
const MOVES = ['float','spin','nod','pulse','ride','hop','slide','grow'];


function mount(canvas, name, opt = {}) {
  const gl = canvas.getContext('webgl2', { antialias:true, alpha:true, premultipliedAlpha:true, failIfMajorPerformanceCaveat:!opt.force, preserveDrawingBuffer:!!opt.still });
  if (!gl || !SCENES[name]) return null;
  const prog = (v, f) => { const p = gl.createProgram(); for (const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]) { const h=gl.createShader(t); gl.shaderSource(h,s); gl.compileShader(h); gl.attachShader(p,h); } gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'link'); const u = {}; for (let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const a=gl.getActiveUniform(p,i).name; u[a]=gl.getUniformLocation(p,a);} return {p,u}; };
  let main, ground, depth, light, cast; try { main=prog(VS,FS); ground=prog(VS,GS); depth=prog(VS,DS); light=prog(LV,LF); cast=prog(VS,HS); } catch (e) { return null; }
  const scene = SCENES[name](), cam = scene.cam, pal = new Float32Array(PAL.flatMap(c=>c.slice(0,4))), glow = new Float32Array(PAL.map(c=>c[4]));
  const upload = m => { const vao=gl.createVertexArray(); gl.bindVertexArray(vao); const b=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,b); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(m.v),gl.STATIC_DRAW);
    [[0,3,0],[1,3,12],[2,1,24]].forEach(([l,n,o])=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,28,o);}); const e=gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,e); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(m.i),gl.STATIC_DRAW); return {vao,n:m.i.length}; };
  const plate = !!scene.plate;
  const groups = scene.groups.map((g,i) => ({ ...g, ...upload(g.m), at:g.at||[0,0,0], rot:g.rot||[0,0,0], ph:i*1.7, lift:0, m:null, path:g.ride&&curve(g.ride), up:[0,1,.4], live:MOVES.some(k=>g[k]) }));
  const lights = scene.lights && upload(scene.lights);
  const G = 60, floor = upload(new Mesh().grid(1,1,(u,v)=>[[(u-.5)*G,0,(v-.5)*G],[0,1,0]],0));
  const SZ = opt.still || scene.night ? 2048 : 1024, tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,SZ,SZ,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
  for (const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D,k,v);
  const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER,fb); gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,tex,0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
  const sun = norm(scene.sun||[-.5,1,.55]), R = cam.half*1.35, L = mul(ortho(R,1,R*5), look(sun.map((c,i)=>c*R*2.5+cam.t[i]*.6), cam.t.map(c=>c*.6), [0,1,0]));
  gl.enable(gl.DEPTH_TEST);

  const still = opt.still || opt.reduced;
  /* never draw below the sharpness of the screen: slow devices get fewer frames instead of a blurred picture */
  let skip = 0, slow = 16, seen = 0, last = 0, odd = 0;
  let hover = -1, yaw = 0, pitch = 0, ty = 0, tp = 0, drag = 0, scroll = 0, t0 = performance.now(), raf = 0, visible = true, dead = false, W = 0, H = 0, VP = null;
  const size = () => { const d = opt.dpr || Math.min(2, Math.max(1.5, devicePixelRatio || 1)), w = Math.round(canvas.clientWidth*d), h = Math.round(canvas.clientHeight*d); if (w && h && (w!==W || h!==H)) { canvas.width=W=w; canvas.height=H=h; } };
  const draw = (pr, live) => groups.forEach(g => { if (live !== undefined && g.live !== live) return; gl.uniformMatrix4fv(pr.u.uM,false,g.mat); gl.bindVertexArray(g.vao); gl.drawElements(gl.TRIANGLES,g.n,gl.UNSIGNED_INT,0); });
  function frame(now) {
    raf = 0; if (dead) return; if (skip && (odd ^= 1)) { req(); return; } size(); if (!W) { if (!still) req(); return; }
    const t = still ? 99 : (now-t0)/1000, idle = still ? 0 : t;
    /* The first frame matches the poster image, so the picture turns into the live scene without a jump. Then the steps lift in turn. */
    yaw += (ty-yaw)*.07; pitch += (tp-pitch)*.07;
    for (const g of groups) { const w = g.tag===undefined ? 0 : Math.max(0,Math.min(1,(t-.9-g.tag*.17)/.75)); g.lift += ((g.tag===hover && hover>=0 ? .22 : 0)-g.lift)*.14;
const hop = g.hop ? Math.pow(Math.max(0, Math.sin(idle*1.9-(g.tag||0)*.9)), 2)*g.hop : 0, nod = g.nod ? Math.sin(idle*1.5)*g.nod : 0;
      const beat = g.pulse ? 1+(idle*.8%1)*g.pulse : 1;
      if (g.ride) { /* roll along the ribbon, shrinking at both ends */
        const u = ((g.from??.3)+idle/(g.lap||9))%1, p = g.path(u), T = norm(sub(g.path(Math.min(1,u+.004)), g.path(Math.max(0,u-.004)))); let n = cross(T, REF); n = norm(n); if (dot(n, g.up) < 0) n = n.map(c=>-c); g.up = n;
        g.mat = trs(p.map((c,i)=>c+n[i]*(g.r+.03)), [0,g.turn?Math.atan2(T[0],T[2]):0,0], Math.max(.001, Math.min(1, u/.08, (1-u)/.08))); continue; }
      g.mat = trs([g.at[0] + (g.slide ? Math.sin(idle*.7)*g.slide : 0), g.at[1] + (plate ? 0 : g.lift + .34*Math.sin(w*Math.PI)*(w<1)) + hop + (g.float ? Math.sin(idle*1.1+g.ph)*g.float : 0), g.at[2]], [g.rot[0],g.rot[1],g.rot[2]+nod+(g.spin||0)*idle], g.grow ? [1, 1+Math.sin(idle*1.3+g.ph)*g.grow, 1] : beat); }
    const asp = W/H, fov = cam.fov||.46, need = cam.half/Math.tan(fov/2), dist = Math.max(need/asp, need*(cam.tall||.62))*1.03+1;
    const Y = plate ? cam.yaw : cam.yaw+yaw+drag+Math.sin(idle*.4)*(cam.sway||.13)+scroll*.35, Pi = plate ? cam.pitch : cam.pitch+pitch+scroll*.12;
    const E = [cam.t[0]+Math.sin(Y)*Math.cos(Pi)*dist, cam.t[1]+Math.sin(Pi)*dist, cam.t[2]+Math.cos(Y)*Math.cos(Pi)*dist];
    VP = mul(persp(fov,asp,2,140), look(E,cam.t,[0,1,0]));
    gl.bindFramebuffer(gl.FRAMEBUFFER,fb); gl.viewport(0,0,SZ,SZ); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(depth.p); gl.uniformMatrix4fv(depth.u.uVP,false,L); draw(depth, plate ? true : undefined);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null); gl.viewport(0,0,W,H); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT); gl.bindTexture(gl.TEXTURE_2D,tex);
    if (plate) { /* the finished picture already holds everything that stands still: here it only gives depth and catches shadows */
      gl.colorMask(false,false,false,false); gl.useProgram(depth.p); gl.uniformMatrix4fv(depth.u.uVP,false,VP); draw(depth,false); gl.colorMask(true,true,true,true);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA); gl.depthFunc(gl.LEQUAL); gl.useProgram(cast.p); gl.uniformMatrix4fv(cast.u.uVP,false,VP); gl.uniformMatrix4fv(cast.u.uL,false,L); gl.uniform3fv(cast.u.uS,sun); draw(cast,false); gl.depthFunc(gl.LESS); gl.disable(gl.BLEND); }
    gl.useProgram(main.p); gl.uniformMatrix4fv(main.u.uVP,false,VP); gl.uniformMatrix4fv(main.u.uL,false,L); gl.uniform3fv(main.u.uE,E); gl.uniform3fv(main.u.uS,sun); gl.uniform4fv(main.u['uC[0]'],pal); gl.uniform1fv(main.u['uW[0]'],glow); draw(main, plate ? true : undefined);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(ground.p); gl.uniformMatrix4fv(ground.u.uVP,false,VP); gl.uniformMatrix4fv(ground.u.uL,false,L); gl.uniformMatrix4fv(ground.u.uM,false,I); gl.uniform1f(ground.u.uG,cam.half*1.9); gl.uniform1f(ground.u.uN,scene.night?1:0); gl.bindVertexArray(floor.vao); gl.drawElements(gl.TRIANGLES,floor.n,gl.UNSIGNED_INT,0);
    if (lights) { gl.blendFunc(gl.ONE,gl.ONE); gl.depthMask(false); gl.useProgram(light.p); gl.uniformMatrix4fv(light.u.uVP,false,VP); gl.uniform1f(light.u.uT,idle); gl.uniform1f(light.u.uP,plate?1:0); gl.bindVertexArray(lights.vao); gl.drawElements(gl.TRIANGLES,lights.n,gl.UNSIGNED_INT,0); gl.depthMask(true); }
    gl.disable(gl.BLEND);
    if (!still) { const dt = now-last; last = now; if (dt < 200) { slow = slow*.94+dt*.06; if (++seen > 60 && slow > 30 && !skip) skip = 1; } }
    if (opt.onAnchors && scene.anchors) opt.onAnchors(scene.anchors.map(a => { const q=[0,1,3].map(r=>VP[r]*a[0]+VP[4+r]*a[1]+VP[8+r]*a[2]+VP[12+r]); return [(q[0]/q[2]*.5+.5)*100, (.5-q[1]/q[2]*.5)*100]; }), t);
    if (!still) req();
  }
  const req = () => { if (!raf && visible && !dead) raf = requestAnimationFrame(frame); };
  const off = [], on = (el, e, f, o) => { el.addEventListener(e,f,o); off.push(()=>el.removeEventListener(e,f,o)); };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) req(); }); io.observe(canvas);
  const ro = new ResizeObserver(req); ro.observe(canvas);
  if (!still) {
    on(window,'pointermove',e => { if (e.pointerType==='touch') return; ty = (e.clientX/innerWidth-.5)*-.34; tp = (e.clientY/innerHeight-.5)*.14; },{passive:true});
    on(window,'scroll',() => { scroll = Math.min(1,scrollY/Math.max(1,innerHeight)); },{passive:true});
    let x0 = null; on(canvas,'pointerdown',e=>{x0=e.clientX-drag*220;}); on(window,'pointermove',e=>{ if (x0!==null) drag=(e.clientX-x0)/220; },{passive:true}); on(window,'pointerup',()=>{x0=null;}); on(window,'pointercancel',()=>{x0=null;});
  }
  on(canvas,'webglcontextlost',e => { e.preventDefault(); dead = true; opt.onLost && opt.onLost(); });
  if (opt.still) { visible = true; frame(0); } else req();
  return { setHover(i) { hover = i; req(); }, frame: () => frame(performance.now()), destroy() { dead = true; io.disconnect(); ro.disconnect(); off.forEach(f=>f()); } };
}
window.DhyvenScene = { mount, scenes: SCENES, kit: { M, Mesh, box, lathe, sphere, cyl, torus, ribbon, slab, roundOutline, browser, megaphone, magnifier, sheet, gear, trs, norm, sub, curve } };
})();
