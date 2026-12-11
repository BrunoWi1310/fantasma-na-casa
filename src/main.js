import * as THREE from 'three';
import { criarFantasma } from './fantasma.js';
import { criarCasa } from './casa.js';
import { criarMundoVivo } from './rotina.js';
import { criarMundo } from './mundo.js';

const renderer = new THREE.WebGLRenderer({ antialias: true });
const leve = matchMedia('(pointer: coarse)').matches; // celular: menos pixels para rodar liso
renderer.setPixelRatio(Math.min(devicePixelRatio, leve ? 1.25 : 2));
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#8EC9F0');
const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.05, 400);

const amb = new THREE.HemisphereLight('#ffffff', '#c8c0b0', 2.2);
const sol = new THREE.DirectionalLight('#fff6e0', 1.6);
sol.position.set(20, 40, -10);
scene.add(amb, sol);

const chao = new THREE.Mesh(new THREE.PlaneGeometry(500, 500), new THREE.MeshLambertMaterial({ color: '#6DAA3C' }));
chao.rotation.x = -Math.PI / 2;
scene.add(chao);
scene.fog = new THREE.Fog('#8EC9F0', 70, 230);

const casa = criarCasa();
const mundo = criarMundo();
scene.add(casa.grupo, mundo.grupo);
const vida = criarMundoVivo(scene);

const fantasma = criarFantasma(camera, renderer.domElement);
fantasma.setSolido((x, y, z) => casa.solido(x, y, z) || mundo.solido(x, y, z));

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

// luzes da casa (acendem à noite)
const lampadas = [[4, 2.5, 9.5], [5, 2.5, 15.5], [12, 2.5, 15.5], [9, 2.5, 21], [8, 2.5, 26], [2.5, 6.5, 9], [7, 6.5, 9], [8, 6.5, 12.5], [3, 6.5, 17.5], [11, 6.5, 18.5]]
  .map(([x, y, z]) => { const l = new THREE.PointLight('#ffd9a0', 0, 8, 1); l.position.set(x, y, z); scene.add(l); return l; });
const CEU_DIA = new THREE.Color('#8EC9F0'), CEU_NOITE = new THREE.Color('#0E1630'), CEU_TARDE = new THREE.Color('#F0A070');
const suave = (a, b, x) => Math.min(1, Math.max(0, (x - a) / (b - a)));
const hud = { hora: document.getElementById('hora'), acao: document.getElementById('acao') };

function cicloDia(h) {
  const dia = Math.min(suave(5.5, 7, h), 1 - suave(17.5, 19, h));
  scene.background.copy(CEU_NOITE).lerp(CEU_DIA, dia);
  if (dia > 0 && dia < 1) scene.background.lerp(CEU_TARDE, 0.35 * Math.sin(dia * Math.PI));
  amb.intensity = 0.35 + 1.85 * dia; sol.intensity = 1.6 * dia;
  const ang = ((h - 6) / 12) * Math.PI;
  sol.position.set(Math.cos(ang) * 40, Math.max(5, Math.sin(ang) * 40), -10);
  const acesas = h > 17.3 || h < 7 ? (h > 23.5 || h < 5.5 ? 0 : 1) : 0;
  for (const l of lampadas) l.intensity += (acesas * 2.5 - l.intensity) * 0.05;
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
