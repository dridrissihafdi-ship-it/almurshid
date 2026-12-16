/* ---------- «٣٦٠»: places of worship seen all around (equirectangular photos, drawn with WebGL) ----------
   Each photo is a 2:1 equirectangular JPEG in p360/. A photo whose file is not on the site shows a short note. */
const P360=[{id:'rawda',src:'p360/rawda.jpg?v=2',t:'الروضة الشريفة',s:'المحراب النبوي · المسجد النبوي، المدينة المنورة',cr:''},
 {id:'hujra',src:'p360/hujra.jpg',t:'المواجهة الشريفة',s:'أمام الحجرة النبوية · المسجد النبوي، المدينة المنورة',cr:''},
 {id:'minbar',src:'p360/minbar.jpg',t:'المنبر النبوي',s:'بين المنبر والأعمدة · المسجد النبوي، المدينة المنورة',cr:''}];
let p3Sel=0,p3=null;
function viewP360(){const P=P360[p3Sel]||P360[0];
  return `<section class="p3"><div class="p3-v" id="p3v"><canvas id="p3cv" aria-label="صورة ٣٦٠ درجة: اسحب بإصبعك لتنظر حولك"></canvas>
    <div class="p3-ld" id="p3ld"><i class="p3-sp"></i><span>جارٍ تحميل الصورة…</span></div>
    <div class="p3-bar"><button class="p3-b" data-p3gyro="1" id="p3gy" aria-label="حرّك هاتفك لتنظر"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M3 9c-1 2-1 4 0 6M21 9c1 2 1 4 0 6"/></svg></button>
      <button class="p3-b" data-p3fs="1" aria-label="ملء الشاشة"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></div></div>
   <div class="p3-cap"><b>${P.t}</b><small>${P.s}</small>${P.cr?`<small class="p3-cr notr" dir="auto">${esc(P.cr)}</small>`:''}</div>
   ${P360.length>1?`<div class="p3-list">${P360.map((x,i)=>`<button class="p3-it${i===p3Sel?' on':''}" data-p3sel="${i}"><span>${x.t}</span></button>`).join('')}</div>`:''}
   <p class="meta">اسحب بإصبعك لتنظر حولك، وقرّب بإصبعين. زرّ الهاتف يجعلك تنظر بتحريك الهاتف نفسه.</p></section>`}
