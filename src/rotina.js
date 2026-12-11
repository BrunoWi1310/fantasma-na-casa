// Rotinas, relógio, A* em grid e máquina de estados (andar → atividade → próximo item).
import { TERREO, SUPERIOR } from './casa.js';
import { gerarVoxel, animar, placaNome, FAMILIA } from './personagens.js';
import { ANIMAIS } from './animais.js';

const PI = Math.PI, P2 = PI / 2;
export const MIN_POR_SEG = 1440 / 600; // 1 dia = 10 min reais

// pontos: [x, y, z, yaw, andar]
const PONTOS = {
  fora: [9.5, 0, 0.5, PI, 0], entrada: [9.5, 0, 7.5, PI, 0],
  cafe_pai: [3.2, 0, 9.7, P2, 0], cafe_mae: [5.4, 0, 9.7, -P2, 0], cafe_h: [4.2, 0, 8.9, 0, 0],
  cafe_l: [4.6, 0, 10.5, PI, 0], cafe_d: [3.8, 0, 10.5, PI, 0], cozinhar: [2.1, 0, 8.3, -P2, 0],
  churrasco: [3.2, 0, 19.5, -P2, 0], lavar: [13.6, 0, 25.4, P2, 0],
  j_pai: [2.925, 0.48, 13.825, 0, 0], j_mae: [3.925, 0.48, 13.825, 0, 0], j_h: [4.925, 0.48, 13.825, 0, 0],
  j_l: [2.925, 0.48, 16.125, PI, 0], j_d: [3.925, 0.48, 16.125, PI, 0],
  sofa1: [11.5, 0.45, 14.6, P2, 0], sofa2: [11.5, 0.45, 15.3, P2, 0], sofa3: [11.5, 0.45, 16.0, P2, 0],
  brincar_d: [9.6, 0.1, 16.2, 0, 0],
  cama_pai: [3.05, 4.55, 16.1, P2, 1], cama_mae: [2.9, 4.55, 16.9, P2, 1], cama_h: [2.75, 4.55, 7.9, P2, 1],
  cama_l: [2.5, 4.55, 12.7, P2, 1], cama_d: [14.25, 4.55, 10, P2, 1],
  estudar_h: [6.5, 4.45, 8.6, 0, 1], celular_h: [2.2, 4.55, 8.45, 0, 1], licao_l: [3.7, 4.1, 13.1, 0, 1],
  videogame_d: [13.6, 4.1, 8.4, P2, 1],
  comer_thor: [12.35, 0, 26.85, 0, 0], comer_pipoca: [12.75, 0, 26.85, 0, 0], cafe_cao: [4.5, 0, 11.4, PI, 0],
  caminha_sala: [8, 0.25, 17.2, P2, 0], sol_quintal: [5.5, 0, 24.5, 0, 0], mesa_thor: [4, 0, 15, P2, 0],
  garagem_thor: [4, 0, 4.5, PI, 0], pedir_pipoca: [3.5, 0, 13.2, 0, 0], q3_pipoca: [13.5, 4, 9.2, 0, 1],
  entrada_cao: [9.5, 0, 8.5, PI, 0], q2_pipoca: [3.8, 4.02, 12.9, 0, 1],
  comer_mingau: [6.4, 0, 11.05, 0, 0], comer_frajola: [6.85, 0, 11.05, 0, 0], esprega: [7.5, 0, 14.5, 0, 0],
  sofa_gato1: [11.5, 0.45, 14.15, P2, 0], sofa_gato2: [11.5, 0.45, 16.25, P2, 0], arranhador: [1.95, 0, 17.15, -P2, 0],
  q1_gato: [2.4, 4.55, 7.6, 0, 1], suite_gato: [2.6, 4.55, 17.25, 0, 1], escada_gato: [10.5, 2, 9.5, PI, 0],
  bancada_gato: [3.8, 0.91, 19.35, 0, 0], q2_gato: [1.9, 4.55, 12.4, 0, 1], sala_gato: [1.5, 0, 16.4, 0, 0],
};
const AREAS = { quintal: [], piscina: [] };
for (let z = 24; z <= 27; z++) for (let x = 1; x <= 10; x++) {
  const ch = TERREO[z][x];
  if (ch === '~') AREAS.piscina.push([x, z]); else if (ch === '"' || ch === '=') AREAS.quintal.push([x, z]);
}

