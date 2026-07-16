// ===== TABORA 3D — scène WebGL légère (Three.js) =====
(function(){
  const canvas = document.getElementById('scene');
  if(!window.THREE || window.matchMedia('(max-width:820px)').matches || window.matchMedia('(prefers-reduced-motion:reduce)').matches){
    // mobile / reduit : on laisse le fond CSS, pas de WebGL
    canvas.style.display='none';
    return;
  }
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, innerWidth/innerHeight, 0.1, 100);
  camera.position.z = 6;
  const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true});
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));

  const group = new THREE.Group();
  scene.add(group);

  // objet central : icosaèdre filaire cyan
  const geo = new THREE.IcosahedronGeometry(2.1, 1);
  const wire = new THREE.LineSegments(
    new THREE.WireframeGeometry(geo),
    new THREE.LineBasicMaterial({color:0x2dd4ff, transparent:true, opacity:0.55})
  );
  group.add(wire);

  // noyau violet subtile
  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.1, 0),
    new THREE.MeshBasicMaterial({color:0xa855f7, wireframe:true, transparent:true, opacity:0.25})
  );
  group.add(core);

  // particules
  const pcount = 320;
  const pos = new Float32Array(pcount*3);
  for(let i=0;i<pcount;i++){ pos[i*3]=(Math.random()-0.5)*16; pos[i*3+1]=(Math.random()-0.5)*16; pos[i*3+2]=(Math.random()-0.5)*16; }
  const pgeo = new THREE.BufferGeometry(); pgeo.setAttribute('position', new THREE.BufferAttribute(pos,3));
  const pts = new THREE.Points(pgeo, new THREE.PointsMaterial({color:0x7fe9ff, size:0.04, transparent:true, opacity:0.6}));
  scene.add(pts);

  // curseur
  let mx=0,my=0,tx=0,ty=0;
  addEventListener('mousemove',e=>{
    mx=(e.clientX/innerWidth-0.5); my=(e.clientY/innerHeight-0.5);
  });

  function tick(){
    tx += (mx-tx)*0.05; ty += (my-ty)*0.05;
    group.rotation.y += 0.0035 + tx*0.04;
    group.rotation.x += ty*0.03;
    pts.rotation.y -= 0.0008;
    renderer.render(scene,camera);
    requestAnimationFrame(tick);
  }
  tick();

  addEventListener('resize',()=>{
    camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix();
    renderer.setSize(innerWidth,innerHeight);
  });
})();

// ===== Reveal =====
const io=new IntersectionObserver((ents)=>{
  ents.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target);} });
},{threshold:0.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// ===== Modale =====
const modal=document.getElementById('modal');
const open=()=>{modal.hidden=false;document.body.style.overflow='hidden'};
const close=()=>{modal.hidden=true;document.body.style.overflow=''};
document.querySelectorAll('[data-open-modal]').forEach(b=>b.addEventListener('click',open));
document.querySelectorAll('[data-close-modal]').forEach(b=>b.addEventListener('click',close));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)close();});
document.getElementById('resForm').addEventListener('submit',e=>{
  e.preventDefault();
  document.getElementById('resSummary').textContent=
    document.getElementById('resPlace').value+' · '+document.getElementById('resDate').value+' '+
    document.getElementById('resTime').value+' · '+document.getElementById('resGuests').value+' couverts';
  document.getElementById('resNote').hidden=false;
});