const P3_VS='attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}';
const P3_FS=`precision highp float;varying vec2 v;uniform sampler2D t;uniform mat3 R;uniform vec2 k;
void main(){vec3 d=normalize(R*vec3(v.x*k.x,v.y*k.y,1.));float lon=atan(d.x,d.y),lat=asin(clamp(d.z,-1.,1.));
gl_FragColor=texture2D(t,vec2(fract(.5+lon/6.2831853),.5-lat/3.1415927));}`;
function p3Stop(){if(!p3)return;p3.dead=true;cancelAnimationFrame(p3.raf);removeEventListener('deviceorientation',p3.or);removeEventListener('resize',p3.rs);p3=null}
function p3Bind(){const cv=document.getElementById('p3cv');if(!cv){p3Stop();return}if(p3&&p3.cv===cv)return;p3Stop();
  const gl=cv.getContext('webgl',{antialias:false,preserveDrawingBuffer:false})||cv.getContext('experimental-webgl');const ld=document.getElementById('p3ld');
  if(!gl){ld.innerHTML='<span>هذا الجهاز لا يعرض صور ٣٦٠.</span>';return}
  const sh=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);return s},pr=gl.createProgram();
  gl.attachShader(pr,sh(gl.VERTEX_SHADER,P3_VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,P3_FS));gl.linkProgram(pr);gl.useProgram(pr);
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const ap=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(ap);gl.vertexAttribPointer(ap,2,gl.FLOAT,false,0,0);
  const uR=gl.getUniformLocation(pr,'R'),uK=gl.getUniformLocation(pr,'k');
  const S3={cv,gl,yaw:0,pitch:0,fov:75,gyro:false,gq:null,off:0,ok:false,dirty:true,dead:false,vx:0};p3=S3;
  const P=P360[p3Sel]||P360[0],img=new Image();img.decoding='async';
  img.onload=()=>{if(S3.dead)return;const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);
    let src=img;const mx=gl.getParameter(gl.MAX_TEXTURE_SIZE)||4096;
    if(img.width>mx){const c=document.createElement('canvas');c.width=mx;c.height=mx/2;c.getContext('2d').drawImage(img,0,0,mx,mx/2);src=c}
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,src);
    const pot=(src.width&(src.width-1))===0&&(src.height&(src.height-1))===0;
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,pot?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    S3.ok=true;S3.dirty=true;ld.hidden=true};
  let tried=0;img.onerror=()=>{if(S3.dead)return;/* a copy saved while the file was missing: ask the site once more */if(!tried++){img.src=P.src+(P.src.includes('?')?'&':'?')+'r='+Date.now();return}ld.innerHTML='<span>'+Tx('هذه الصورة لم تُرفع إلى التطبيق بعد.')+'</span>'};img.src=P.src;
  const size=()=>{const r=cv.getBoundingClientRect(),dp=Math.min(devicePixelRatio||1,2);cv.width=Math.max(1,Math.round(r.width*dp));cv.height=Math.max(1,Math.round(r.height*dp));gl.viewport(0,0,cv.width,cv.height);S3.dirty=true};
  S3.rs=size;addEventListener('resize',size);size();
  /* the view: right, up and forward vectors in a world where x is east, y north, z up */
  const basis=()=>{if(S3.gyro&&S3.gq){const m=S3.gq,c=Math.cos(S3.off),s=Math.sin(S3.off),rz=a=>[c*a[0]-s*a[1],s*a[0]+c*a[1],a[2]];return [rz(m[0]),rz(m[1]),rz(m[2])]}
    const y=S3.yaw,p=S3.pitch,f=[Math.cos(p)*Math.sin(y),Math.cos(p)*Math.cos(y),Math.sin(p)],r=[Math.cos(y),-Math.sin(y),0],u=[-Math.sin(p)*Math.sin(y),-Math.sin(p)*Math.cos(y),Math.cos(p)];return [r,u,f]};
  const draw=()=>{if(S3.dead)return;S3.raf=requestAnimationFrame(draw);
    if(!S3.gyro&&Math.abs(S3.vx)>1e-4){S3.yaw+=S3.vx;S3.vx*=.92;S3.dirty=true}
    if(!S3.ok||!S3.dirty)return;S3.dirty=false;if(!document.getElementById('p3cv')){p3Stop();return}
    const [r,u,f]=basis(),th=Math.tan(S3.fov*Math.PI/360),as=cv.width/cv.height;
    gl.uniformMatrix3fv(uR,false,new Float32Array([...r,...u,...f]));gl.uniform2f(uK,th*as,th);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
  draw();
  /* drag to look, two fingers (or the wheel) to come closer */
  const pts=new Map();let pd=0,pf=0;
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);S3.vx=0;if(pts.size===2){const [a,c]=[...pts.values()];pd=Math.hypot(a[0]-c[0],a[1]-c[1]);pf=S3.fov}});
  cv.addEventListener('pointermove',e=>{const o=pts.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY];pts.set(e.pointerId,n);
    if(pts.size===2){const [a,c]=[...pts.values()],d=Math.hypot(a[0]-c[0],a[1]-c[1]);if(pd>0){S3.fov=Math.max(30,Math.min(100,pf*pd/d));S3.dirty=true}return}
    const k=S3.fov/cv.getBoundingClientRect().height*Math.PI/180,dx=(n[0]-o[0])*k,dy=(n[1]-o[1])*k;
    if(S3.gyro)S3.off+=dx;else{S3.yaw-=dx;S3.vx=-dx;S3.pitch=Math.max(-1.45,Math.min(1.45,S3.pitch+dy))}S3.dirty=true});
  const up=e=>{pts.delete(e.pointerId);if(pts.size<2)pd=0};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();S3.fov=Math.max(30,Math.min(100,S3.fov*(1+e.deltaY/600)));S3.dirty=true},{passive:false});
  /* look by moving the phone: the device's rotation gives the camera directly */
  S3.or=e=>{if(!S3.gyro||e.alpha==null)return;const r=Math.PI/180,a=e.alpha*r,b=e.beta*r,g=e.gamma*r,so=((screen.orientation&&screen.orientation.angle)||window.orientation||0)*r;
    const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),cg=Math.cos(g),sg=Math.sin(g);
    /* columns of Rz(a)·Rx(b)·Ry(g): device x, y, z in the world */
    const X=[ca*cg-sa*sb*sg,sa*cg+ca*sb*sg,-cb*sg],Y=[-sa*cb,ca*cb,sb],Z=[ca*sg+sa*sb*cg,sa*sg-ca*sb*cg,cb*cg];
    const cs=Math.cos(so),ss=Math.sin(so),rt=[X[0]*cs-Y[0]*ss,X[1]*cs-Y[1]*ss,X[2]*cs-Y[2]*ss],upv=[X[0]*ss+Y[0]*cs,X[1]*ss+Y[1]*cs,X[2]*ss+Y[2]*cs];
    const fw=[-Z[0],-Z[1],-Z[2]];
    if(!S3.gq){const yaw0=Math.atan2(fw[0],fw[1]);S3.off=yaw0-S3.yaw}
    S3.gq=[rt,upv,fw];S3.dirty=true};
  addEventListener('deviceorientation',S3.or)}
