import * as THREE from 'three';
import { criarFantasma } from './fantasma.js';
import { criarCasa } from './casa.js';
import { criarMundoVivo } from './rotina.js';

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#8EC9F0');
const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.05, 300);

const amb = new THREE.HemisphereLight('#ffffff', '#c8c0b0', 2.2);
const sol = new THREE.DirectionalLight('#fff6e0', 1.6);
sol.position.set(20, 40, -10);
scene.add(amb, sol);

// chão provisório (a casa entra na Fase 2)
const chao = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshLambertMaterial({ color: '#6DAA3C' }));
chao.rotation.x = -Math.PI / 2;
scene.add(chao);

const casa = criarCasa();
scene.add(casa.grupo);
const vida = criarMundoVivo(scene);

const fantasma = criarFantasma(camera, renderer.domElement);
fantasma.setSolido(casa.solido);

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

const relogio = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const dt = Math.min(relogio.getDelta(), 0.1);
  fantasma.update(dt);
  vida.update(dt, fantasma.pos);
  casa.atualizarPortas(dt, [fantasma.pos, ...vida.posicoes()]);
  renderer.render(scene, camera);
});

export { scene, camera, fantasma, vida };
