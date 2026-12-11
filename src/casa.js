// Casa voxel construída a partir do grid do docs/spec.md.
import * as THREE from 'three';

export const TERREO = [
  'RRRRRRRRRRRRRRRR', '================', 'PPPPPPPP"=""""""', 'PPPPPPPP"=""""""',
  'PPPPPPPP"=""""""', 'PPPPPPPP"=""""""', '#JJJ#####D###J##', '#CCCCCCC#HEE#LL#',
  '#CCCCCCC#HEE#LL#', '#CCCCCCCDHEE#LL#', '#CCCCCCC#HEE##D#', '#CCCCCCC#HHHHHH#',
  '#####D###HH#####', '#SSSSSSSSSSSSSS#', '#SSSSSSSSSSSSSS#', 'JSSSSSSSSSSSSSS#',
  '#SSSSSSSSSSSSSS#', '#SSSSSSSSSSSSSS#', '##JJDDJJ##JJDD##', '#GGGGGGGGGGGGGG#',
  '#GGGGGGGGGGGGGG#', '#GGGGGGGGGGGGGG#', '#GGGGGGGGGGGGGG#', '#GGGGGGGGGGGGGG#',
  '#""""""""""#AAA#', '#~~~~~=====DAAA#', '#~~~~~=====#AAA#', '#~~~~~=====#AAA#',
  '#==========#####', '################',
];
// andar superior: linhas 06..18 (índice = linha); demais indefinidas
export const SUPERIOR = [];
[
  '#JJJJ####J###JJ#', '#1111111#HEE#33#', '#1111111DHEE#33#', '#1111111#HEED33#',
  '#########HEE#33#', '#2222222DHHHH###', 'J2222222#HHHDBB#', '#2222222#HHH#BB#',
  '##########D#####', '#MMMMMMMM#KK#BB#', 'JMMMMMMMMDKKDBB#', '#MMMMMMMM#KK#BB#',
  '##JJJJ##########',
].forEach((l, i) => (SUPERIOR[6 + i] = l));
export const ANDAR_Y = [0, 4];

const PISO = {
  C: '#ECECEA', A: '#ECECEA', L: '#D9C3A0', H: '#D9C3A0', S: '#D9C3A0', D: '#D9C3A0', E: '#D9C3A0',
  G: '#D9CDB5', R: '#5A5A5A', '=': '#CFC8B8', '"': '#6DAA3C', '~': '#3BA7D9', P: '#BDB8AE',
  1: '#7A4A2A', 2: '#7A4A2A', 3: '#7A4A2A', M: '#7A4A2A', K: '#7A4A2A', B: '#F5F5F3',
};
const FORA = 'R="~P', BRANCO = '#F2F0EA', INTERNA = '#F3EFE6', FACHADA = ['#C9DC8A', '#9CC66A'];
const ehParede = ch => ch === '#' || ch === 'J' || ch === 'D';

const caixas = [], vidros = [], solidos = new Set(), portas = [];
const b = (x, y, z, w, h, d, c) => caixas.push([x, y, z, w, h, d, c]);
const v = (x, y, z, w, h, d) => vidros.push([x, y, z, w, h, d]);
const sol = (x, y, z) => solidos.add(x + ',' + y + ',' + z);

function corParede(g, x, z, andar) {
  let gourmet = false;
  for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const ch = g[z + dz]?.[x + dx];
    if (ch === undefined || FORA.includes(ch)) return FACHADA[andar];
    if (ch === 'G') gourmet = true;
  }
  return gourmet ? '#E8DCC0' : INTERNA;
}

