// Gerador voxel compartilhado (pessoas e animais) + família + animações.
import * as THREE from 'three';

const GEO = new THREE.BoxGeometry(1, 1, 1);
const mats = new Map();
const mat = c => { if (!mats.has(c)) mats.set(c, new THREE.MeshLambertMaterial({ color: c })); return mats.get(c); };
const bloco = (pai, w, h, d, x, y, z, cor) => {
  const m = new THREE.Mesh(GEO, mat(cor)); m.scale.set(w, h, d); m.position.set(x, y, z); pai.add(m); return m;
};
const pivo = (pai, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); pai.add(g); return g; };

// Gera um modelo voxel a partir de proporções + cores. Modelo olha para +z, origem nos pés.
export function gerarVoxel(def) {
  return def.tipo === 'quadrupede' ? quadrupede(def) : humano(def);
}

function humano(p) {
  const u = p.altura / 32, root = new THREE.Group(), corpo = pivo(root);
  const manga = p.bracoCor || p.jaqueta || p.camisa;
  const pernas = [-2, 2].map(x => {
    const g = pivo(corpo, x * u, 12 * u, 0);
    if (p.vestido || p.curta) { bloco(g, 4 * u, 12 * u, 4 * u, 0, -6 * u, 0, p.pele); if (p.curta) bloco(g, 4.2 * u, 5 * u, 4.2 * u, 0, -2.5 * u, 0, p.calca); }
    else bloco(g, 4 * u, 12 * u, 4 * u, 0, -6 * u, 0, p.calca);
    bloco(g, 4.2 * u, 2 * u, 4.6 * u, 0, -11 * u, 0.3 * u, p.sapato || '#333333');
    return g;
  });
  bloco(corpo, 8 * u, 12 * u, 4 * u, 0, 18 * u, 0, p.jaqueta || p.camisa);
  if (p.jaqueta) bloco(corpo, 3 * u, 11 * u, 0.3 * u, 0, 18.5 * u, 2.05 * u, p.camisa);
  if (p.vestido) bloco(corpo, 9 * u, 6 * u, 5 * u, 0, 11 * u, 0, p.camisa);
  if (p.emblema) { bloco(corpo, 1.2 * u, 3 * u, 0.3 * u, 0, 19 * u, 2.05 * u, '#FFFFFF'); bloco(corpo, 1.2 * u, 1 * u, 0.3 * u, 0, 17 * u, 2.1 * u, '#D64545'); }
  const bracos = [-6, 6].map(x => {
    const g = pivo(corpo, x * u, 23.5 * u, 0);
    bloco(g, 4 * u, 9 * u, 4 * u, 0, -4 * u, 0, manga);
    bloco(g, 3.9 * u, 3.5 * u, 3.9 * u, 0, -10 * u, 0, p.pele);
    return g;
  });
  const cab = pivo(corpo, 0, 24 * u, 0);
  cab.scale.setScalar(1 + Math.max(0, 1.85 - p.altura) * 0.35);
  bloco(cab, 8 * u, 8 * u, 8 * u, 0, 4 * u, 0, p.pele);
  for (const s of [-1, 1]) {
    bloco(cab, 2 * u, 1.3 * u, 0.2 * u, s * 2 * u, 4.2 * u, 4.05 * u, '#FFFFFF');
    bloco(cab, 1 * u, 1.3 * u, 0.25 * u, s * 1.5 * u, 4.2 * u, 4.08 * u, p.olho || '#3A2A20');
  }
  // cabelo
  const c = p.cabelo;
  bloco(cab, 8.4 * u, 2 * u, 8.4 * u, 0, 8 * u, 0, c);
  bloco(cab, 8.4 * u, 6 * u, 1.4 * u, 0, 5 * u, -3.6 * u, c);
  bloco(cab, 8.6 * u, 2.5 * u, 6 * u, 0, 6.8 * u, -1 * u, c);
  if (p.estilo === 'longo') {
    bloco(cab, 8.6 * u, 14 * u, 1.6 * u, 0, 0, -3.8 * u, c);
    for (const s of [-1, 1]) bloco(cab, 1.2 * u, 11 * u, 2.5 * u, s * 4.3 * u, 1.5 * u, 1.2 * u, c);
  }
  if (p.estilo === 'franja') {
    bloco(cab, 8.4 * u, 1.6 * u, 0.6 * u, 0, 7.2 * u, 4.1 * u, c);
    bloco(cab, 8.6 * u, 9 * u, 1.6 * u, 0, 3 * u, -3.8 * u, c);
    for (const s of [-1, 1]) bloco(cab, 1 * u, 7 * u, 3 * u, s * 4.3 * u, 3.5 * u, 1 * u, c);
  }
  if (p.estilo === 'baguncado') for (const [x, z] of [[1, 1], [-2, 2], [2, -2], [-1, -1]]) bloco(cab, 2 * u, 1.2 * u, 2 * u, x * u, 9.4 * u, z * u, c);
  if (p.barba) {
    bloco(cab, 8.2 * u, 3 * u, 0.6 * u, 0, 1.5 * u, 4.1 * u, c);
    for (const s of [-1, 1]) bloco(cab, 0.6 * u, 4 * u, 5 * u, s * 4.1 * u, 2.5 * u, 1.5 * u, c);
  }
  bloco(cab, 2.4 * u, 0.6 * u, 0.2 * u, 0, 2 * u, p.barba ? 4.45 * u : 4.05 * u, '#A0524A');
  if (p.oculos) {
    const o = p.oculos;
    bloco(cab, 7.8 * u, 0.5 * u, 0.2 * u, 0, 5.2 * u, 4.3 * u, o);
    for (const s of [-1, 1]) {
      bloco(cab, 2.8 * u, 0.4 * u, 0.2 * u, s * 2 * u, 3.3 * u, 4.3 * u, o);
      bloco(cab, 0.4 * u, 2 * u, 0.2 * u, s * 3.6 * u, 4.2 * u, 4.3 * u, o);
      bloco(cab, 0.4 * u, 2 * u, 0.2 * u, s * 0.5 * u, 4.2 * u, 4.3 * u, o);
    }
  }
  if (p.sardas) for (const s of [-1, 1]) bloco(cab, 0.5 * u, 0.5 * u, 0.2 * u, s * 2.5 * u, 3 * u, 4.06 * u, '#C98B5A');
  if (p.brinco) bloco(cab, 0.6 * u, 0.8 * u, 0.6 * u, -4.2 * u, 2.5 * u, 0, '#D0D0D0');
  return { tipo: 'humano', root, corpo, pernas, bracos, cab, altura: p.altura, perna: 12 * u, u };
}