// 'HH:MM ponto pose Texto'
const ROTINAS = {
  pai: ['06:30 cama_pai deitar Acordando', '07:00 cafe_pai trabalhar Tomando café', '08:00 fora fora Trabalhando fora',
    '18:00 entrada parado Chegando em casa', '18:30 churrasco trabalhar Fazendo churrasco', '19:30 j_pai comer Jantando',
    '20:30 sofa1 sentar Vendo TV', '22:30 cama_pai dormir Dormindo'],
  mae: ['06:30 cama_mae deitar Acordando', '07:00 cafe_mae trabalhar Tomando café', '08:00 j_mae notebook Trabalhando no notebook',
    '12:00 cozinhar trabalhar Cozinhando', '12:30 j_mae comer Almoçando', '14:00 lavar trabalhar Lavando roupa',
    '15:00 j_mae notebook Trabalhando no notebook', '17:00 ~piscina nadar Nadando na piscina', '19:00 cozinhar trabalhar Fazendo o jantar',
    '19:30 j_mae comer Jantando', '21:00 sofa2 sentar Vendo TV', '23:00 cama_mae dormir Dormindo'],
  helena: ['07:00 cafe_h trabalhar Tomando café', '07:30 fora fora Na escola', '12:20 entrada parado Chegando da escola',
    '12:30 j_h comer Almoçando', '14:00 estudar_h estudar Estudando', '16:00 celular_h celular No celular',
    '17:00 ~piscina nadar Nadando na piscina', '19:30 j_h comer Jantando', '20:30 celular_h celular No celular', '23:00 cama_h dormir Dormindo'],
  laura: ['07:00 cafe_l trabalhar Tomando café', '07:30 fora fora Na escola', '12:20 entrada parado Chegando da escola',
    '12:30 j_l comer Almoçando', '14:00 licao_l estudar Fazendo lição', '15:30 ~quintal brincar Brincando com os cachorros',
    '17:00 sofa3 sentar Vendo TV', '19:30 j_l comer Jantando', '21:00 cama_l dormir Dormindo'],
  davi: ['07:30 cafe_d trabalhar Tomando café', '08:00 brincar_d brincar Brincando na sala', '10:00 ~quintal brincar Brincando com os cachorros',
    '12:30 j_d comer Almoçando', '14:00 cama_d dormir Tirando um cochilo', '15:30 videogame_d videogame Jogando videogame',
    '17:00 ~piscina nadar Nadando na piscina', '19:30 j_d comer Jantando', '20:30 cama_d dormir Dormindo'],
  thor: ['06:00 comer_thor comer Comendo ração', '07:00 cafe_cao sentar Pedindo comida na cozinha', '09:00 sol_quintal deitar Deitado no sol',
    '12:30 mesa_thor deitar Embaixo da mesa', '15:30 ~quintal correr Brincando no quintal', '18:00 garagem_thor sentar Esperando o pai',
    '19:30 caminha_sala deitar Na caminha', '22:00 caminha_sala dormir Dormindo'],
  pipoca: ['06:00 comer_pipoca comer Comendo ração', '08:00 caminha_sala deitar Na caminha', '10:00 ~quintal correr Brincando no quintal',
    '12:30 pedir_pipoca sentar Pedindo comida', '14:00 q3_pipoca dormir Dormindo', '15:30 ~quintal correr Correndo no quintal',
    '18:00 entrada_cao sentar Esperando a família', '21:00 q2_pipoca dormir Dormindo'],
  mingau: ['06:00 comer_mingau comer Comendo', '07:00 esprega espreguicar Se espreguiçando', '09:00 sofa_gato2 dormir Dormindo no sofá',
    '13:00 arranhador arranhar Afiando as unhas', '15:00 q1_gato dormir Dormindo na cama', '19:00 comer_mingau comer Comendo',
    '21:00 sofa_gato1 deitar Deitado no sofá', '23:00 suite_gato dormir Dormindo'],
  frajola: ['06:00 comer_frajola comer Comendo', '08:00 escada_gato sentar Patrulhando a escada', '10:00 bancada_gato deitar Deitado na bancada',
    '13:00 q2_gato dormir Dormindo enrolado', '16:00 ~quintal correr Caçando no quintal', '19:00 comer_frajola comer Comendo',
    '21:00 sofa_gato2 deitar Deitado no sofá', '23:00 sala_gato dormir Dormindo'],
};
const parse = l => { const [h, ponto, pose, ...t] = l.split(' '); const [hh, mm] = h.split(':'); return { min: hh * 60 + +mm, ponto, pose, texto: t.join(' ') }; };