function construirAndar(g, andar) {
  const y0 = ANDAR_Y[andar];
  g.forEach((linha, z) => {
    if (!linha) return;
    [...linha].forEach((ch, x) => {
      const h = andar === 0 && ((z >= 24 && x < 11) || z === 29) ? 2 : 3;
      if (!ehParede(ch)) {
        if (andar === 0) b(x, -0.02, z, 1, 0.04, 1, PISO[ch]);
        if (ch === 'E' && andar === 0) {
          const k = 11 - z; // degraus: linha 10 = 1 bloco ... linha 07 = 4 blocos
          b(x, 0, z, 1, k - 0.08, 1, BRANCO); b(x, k - 0.08, z, 1, 0.08, 1, '#8A4B2A');
          for (let y = 0; y < k; y++) sol(x, y, z);
        }
        return;
      }
      const cor = corParede(g, x, z, andar);
      if (ch === '#') { b(x, y0, z, 1, h, 1, cor); for (let y = 0; y < h; y++) sol(x, y0 + y, z); return; }
      const aoLongoX = ehParede(linha[x - 1]) || ehParede(linha[x + 1]);
      if (ch === 'J') {
        b(x, y0, z, 1, 1, 1, cor); b(x, y0 + 2, z, 1, h - 2, 1, cor);
        aoLongoX ? v(x, y0 + 1, z + 0.45, 1, 1, 0.1) : v(x + 0.45, y0 + 1, z, 0.1, 1, 1);
        for (let y = 0; y < h; y++) sol(x, y0 + y, z);
      } else { // porta
        b(x, y0 + 2, z, 1, h - 2, 1, cor);
        for (let y = 2; y < h; y++) sol(x, y0 + y, z);
        porta(x, y0, z, aoLongoX, andar === 0 && z === 18);
      }
    });
  });
}

const geoPorta = new THREE.BoxGeometry(1, 2, 0.08).translate(0.5, 1, 0);
const matPorta = new THREE.MeshLambertMaterial({ color: BRANCO });
const matVidro = new THREE.MeshLambertMaterial({ color: '#9FE3D4', transparent: true, opacity: 0.35, depthWrite: false });
function porta(x, y, z, aoLongoX, vidro) {
  const piv = new THREE.Group();
  piv.add(new THREE.Mesh(geoPorta, vidro ? matVidro : matPorta));
  if (aoLongoX) piv.position.set(x, y, z + 0.5);
  else { piv.position.set(x + 0.5, y, z); piv.rotation.y = -Math.PI / 2; }
  piv.userData = { base: piv.rotation.y, ang: 0, cx: x + 0.5, cz: z + 0.5, y };
  portas.push(piv);
}

function lajes() {
  for (let z = 6; z <= 18; z++) for (let x = 0; x < 16; x++) {
    const ch = SUPERIOR[z][x];
    if (ch !== 'E') { b(x, 3, z, 1, 0.9, 1, INTERNA); b(x, 3.9, z, 1, 0.1, 1, PISO[ch] || INTERNA); sol(x, 3, z); }
    b(x, 7, z, 1, 0.3, 1, BRANCO); sol(x, 7, z);
    if (x === 0 || x === 15 || z === 6 || z === 18) { b(x, 7.3, z, 1, 0.7, 1, BRANCO); }
  }
  for (let z = 19; z <= 23; z++) { // telhado gourmet
    b(0, 3, z, 16, 0.3, 1, '#C98B5A'); b(0, 2.75, z + 0.4, 16, 0.25, 0.2, '#A0642E');
    for (let x = 0; x < 16; x++) sol(x, 3, z);
  }
  for (let z = 24; z <= 28; z++) for (let x = 11; x < 16; x++) { b(x, 3, z, 1, 0.3, 1, BRANCO); sol(x, 3, z); }
  // pergola da garagem
  for (const [x, z] of [[0, 2], [7.6, 2], [0, 5.6], [7.6, 5.6]]) b(x, 0, z, 0.4, 3, 0.4, '#BDB8AE');
  b(0, 3, 2, 8, 0.3, 0.4, '#BDB8AE'); b(0, 3, 5.6, 8, 0.3, 0.4, '#BDB8AE');
  for (let z = 2.5; z < 5.6; z += 0.5) b(0, 3.3, z, 8, 0.15, 0.15, '#BDB8AE');
  // rua e calçada estendidas
  b(-40, -0.03, 0, 96, 0.05, 1, PISO.R); b(-40, -0.03, 1, 96, 0.05, 1, '#B5ADA0');
  v(9.95, 1, 7, 0.05, 4, 4); // guarda-corpo de vidro da escada
}