function quadrupede(p) {
  const { comp: bl, alt, larg: bw } = p, ll = alt * 0.45, bh = alt * 0.35, hs = p.cabeca, lw = bw * 0.3;
  const root = new THREE.Group(), corpo = pivo(root, 0, ll, 0);
  bloco(corpo, bw, bh, bl, 0, bh / 2, 0, p.pelo);
  if (p.peito) bloco(corpo, bw * 0.6, bh * 0.7, 0.04, 0, bh * 0.4, bl / 2 + 0.01, p.peito);
  if (p.mancha) bloco(corpo, bw * 1.02, bh * 0.6, bl * 0.35, 0, bh * 0.6, -bl * 0.1, p.mancha);
  const pernas = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([sx, sz]) => {
    const g = pivo(root, sx * (bw / 2 - lw / 2), ll, sz * (bl / 2 - lw / 2));
    bloco(g, lw, ll, lw, 0, -ll / 2, 0, p.patas || p.pelo);
    return g;
  });
  const cab = pivo(corpo, 0, bh * 0.8, bl / 2);
  bloco(cab, hs, hs, hs * 0.9, 0, hs * 0.3, hs * 0.35, p.pelo);
  bloco(cab, hs * 0.5, hs * 0.4, hs * 0.35, 0, hs * 0.05, hs * 0.9, p.focinho || p.pelo);
  bloco(cab, hs * 0.2, hs * 0.15, 0.03, 0, hs * 0.2, hs * 1.08, p.nariz || '#222222');
  for (const s of [-1, 1]) {
    bloco(cab, hs * 0.16, hs * 0.16, 0.03, s * hs * 0.25, hs * 0.45, hs * 0.81, p.olho || '#222222');
    if (p.orelha === 'pontuda') bloco(cab, hs * 0.28, hs * 0.38, hs * 0.15, s * hs * 0.3, hs * 0.95, hs * 0.2, p.orelhaCor || p.pelo);
    else bloco(cab, hs * 0.2, hs * 0.55, hs * 0.45, s * hs * 0.56, hs * 0.3, hs * 0.3, p.orelhaCor || p.pelo);
  }
  const cauda = pivo(corpo, 0, bh * 0.8, -bl / 2);
  bloco(cauda, lw * 0.8, p.cauda, lw * 0.8, 0, p.cauda / 2, 0, p.caudaCor || p.pelo);
  cauda.rotation.x = p.especie === 'gato' ? -0.25 : -0.9;
  return { tipo: 'quadrupede', especie: p.especie, root, corpo, pernas, cab, cauda, altura: alt, perna: ll, bh, caudaX: cauda.rotation.x };
}