function p3Gyro(){if(!p3)return;const b=document.getElementById('p3gy');
  if(p3.gyro){/* keep looking where the phone was looking */
    if(p3.gq){const f=p3.gq[2],c=Math.cos(p3.off),s=Math.sin(p3.off),x=c*f[0]-s*f[1],y=s*f[0]+c*f[1];p3.yaw=Math.atan2(x,y);p3.pitch=Math.max(-1.45,Math.min(1.45,Math.asin(Math.max(-1,Math.min(1,f[2])))))}
    p3.gyro=false;p3.gq=null;p3.dirty=true;if(b)b.classList.remove('on');return}
  const on=()=>{if(!p3)return;p3.gyro=true;p3.gq=null;if(b)b.classList.add('on');edToast(Tx('حرّك هاتفك لتنظر حولك.'))};
  try{if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission)DeviceOrientationEvent.requestPermission().then(r=>r==='granted'?on():edToast(Tx('لم يُسمح باستعمال حساس الحركة.'))).catch(()=>edToast(Tx('لم يُسمح باستعمال حساس الحركة.')));
    else if(window.DeviceOrientationEvent)on();else edToast(Tx('هذا الجهاز لا يوفّر حساس الحركة.'))}catch(e){edToast(Tx('هذا الجهاز لا يوفّر حساس الحركة.'))}}
function p3Click(d){
  if(d.p3gyro){p3Gyro();return true}
  if(d.p3fs){const v=document.getElementById('p3v');if(!v)return true;
    if(document.fullscreenElement||document.webkitFullscreenElement){(document.exitFullscreen||document.webkitExitFullscreen).call(document)}
    else if(v.requestFullscreen)v.requestFullscreen().catch(()=>v.classList.toggle('full'));else if(v.webkitRequestFullscreen)v.webkitRequestFullscreen();else v.classList.toggle('full');
    setTimeout(()=>p3&&p3.rs(),300);return true}
  if(d.p3sel!==undefined){p3Sel=+d.p3sel;p3Stop();render();return true}
  return false}
