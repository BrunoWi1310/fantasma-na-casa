// Mundo em volta da casa: rua, casas vizinhas do condomínio, árvores, postes, morros e nuvens.
import * as THREE from 'three';
import { instancias } from './casa.js';

const caixas = [], luzes = [], nuvens = [], solidos = new Set();
const b = (x, y, z, w, h, d, c) => caixas.push([x, y, z, w, h, d, c]);
let semente = 7;
const rnd = () => ((semente = (semente * 16807) % 2147483647) / 2147483647);

// casa vizinha (sobrado simples). dir=+1: frente voltada para -z (nosso lado); dir=-1: outro lado da rua
function vizinha(x0, frente, dir, c1, c2) {
  const z0 = dir > 0 ? frente : frente - 13, zf = dir > 0 ? frente - 0.05 : frente;
  b(x0, 0, z0, 16, 3, 13, c1); b(x0 + 0.5, 3, z0, 15, 4, 13, c2); b(x0, 7, z0, 16, 0.8, 13, '#F2F0EA');
  b(x0, 2.9, zf - dir * 0.3, 16, 0.25, 0.4, '#F2F0EA');
  for (const x of [2, 12]) b(x0 + x, 1, zf, 2, 1, 0.05, '#8FB0C2');
  for (const x of [3, 11]) { b(x0 + x, 4, zf, 1.6, 1.4, 0.05, '#F2F0EA'); b(x0 + x + 0.1, 4.1, zf - dir * 0.01, 1.4, 1.2, 0.05, '#C9C9C9'); }
  b(x0 + 8, 0, zf, 1, 2, 0.05, '#6B3E22');
  for (let x = x0; x < x0 + 16; x++) for (let z = z0; z < z0 + 13; z++) for (let y = 0; y < 8; y++) solidos.add(x + ',' + y + ',' + z);
  // pergolado e jardim da frente
  const zp = dir > 0 ? frente - 4 : frente;
  for (const [x, z] of [[0, 0], [7.6, 0], [0, 3.6], [7.6, 3.6]]) b(x0 + x, 0, zp + z, 0.4, 3, 0.4, '#BDB8AE');
  for (let z = 0; z < 4; z += 0.5) b(x0, 3, zp + z, 8, 0.15, 0.15, '#BDB8AE');
  b(x0 + 9, 0, zp, 1, 0.04, 4, '#CFC8B8');
  for (let k = 0; k < 4; k++) arbusto(x0 + 10.5 + rnd() * 4.5, zp + 0.5 + rnd() * 3);
  b(x0 + 14.6, 0, dir > 0 ? frente - 4.3 : frente + 3.6, 0.7, 1.2, 0.5, '#9CC69A'); // caixa do medidor
  // muros do quintal (só do nosso lado)
  if (dir > 0) { b(x0, 0, frente + 13, 0.3, 2, 10, '#E8DCC0'); b(x0 + 15.7, 0, frente + 13, 0.3, 2, 10, '#E8DCC0'); b(x0, 0, frente + 22.7, 16, 2, 0.3, '#E8DCC0'); }
}

const arbusto = (x, z) => b(x, 0, z, 0.6 + rnd() * 0.4, 0.5 + rnd() * 0.4, 0.6 + rnd() * 0.4, rnd() < 0.5 ? '#4E8A2E' : '#5E9A3A');
function palmeira(x, z, h = 5) {
  b(x, 0, z, 0.3, h, 0.3, '#8A7A5A');
  for (let y = 0.8; y < h; y += 1.2) b(x - 0.03, y, z - 0.03, 0.36, 0.12, 0.36, '#6E6248');
  const t = h, c = '#4E8A2E';
  b(x - 1.6, t, z + 0.05, 3.5, 0.15, 0.2, c); b(x + 0.05, t, z - 1.6, 0.2, 0.15, 3.5, c);
  for (const [dx, dz] of [[-1.9, 0], [1.6, 0], [0, -1.9], [0, 1.6]]) b(x + dx + 0.05, t - 0.5, z + dz + 0.05, 0.3, 0.5, 0.3, '#5E9A3A');
  b(x - 0.2, t - 0.1, z - 0.2, 0.7, 0.4, 0.7, '#3F7A28');
}
function cipreste(x, z) {
  b(x + 0.4, 0, z + 0.4, 0.3, 0.6, 0.3, '#6E5238');
  for (let k = 0; k < 6; k++) { const w = 1.6 - k * 0.22; b(x + 0.55 - w / 2, 0.6 + k * 0.7, z + 0.55 - w / 2, w, 0.8, w, k % 2 ? '#2F5A2A' : '#386B30'); }
}
function arvore(x, z) {
  b(x, 0, z, 0.4, 2.2, 0.4, '#6E5238');
  const c = rnd() < 0.5 ? '#5E9A3A' : '#4E8A2E';
  b(x - 1, 2, z - 1, 2.4, 1.6, 2.4, c); b(x - 0.6, 3.5, z - 0.6, 1.6, 0.8, 1.6, c);
}
function poste(x) {
  b(x, 0, 1.4, 0.3, 5, 0.3, '#BDB8AE'); b(x + 0.05, 4.6, -0.2, 0.2, 0.15, 1.6, '#9A968E');
  luzes.push([x - 0.1, 4.4, -0.35, 0.5, 0.2, 0.4]);
}
function morro(cx, cz, r, n, cor) {
  for (let s = 0; s < n; s++) { const w = r * (1 - s / n); b(cx - w, s * 2.5 - 0.5, cz - w * 0.8, w * 2, 2.5, w * 1.6, s % 2 ? cor : '#6DAA3C'); }
}