export const FAMILIA = [
  { id: 'pai', nome: 'Bruno', altura: 1.85, pele: '#E8B996', cabelo: '#2A1E18', estilo: 'baguncado', camisa: '#FFFFFF', jaqueta: '#1C1C1E', calca: '#34435E', barba: true, oculos: '#111111', brinco: true },
  { id: 'mae', nome: 'Andreza', altura: 1.7, pele: '#F1C6A8', cabelo: '#B5562B', estilo: 'longo', camisa: '#F3E9A6', bracoCor: '#F1C6A8', calca: '#E9B8C0', sapato: '#EEEEEE', oculos: '#C9A24A' },
  { id: 'olivia', nome: 'Olivia', altura: 1.55, pele: '#F1C6A8', cabelo: '#5A3A28', estilo: 'longo', camisa: '#8FD3C7', calca: '#5A7BA8', curta: true, sapato: '#FFFFFF', oculos: '#C9A24A' },
  // filhos sem nome: a placa mostra só o papel na família
  { id: 'filha', nome: 'Filha do meio', semPlaca: true, altura: 1.3, pele: '#EDBE9F', cabelo: '#4A3224', estilo: 'franja', camisa: '#F3D36B', bracoCor: '#EDBE9F', vestido: true, sapato: '#E9B8C0', sardas: true },
  { id: 'filho', nome: 'Filho caçula', semPlaca: true, altura: 1.05, pele: '#E8B996', cabelo: '#3A2A20', estilo: 'baguncado', camisa: '#3F6FCB', calca: '#8A8A8A', curta: true, emblema: true, oculos: '#111111' },
];

// ---- animações por pose ----
export function animar(m, pose, t, movendo) {
  return m.tipo === 'humano' ? animarHumano(m, pose, t, movendo) : animarAnimal(m, pose, t, movendo);
}

function animarHumano(m, pose, t, movendo) {
  const { corpo, pernas, bracos, cab } = m;
  corpo.position.set(0, 0, 0); corpo.rotation.set(0, 0, 0); cab.rotation.set(0, 0, 0);
  let pe = 0, br = [0, 0];
  if (movendo && pose !== 'nadar') { const s = Math.sin(t * 8) * 0.6; pe = s; br = [-s, s]; }
  const sentado = ['sentar', 'comer', 'notebook', 'celular', 'videogame', 'estudar'].includes(pose) && !movendo;
  if (sentado) {
    pe = -Math.PI / 2; corpo.position.y = -m.perna * 0.95;
    if (pose === 'comer') br = [-0.6 - Math.max(0, Math.sin(t * 3)) * 1.2, -0.5];
    else if (pose !== 'sentar') br = [-1.1 + Math.sin(t * 9) * 0.05, -1.1 - Math.sin(t * 9) * 0.05];
    if (pose === 'celular' || pose === 'estudar') cab.rotation.x = 0.35;
  } else if (!movendo) {
    if (pose === 'deitar' || pose === 'dormir') { corpo.rotation.x = -Math.PI / 2; corpo.position.y = 2 * m.u; }
    else if (pose === 'trabalhar') br = [-0.9 + Math.sin(t * 5) * 0.25, -0.9 - Math.sin(t * 5) * 0.25];
    else if (pose === 'brincar') { corpo.position.y = Math.abs(Math.sin(t * 6)) * 0.15; br = [-2.6, -2.6 + Math.sin(t * 6) * 0.3]; }
  }
  if (pose === 'nadar') {
    corpo.rotation.x = Math.PI / 2; corpo.position.y = 0.1;
    br = [-2.5 + Math.sin(t * 5) * 0.8, -2.5 - Math.sin(t * 5) * 0.8]; pe = Math.sin(t * 8) * 0.3;
  }
  pernas[0].rotation.x = sentado ? pe : pe; pernas[1].rotation.x = sentado ? pe : -pe;
  bracos[0].rotation.x = br[0]; bracos[1].rotation.x = br[1];
}