// ---- móveis (compostos de blocos) ----
const mesa = (x, y, z, w, d, h, c) => {
  b(x, y + h - 0.08, z, w, 0.08, d, c);
  for (const [a, e] of [[x, z], [x + w - 0.1, z], [x, z + d - 0.1], [x + w - 0.1, z + d - 0.1]]) b(a, y, e, 0.1, h - 0.08, 0.1, c);
};
const cadeira = (x, y, z, c, encostoZ) => { b(x, y, z, 0.45, 0.48, 0.45, c); b(x, y + 0.48, z + encostoZ * 0.37, 0.45, 0.5, 0.08, c); };
const cama = (x, y, z, w, d, lencol, cab = BRANCO) => {
  b(x, y, z, w, 0.4, d, BRANCO); b(x, y + 0.4, z, w, 0.15, d, lencol);
  b(x + 0.15, y + 0.55, z + 0.1, 0.35, 0.12, d - 0.2, '#FFFFFF'); b(x, y, z, 0.15, 1.1, d, cab);
};
const vaso = (x, y, z) => { b(x, y, z, 0.4, 0.4, 0.55, '#FFFFFF'); b(x, y + 0.4, z, 0.4, 0.4, 0.15, '#FFFFFF'); };
const tv = (x, y, z, d) => b(x, y, z, 0.05, d * 0.56, d, '#111111');