function construir() {
  // rua (6 de largura), calçadas, guias e faixa central
  b(-90, -0.04, -5, 200, 0.05, 6, '#5A5A5A');
  b(-90, -0.04, 1, 200, 0.05, 1, '#B5ADA0'); b(-90, -0.04, -6, 200, 0.05, 1, '#B5ADA0');
  b(-90, -0.02, 0.95, 200, 0.14, 0.1, '#D0CCC4'); b(-90, -0.02, -5.05, 200, 0.14, 0.1, '#D0CCC4');
  for (let x = -88; x < 108; x += 4) b(x, 0, -2.55, 1.6, 0.04, 0.1, '#F2F0EA');
  // vizinhos: nosso lado (geminada à direita) e outro lado da rua
  vizinha(16, 6, 1, '#B9CF7E', '#A9C56E'); vizinha(-18, 6, 1, '#EBD9A0', '#F2E3B3');
  vizinha(34, 6, 1, '#F0D9B0', '#F5E6C8'); vizinha(-36, 6, 1, '#D9E0A8', '#E6ECC0');
  for (const [x, c1, c2] of [[-26, '#F2E3B3', '#EBD9A0'], [-8, '#E8C9A0', '#F0D9B0'], [10, '#C9DC8A', '#9CC66A'], [28, '#F5E6C8', '#EBD9A0']]) vizinha(x, -11, -1, c1, c2);
  // árvores e jardins
  for (const x of [-30, -12, -6, 12.5, 22, 40]) palmeira(x, 2.6, 5 + rnd() * 2);
  for (const x of [-21, 30]) cipreste(x, 3);
  for (const x of [-22, -4, 14, 32]) { palmeira(x, -7.5, 5 + rnd() * 1.5); arvore(x + 6, -8.5); }
  for (let k = 0; k < 14; k++) arvore(-60 + rnd() * 130, 32 + rnd() * 14);
  for (let x = -40; x < 60; x += 16) poste(x + 6);
  // morros ao longe (relevo)
  const cores = ['#7DB04A', '#6A9E3E', '#5C8F37'];
  for (let k = 0; k < 14; k++) {
    const a = (k / 14) * Math.PI * 2 + rnd() * 0.3, d = 95 + rnd() * 40;
    morro(Math.cos(a) * d, Math.sin(a) * d + 10, 14 + rnd() * 16, 3 + Math.floor(rnd() * 4), cores[k % 3]);
  }
  for (let k = 0; k < 6; k++) morro(-50 + k * 22 + rnd() * 6, 60 + rnd() * 10, 6 + rnd() * 5, 2 + Math.floor(rnd() * 2), cores[k % 3]);
  // nuvens
  for (let k = 0; k < 16; k++) {
    const x = -120 + rnd() * 240, z = -100 + rnd() * 200, y = 38 + rnd() * 10;
    for (let p = 0; p < 3; p++) nuvens.push([x + p * 3 * rnd(), y + rnd(), z + rnd() * 3, 5 + rnd() * 5, 1.5, 3 + rnd() * 3, '#FFFFFF']);
  }
}

export function criarMundo() {
  construir();
  const grupo = new THREE.Group(), ceu = new THREE.Group();
  grupo.add(instancias(caixas, new THREE.MeshLambertMaterial(), true));
  const matLuz = new THREE.MeshBasicMaterial({ color: '#7A7466' });
  grupo.add(instancias(luzes, matLuz, false));
  ceu.add(instancias(nuvens, new THREE.MeshLambertMaterial({ color: '#FFFFFF', emissive: '#555555', fog: false }), false));
  grupo.add(ceu);
  return {
    grupo,
    solido: (x, y, z) => solidos.has(x + ',' + y + ',' + z),
    update(dt, noite) {
      ceu.position.x = ((ceu.position.x + dt * 1.2 + 120) % 240) - 120;
      matLuz.color.set(noite ? '#FFE7A8' : '#7A7466');
    },
  };
}
