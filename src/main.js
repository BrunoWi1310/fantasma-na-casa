import * as THREE from 'three';
import { criarFantasma } from './fantasma.js';
import { criarCasa } from './casa.js';
import { criarMundoVivo } from './rotina.js';
import { criarMundo } from './mundo.js';

const renderer = new THREE.WebGLRenderer({ antialias: true });
const leve = matchMedia('(pointer: coarse)').matches; // celular: menos pixels para rodar liso
renderer.setPixelRatio(Math.min(devicePixelRatio, leve ? 1.25 : 2));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = leve ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#8EC9F0');
const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.05, 400);

const amb = new THREE.HemisphereLight('#d8ecff', '#a8977e', 1.4);
const sol = new THREE.DirectionalLight('#fff6e0', 1.6);
sol.position.set(20, 40, -10);
sol.castShadow = true; sol.shadow.mapSize.set(leve ? 1024 : 2048, leve ? 1024 : 2048);
Object.assign(sol.shadow.camera, { left: -28, right: 28, top: 28, bottom: -28, near: 1, far: 120 });
sol.shadow.bias = -0.0004; sol.shadow.normalBias = 0.04;
sol.target.position.set(8, 0, 14);
scene.add(amb, sol, sol.target);
// céu em degradê (zênite mais escuro, horizonte mais claro)
const ceuU = { topo: { value: new THREE.Color() }, horiz: { value: new THREE.Color() } };
const ceu = new THREE.Mesh(new THREE.SphereGeometry(380, 24, 12), new THREE.ShaderMaterial({
  uniforms: ceuU, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: 'varying float a; void main(){ a = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
  fragmentShader: 'uniform vec3 topo; uniform vec3 horiz; varying float a; void main(){ gl_FragColor = vec4(mix(horiz, topo, pow(max(a,0.),0.6)), 1.); }',
}));
ceu.renderOrder = -1; scene.add(ceu);

const chao = new THREE.Mesh(new THREE.PlaneGeometry(500, 500), new THREE.MeshLambertMaterial({ color: '#6DAA3C' }));
chao.rotation.x = -Math.PI / 2;
scene.add(chao);
scene.fog = new THREE.Fog('#8EC9F0', 70, 230);

const casa = criarCasa();
const mundo = criarMundo();
scene.add(casa.grupo, mundo.grupo);
const vida = criarMundoVivo(scene);
scene.traverse(o => { // sombras em tudo que é sólido (vidro, nuvens e placas ficam de fora)
  if (!o.isMesh || o === ceu) return;
  const m = o.material;
  if (m.transparent || m.fog === false) return;
  o.receiveShadow = true; o.castShadow = o !== chao;
});

const fantasma = criarFantasma(camera, renderer.domElement);
fantasma.setSolido((x, y, z) => casa.solido(x, y, z) || mundo.solido(x, y, z));

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

// luzes da casa (acendem à noite)
const lampadas = [[4, 2.5, 9.5], [5, 2.5, 15.5], [12, 2.5, 15.5], [9, 2.5, 21], [8, 2.5, 26], [2.5, 6.5, 9], [7, 6.5, 9], [8, 6.5, 12.5], [3, 6.5, 17.5], [11, 6.5, 18.5]]
  .map(([x, y, z]) => { const l = new THREE.PointLight('#ffcf8a', 0, 9, 1.4); l.position.set(x, y, z); scene.add(l); return l; });
const CEU_DIA = new THREE.Color('#8EC9F0'), CEU_NOITE = new THREE.Color('#0E1630'), CEU_TARDE = new THREE.Color('#F0A070');
const suave = (a, b, x) => Math.min(1, Math.max(0, (x - a) / (b - a)));
const hud = { hora: document.getElementById('hora'), acao: document.getElementById('acao') };

function cicloDia(h) {
  const dia = Math.min(suave(5.5, 7, h), 1 - suave(17.5, 19, h));
  scene.background.copy(CEU_NOITE).lerp(CEU_DIA, dia);
  if (dia > 0 && dia < 1) scene.background.lerp(CEU_TARDE, 0.35 * Math.sin(dia * Math.PI));
  // menos luz ambiente e sol mais forte = mais contraste e sombras marcadas; à noite vira luar azulado
  amb.intensity = 0.25 + 1.15 * dia; sol.intensity = 0.35 + 2.65 * dia;
  const ang = ((h - 6) / 12) * Math.PI;
  if (dia > 0.05) {
    sol.position.set(8 + Math.cos(ang) * 40, Math.max(6, Math.sin(ang) * 45), 14 - 22);
    sol.color.setHSL(0.1, 0.6, 0.6 + 0.35 * Math.sin(Math.min(1, Math.max(0, ang / Math.PI)) * Math.PI)); // alaranjado cedo e no fim da tarde
  } else { sol.position.set(25, 45, -2); sol.color.set('#8fa8ff'); }
  ceuU.horiz.value.copy(scene.background).lerp(new THREE.Color('#ffffff'), 0.35 * dia);
  ceuU.topo.value.copy(scene.background).multiplyScalar(0.75);
  ceu.position.copy(camera.position);
  const acesas = h > 17.3 || h < 7 ? (h > 23.5 || h < 5.5 ? 0 : 1) : 0;
  for (const l of lampadas) l.intensity += (acesas * 5 - l.intensity) * 0.05;
  scene.fog.color.copy(scene.background);
  return dia < 0.5;
}

const relogio = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const dt = Math.min(relogio.getDelta(), 0.1);
  fantasma.update(dt);
  const h = vida.hora / 60;
  mundo.update(dt, cicloDia(h));
  hud.hora.textContent = `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.floor(vida.hora % 60)).padStart(2, '0')}`;
  const txt = vida.descrever(fantasma.pos);
  hud.acao.textContent = txt; hud.acao.style.display = txt ? 'block' : 'none';
  vida.update(dt, fantasma.pos);
  casa.atualizarPortas(dt, [fantasma.pos, ...vida.posicoes()]);
  renderer.render(scene, camera);
});

export { scene, camera, fantasma, vida };