// ---- A* em grid (nó = [andar, x, z]) ----
const celula = (l, x, z) => (l ? SUPERIOR : TERREO)[z]?.[x];
const altura = (l, x, z) => (l ? 4 : celula(0, x, z) === 'E' ? 11 - z : 0);
const D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
function vizinhos(l, x, z) {
  const r = [], ch = celula(l, x, z);
  if (l === 1 && x === 9 && z === 7) r.push([0, 10, 7]);
  if (l === 0 && x === 10 && z === 7) r.push([1, 9, 7]);
  for (const [dx, dz] of D4) {
    const nx = x + dx, nz = z + dz, nc = celula(l, nx, nz);
    if (!nc || nc === '#' || nc === 'J' || (l === 1 && nc === 'E')) continue;
    if (l === 0 && (ch === 'E') !== (nc === 'E')) {
      const ok = dx === 0 && ((ch === 'E' && z === 10 && nz === 11) || (nc === 'E' && z === 11 && nz === 10));
      if (!ok) continue;
    }
    r.push([l, nx, nz]);
  }
  return r;
}
const chave = (l, x, z) => l * 1000 + z * 16 + x;
function aEstrela(ini, fim) {
  const h = n => Math.abs(n[1] - fim[1]) + Math.abs(n[2] - fim[2]) + Math.abs(n[0] - fim[0]) * 6;
  const g = new Map([[chave(...ini), 0]]), de = new Map(), aberta = [[h(ini), ini]], kf = chave(...fim);
  while (aberta.length) {
    let bi = 0;
    for (let i = 1; i < aberta.length; i++) if (aberta[i][0] < aberta[bi][0]) bi = i;
    const [, n] = aberta.splice(bi, 1)[0], kn = chave(...n);
    if (kn === kf) { const c = [n]; let k = kn; while (de.has(k)) { const p = de.get(k); c.unshift(p); k = chave(...p); } return c; }
    for (const v of vizinhos(...n)) {
      const kv = chave(...v), ng = g.get(kn) + (celula(...v) === '~' ? 4 : 1);
      if (ng < (g.get(kv) ?? 1e9)) { g.set(kv, ng); de.set(kv, n); aberta.push([ng + h(v), v]); }
    }
  }
  return [fim];
}