function animarAnimal(m, pose, t, movendo) {
  const { corpo, pernas, cab, cauda, perna } = m, cao = m.especie === 'cao';
  corpo.position.set(0, perna, 0); corpo.rotation.set(0, 0, 0); cab.rotation.set(0, 0, 0);
  cauda.rotation.set(m.caudaX, 0, 0);
  pernas.forEach(p => (p.rotation.x = 0));
  if (movendo) {
    const rapido = pose === 'correr', s = Math.sin(t * (rapido ? 16 : 10)) * (rapido ? 0.8 : 0.5);
    pernas[0].rotation.x = pernas[3].rotation.x = s; pernas[1].rotation.x = pernas[2].rotation.x = -s;
    if (rapido) corpo.position.y += Math.abs(s) * 0.05;
  } else if (pose === 'sentar') {
    corpo.rotation.x = -0.45; corpo.position.y = perna * 0.6; pernas[2].rotation.x = pernas[3].rotation.x = -1.2;
  } else if (pose === 'deitar' || pose === 'dormir') {
    corpo.position.y = perna * 0.15; pernas.forEach((p, i) => (p.rotation.x = i < 2 ? -1.4 : 1.4));
    if (pose === 'dormir') { corpo.rotation.y = 0.4; cab.rotation.set(0.35, 1.0, 0); cauda.rotation.set(0.2, 1.3, 0); }
  } else if (pose === 'espreguicar') {
    corpo.rotation.x = 0.3 + Math.sin(t * 1.5) * 0.15; pernas[0].rotation.x = pernas[1].rotation.x = -0.9;
  } else if (pose === 'comer') {
    cab.rotation.x = 0.7 + Math.sin(t * 8) * 0.12;
  } else if (pose === 'arranhar') {
    corpo.rotation.x = -0.9; pernas[0].rotation.x = pernas[1].rotation.x = -1.2 + Math.sin(t * 10) * 0.4;
  } else if (pose === 'latir') {
    cab.rotation.x = -0.3 + Math.sin(t * 14) * 0.15;
  } else if (pose === 'arrepiar') {
    corpo.rotation.x = 0; corpo.position.y = perna * 1.2; cauda.rotation.x = -0.05;
  }
  if (cao && pose !== 'dormir') cauda.rotation.z = Math.sin(t * (movendo || pose === 'latir' ? 18 : 6)) * 0.6;
  else if (!cao && pose !== 'dormir' && pose !== 'arrepiar') cauda.rotation.z = Math.sin(t * 1.5) * 0.25;
}

// balão de fala (sprite reaproveitado; .dizer(texto) redesenha)
export function balao() {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 96;
  const tex = new THREE.CanvasTexture(cv);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false }));
  s.scale.set(2, 0.375, 1); s.renderOrder = 11; s.visible = false;
  s.dizer = txt => {
    const g = cv.getContext('2d'); g.clearRect(0, 0, 512, 96); g.font = 'bold 34px system-ui';
    const w = Math.min(500, g.measureText(txt).width + 40);
    g.fillStyle = '#fff'; g.beginPath(); g.roundRect(256 - w / 2, 8, w, 62, 20); g.fill();
    g.beginPath(); g.moveTo(240, 68); g.lineTo(256, 92); g.lineTo(272, 68); g.fill();
    g.fillStyle = '#222'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 256, 40);
    tex.needsUpdate = true; s.visible = true;
  };
  return s;
}

// placa de nome flutuante
export function placaNome(texto) {
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 64;
  const g = cv.getContext('2d');
  g.fillStyle = '#0009'; g.fillRect(0, 8, 256, 48);
  g.fillStyle = '#fff'; g.font = 'bold 30px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(texto, 128, 33);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), depthTest: false }));
  s.scale.set(1.2, 0.3, 1); s.renderOrder = 10; s.visible = false;
  return s;
}