function moveis() {
  // cozinha
  b(1, 0, 7, 0.7, 0.85, 4.5, '#D8D6D0'); b(1, 0.85, 7, 0.75, 0.06, 4.5, '#1E1E22');
  b(1.15, 0.91, 8, 0.45, 0.02, 0.6, '#333333'); b(1.15, 0.88, 10, 0.45, 0.04, 0.6, '#B0B4B8');
  const pw = ['#E5B82E', '#3F8FCB', '#D64545', '#4BA35A'];
  let i = 0;
  for (let z = 7; z < 11.5; z += 0.5) for (let y = 1; y < 2.5; y += 0.5) b(1, y, z, 0.03, 0.5, 0.5, pw[(i++ * 7 + 3) % 4]);
  b(6.2, 0, 7, 0.8, 1.9, 0.7, '#C8CCD0'); b(5.3, 0, 7, 0.85, 2.2, 0.65, '#D8D6D0'); b(5.4, 0.9, 7.66, 0.65, 0.55, 0.02, '#333333');
  b(3.5, 0, 9.2, 1.6, 0.9, 1, '#C9B79A');
  b(6.3, 0, 11.3, 0.25, 0.1, 0.25, '#D64545'); b(6.7, 0, 11.3, 0.25, 0.1, 0.25, '#3F8FCB'); // ração gatos
  // lavabo
  vaso(13.2, 0, 7.1); b(14.4, 0.8, 8, 0.6, 0.12, 1, '#C9B79A'); v(14.5, 0.92, 8.3, 0.4, 0.15, 0.4);
  // sala
  b(14.9, 0.6, 14, 0.1, 1.6, 2.5, '#5C3420'); tv(14.85, 1.1, 14.5, 1.4); b(14.4, 0, 14.2, 0.5, 0.45, 2, '#3A2418');
  b(11, 0, 14, 0.9, 0.45, 2.4, '#8C8C8C'); b(11, 0.45, 14, 0.25, 0.5, 2.4, '#7A7A7A');
  b(11, 0.45, 14, 0.9, 0.25, 0.2, '#7A7A7A'); b(11, 0.45, 16.2, 0.9, 0.25, 0.2, '#7A7A7A');
  mesa(2.5, 0, 14.3, 3, 1.4, 0.78, '#C9B79A');
  for (let k = 0; k < 3; k++) { cadeira(2.7 + k, 0, 13.6, '#E8E2D4', 0); cadeira(2.7 + k, 0, 15.9, '#E8E2D4', 1); }
  b(3.9, 2.4, 14.9, 0.2, 0.2, 0.2, '#FFF3C4'); b(3.98, 2.6, 14.98, 0.04, 0.4, 0.04, '#222222');
  b(7.5, 0, 16.8, 1, 0.25, 0.8, '#8C5A3C'); b(7.6, 0.1, 16.9, 0.8, 0.2, 0.6, '#D9C3A0'); // caminha cachorro
  b(1.2, 0, 16.9, 0.5, 0.08, 0.5, '#C9B79A'); b(1.35, 0.08, 17.05, 0.2, 1, 0.2, '#D2B48C'); b(1.2, 1.08, 16.9, 0.5, 0.08, 0.5, '#C9B79A');
  b(11, 2.3, 17.75, 1, 0.3, 0.25, BRANCO); // ar-condicionado
  // gourmet
  b(1, 0, 19, 1.6, 2, 1, '#E2A877'); b(2.58, 0.9, 19.2, 0.03, 0.6, 0.6, '#222222'); b(1.3, 2, 19.2, 1, 1.6, 0.6, '#E2A877');
  b(3, 0, 19, 4, 0.85, 0.7, '#D8D6D0'); b(3, 0.85, 19, 4, 0.06, 0.75, '#1E1E22'); b(3.4, 0.91, 19.1, 0.6, 0.02, 0.45, '#333333');
  const hid = ['#6F8FB5', '#F0EDE4', '#A0522D'];
  i = 0;
  for (let x = 3; x < 7; x += 0.5) for (let y = 1; y < 2; y += 0.5) b(x, y, 19, 0.5, 0.5, 0.03, hid[i++ % 3]);
  b(3, 0, 21, 3, 0.9, 0.8, '#F0EDE4'); b(3, 0.9, 21, 3, 0.06, 0.8, '#1E1E22');
  b(7.5, 2.2, 19.05, 0.5, 0.5, 0.1, '#333333');
  v(9, 0.72, 20.2, 4, 0.06, 1.6);
  for (const [a, e] of [[9.1, 20.3], [12.8, 20.3], [9.1, 21.6], [12.8, 21.6]]) b(a, 0, e, 0.1, 0.72, 0.1, '#DDDDDD');
  for (let k = 0; k < 4; k++) { cadeira(9.3 + k, 0, 19.5, '#FFFFFF', 0); cadeira(9.3 + k, 0, 21.9, '#FFFFFF', 1); }
  for (let k = 0; k < 3; k++) { b(9.7 + k * 1.2, 2.1, 20.85, 0.3, 0.4, 0.3, '#C47A4A'); b(9.83 + k * 1.2, 2.5, 20.98, 0.04, 0.25, 0.04, '#222222'); }
  // quintal
  for (const x of [7, 8.5]) { b(x, 0, 25.3, 0.7, 0.3, 1.8, '#5A3E2B'); b(x, 0.3, 25.3, 0.7, 0.4, 0.2, '#5A3E2B'); }
  b(8.3, 0, 24.2, 0.6, 0.5, 0.6, '#E8E2D4'); b(8.53, 0.5, 24.43, 0.15, 1.5, 0.15, '#8A6A4A');
  b(7.9, 2, 24, 1.4, 0.15, 1, '#4E8A2E'); b(8.1, 2.05, 23.8, 1, 0.15, 1.4, '#4E8A2E');
  // edícula
  b(14.2, 0, 25, 0.75, 0.9, 0.75, BRANCO); b(14.15, 0.4, 25.2, 0.05, 0.35, 0.35, '#9FB3C2');
  b(14.3, 0.6, 26, 0.65, 0.3, 0.6, '#E0E0E0'); b(14.5, 0, 26.2, 0.2, 0.6, 0.2, '#E0E0E0');
  b(12.2, 0, 27.2, 0.3, 0.12, 0.3, '#3F8FCB'); b(12.6, 0, 27.2, 0.3, 0.12, 0.3, '#C0C0C0');
  b(12.2, 0, 24.2, 1.1, 0.25, 0.9, '#4A6FA5');
  // quarto 1 (filha mais velha)
  cama(1, 4, 7.2, 2, 1.4, '#F4C6D4');
  b(2, 5, 9.97, 0.8, 0.6, 0.03, '#F4B6C8'); b(3.2, 5.6, 9.97, 0.9, 0.7, 0.03, '#F3E08A');
  b(4.6, 5, 9.97, 1, 0.8, 0.03, '#9FDCCF'); b(5.8, 4.8, 9.97, 0.7, 0.6, 0.03, '#F3E08A');
  b(4, 6.3, 7, 1, 0.3, 0.25, BRANCO); mesa(5.8, 4, 9.2, 1.4, 0.6, 0.75, BRANCO);
  // quarto 2 (filha do meio)
  cama(1, 4, 12, 2, 1.4, '#F3D36B');
  b(4, 4, 11, 2, 2.2, 0.6, BRANCO); b(4.98, 4, 11.6, 0.04, 2.2, 0.01, '#BBBBBB'); b(3, 4, 12.6, 1.5, 0.02, 1, '#E9B8C0');
  // quarto 3 (filho mais novo)
  cama(13, 4, 9.5, 2, 1, '#3F6FCB');
  b(13.2, 4.75, 7, 1.6, 0.05, 0.5, BRANCO); b(13.2, 5.6, 7, 1.6, 0.6, 0.35, BRANCO);
  b(14.97, 5.3, 8, 0.03, 0.5, 0.5, '#C98B5A'); b(14.96, 5.5, 7.85, 0.04, 0.1, 0.8, '#8A6A4A');
  b(14.97, 4.9, 9.2, 0.03, 0.35, 0.35, '#3F8FCB');
  tv(14.92, 4.9, 8.1, 0.7); b(14.5, 4, 8.2, 0.4, 0.15, 0.3, '#222222');
  // banheiros
  for (const z of [12.1, 15.1]) {
    b(14.4, 4, z, 0.6, 0.8, 0.8, BRANCO); b(14.35, 4.8, z, 0.65, 0.06, 0.8, '#CFC6B5');
    vaso(13.2, 4, z); b(14.97, 4, z + 0.9, 0.03, 3, 0.15, '#3E6B1F');
  }
  v(13, 4, 12.95, 1, 2, 0.05); v(13, 4, 16.95, 2, 2, 0.05);
  // suíte + closet
  cama(1, 4, 15.6, 2, 1.8, '#E8E2D4', '#A39480');
  b(1, 4.4, 15.1, 0.4, 0.25, 0.45, '#D8C9A0'); b(1, 4.4, 17.45, 0.4, 0.25, 0.45, '#D8C9A0');
  b(8.9, 4, 15.1, 0.1, 2.6, 2.8, '#3B2A22'); tv(8.85, 5, 15.8, 1.4);
  b(5, 6.3, 15, 1.1, 0.3, 0.25, BRANCO);
  b(11.4, 4, 15, 0.6, 2.6, 3, BRANCO); for (let y = 4.5; y < 6.5; y += 0.5) b(10.9, y, 15, 0.5, 0.04, 3, '#E0E0E0');
}