// ---- agentes ----
export function criarMundoVivo(scene) {
  let hora = 6 * 60 + 50, t = 0;
  const agentes = [...FAMILIA, ...ANIMAIS].map(def => {
    const m = gerarVoxel(def), placa = placaNome(def.nome);
    placa.position.y = def.tipo === 'quadrupede' ? def.alt + 0.35 : def.altura + 0.45;
    m.root.add(placa); scene.add(m.root);
    const vel = def.tipo !== 'quadrupede' ? (def.altura < 1.6 ? 2.4 : 2.0) : def.especie === 'cao' ? 2.6 : 2.2;
    return { def, m, placa, vel, l: 0, rotina: ROTINAS[def.id].map(parse), idx: -1, caminho: [], pausa: 0, movendo: false, item: null };
  });

  const itemAtual = a => {
    let i = a.rotina.length - 1;
    for (let k = 0; k < a.rotina.length; k++) if (a.rotina[k].min <= hora) i = k;
    return i;
  };
  const alvoDe = item => {
    if (item.ponto[0] !== '~') return PONTOS[item.ponto];
    const [x, z] = AREAS[item.ponto.slice(1)][Math.floor(Math.random() * AREAS[item.ponto.slice(1)].length)];
    return [x + 0.5, 0, z + 0.5, Math.random() * 6, 0];
  };
  function planejar(a, alvo) {
    const p = a.m.root.position, ini = [a.l, Math.floor(p.x), Math.floor(p.z)];
    const fim = [alvo[4], Math.floor(alvo[0]), Math.floor(alvo[2])];
    a.caminho = aEstrela(ini, fim).slice(1).map(([l, x, z]) => ({ x: x + 0.5, y: altura(l, x, z), z: z + 0.5, l }));
    a.caminho.push({ x: alvo[0], y: alvo[1], z: alvo[2], l: alvo[4], fim: alvo });
  }
  function posicionar(a, alvo) {
    a.m.root.position.set(alvo[0], alvo[1], alvo[2]); a.m.root.rotation.y = alvo[3]; a.l = alvo[4]; a.caminho = [];
  }

  // começa cada um já no lugar da atividade atual
  for (const a of agentes) {
    a.idx = itemAtual(a); a.item = a.rotina[a.idx];
    posicionar(a, alvoDe(a.item));
    if (a.item.pose === 'fora') a.m.root.visible = false;
  }

  function update(dt, fantasma) {
    t += dt; hora = (hora + dt * MIN_POR_SEG) % 1440;
    for (const a of agentes) {
      const i = itemAtual(a), root = a.m.root;
      if (i !== a.idx) {
        a.idx = i; a.item = a.rotina[i];
        if (!root.visible) { posicionar(a, PONTOS.fora); root.visible = true; }
        planejar(a, alvoDe(a.item));
      }
      const wander = a.item.ponto[0] === '~';
      if (!a.caminho.length && wander && (a.pausa -= dt) <= 0) { planejar(a, alvoDe(a.item)); a.pausa = 1.5 + Math.random() * 3; }
      a.movendo = a.caminho.length > 0;
      if (a.movendo) {
        const w = a.caminho[0], dx = w.x - root.position.x, dz = w.z - root.position.z, d = Math.hypot(dx, dz);
        const passo = a.vel * (a.item.pose === 'correr' ? 1.7 : 1) * (a.item.pose === 'nadar' ? 0.6 : 1) * dt;
        if (d <= passo) {
          root.position.x = w.x; root.position.z = w.z; root.position.y = w.y; a.l = w.l; a.caminho.shift();
          if (w.fim) { if (!wander) posicionar(a, w.fim); if (a.item.pose === 'fora') root.visible = false; }
        } else {
          root.position.x += (dx / d) * passo; root.position.z += (dz / d) * passo;
          root.position.y += (w.y - root.position.y) * Math.min(1, passo / d);
          root.rotation.y = Math.atan2(dx, dz);
        }
      }
      const pose = a.movendo && a.item.pose !== 'nadar' && a.item.pose !== 'correr' ? 'andar' : a.item.pose;
      animar(a.m, pose, t, a.movendo);
      a.placa.visible = root.visible && root.position.distanceTo(fantasma) < 5;
    }
  }

  return {
    update, agentes,
    get hora() { return hora; },
    posicoes: () => agentes.filter(a => a.m.root.visible).map(a => a.m.root.position),
  };
}