function instancias(lista, mat, comCor) {
  const m = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, lista.length);
  const mx = new THREE.Matrix4(), c = new THREE.Color();
  lista.forEach(([x, y, z, w, h, d, cor], i) => {
    m.setMatrixAt(i, mx.makeScale(w, h, d).setPosition(x + w / 2, y + h / 2, z + d / 2));
    if (comCor) m.setColorAt(i, c.set(cor));
  });
  return m;
}

export function criarCasa() {
  construirAndar(TERREO, 0); construirAndar(SUPERIOR, 1); lajes(); moveis();
  const grupo = new THREE.Group();
  grupo.add(instancias(caixas, new THREE.MeshLambertMaterial(), true), instancias(vidros, matVidro, false), ...portas);
  return {
    grupo,
    solido: (x, y, z) => y < 0 || solidos.has(x + ',' + y + ',' + z),
    // abre portas quando alguém (fantasma, pessoas, animais) chega perto
    atualizarPortas(dt, posicoes) {
      for (const p of portas) {
        const u = p.userData;
        const perto = posicoes.some(q => Math.abs(q.x - u.cx) < 1.6 && Math.abs(q.z - u.cz) < 1.6 && q.y >= u.y - 0.5 && q.y < u.y + 3.5);
        u.ang += ((perto ? 1.45 : 0) - u.ang) * Math.min(1, dt * 6);
        p.rotation.y = u.base + u.ang;
      }
    },
  };
}
