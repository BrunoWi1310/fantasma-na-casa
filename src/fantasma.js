// Fantasma: câmera em 1ª pessoa, voo livre, colisão opcional (G), controles touch.
const VEL = 4, OLHO = 1.6, RAIO = 0.3, GRAV = 20;
const $ = id => document.getElementById(id);

export function criarFantasma(camera, dom) {
  const pos = { x: 8, y: 2.5, z: -4 };
  let yaw = Math.PI, pitch = -0.1, colisao = false, vy = 0, t = 0;
  let solido = () => false;
  const teclas = new Set();
  const joy = { x: 0, y: 0 }, vert = { up: 0, down: 0 };

  const aviso = txt => {
    const a = $('aviso'); a.textContent = txt; a.style.opacity = 1;
    clearTimeout(aviso.t); aviso.t = setTimeout(() => (a.style.opacity = 0), 1500);
  };
  const alternarColisao = () => {
    colisao = !colisao; vy = 0;
    aviso(colisao ? 'Colisão LIGADA – andando como gente' : 'Colisão DESLIGADA – atravessando paredes');
  };

  // teclado
  addEventListener('keydown', e => {
    teclas.add(e.code);
    if (e.code === 'KeyG' && !e.repeat) alternarColisao();
    if (e.code === 'Space') e.preventDefault();
  });
  addEventListener('keyup', e => teclas.delete(e.code));

  // mouse + pointer lock
  const touch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const celular = touch && matchMedia('(pointer: coarse)').matches;
  if (touch) document.body.classList.add('touch');
  if (celular) $('dica').textContent = 'Joystick: andar · arraste a tela: olhar · ▲▼ subir/descer · G colisão';
  let comMouse = false;
  $('inicio').addEventListener('click', e => {
    $('inicio').style.display = 'none';
    comMouse = e.pointerType !== 'touch' && !celular;
    if (comMouse) Promise.resolve(dom.requestPointerLock()).catch(() => {});
    else { // celular: tela cheia e trava na horizontal (onde o navegador permitir)
      const p = document.documentElement.requestFullscreen?.();
      Promise.resolve(p).then(() => screen.orientation?.lock?.('landscape')).catch(() => {});
    }
  });
  document.addEventListener('pointerlockchange', () => {
    if (!document.pointerLockElement && comMouse) $('inicio').style.display = 'flex';
  });
  addEventListener('mousemove', e => {
    if (document.pointerLockElement !== dom) return;
    olhar(e.movementX * 0.0022, e.movementY * 0.0022);
  });
  function olhar(dx, dy) {
    yaw -= dx;
    pitch = Math.max(-1.5, Math.min(1.5, pitch - dy));
  }

  // touch: joystick à esquerda, arrastar para olhar, botões subir/descer/G
  if (touch) {
    const base = $('joy'), bola = base.firstElementChild;
    let joyId = null, lookId = null, lx = 0, ly = 0;
    base.addEventListener('touchstart', e => { joyId = e.changedTouches[0].identifier; moverJoy(e.changedTouches[0]); e.preventDefault(); });
    function moverJoy(tc) {
      const r = base.getBoundingClientRect(), raio = r.width / 2;
      let dx = (tc.clientX - r.left - raio) / (raio * 0.8), dy = (tc.clientY - r.top - raio) / (raio * 0.8);
      const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; }
      if (m < 0.15) dx = dy = 0; // zona morta
      joy.x = dx; joy.y = dy;
      bola.style.transform = `translate(${dx * raio * 0.65}px,${dy * raio * 0.65}px)`;
    }
    dom.addEventListener('touchstart', e => {
      if (lookId !== null) return;
      const tc = e.changedTouches[0]; lookId = tc.identifier; lx = tc.clientX; ly = tc.clientY;
    }, { passive: true });
    addEventListener('touchmove', e => {
      for (const tc of e.changedTouches) {
        if (tc.identifier === joyId) moverJoy(tc);
        else if (tc.identifier === lookId) { olhar((tc.clientX - lx) * 0.006, (tc.clientY - ly) * 0.006); lx = tc.clientX; ly = tc.clientY; }
      }
      e.preventDefault();
    }, { passive: false });
    const soltar = e => {
      for (const tc of e.changedTouches) {
        if (tc.identifier === joyId) { joyId = null; joy.x = joy.y = 0; bola.style.transform = ''; }
        if (tc.identifier === lookId) lookId = null;
      }
    };
    addEventListener('touchend', soltar); addEventListener('touchcancel', soltar);
    const botao = (id, k) => {
      $(id).addEventListener('touchstart', e => { vert[k] = 1; e.preventDefault(); e.stopPropagation(); });
      for (const ev of ['touchend', 'touchcancel']) $(id).addEventListener(ev, () => (vert[k] = 0));
    };
    botao('up', 'up'); botao('down', 'down');
    $('gbt').addEventListener('touchstart', e => { alternarColisao(); e.preventDefault(); e.stopPropagation(); });
  }

  // colisão: corpo do fantasma ocupa de pés (y) até pés + 1.8
  const pes = () => pos.y - OLHO;
  function bate(x, y0, z) {
    for (const ox of [-RAIO, RAIO]) for (const oz of [-RAIO, RAIO])
      for (const oy of [0.05, 0.9, 1.75])
        if (solido(Math.floor(x + ox), Math.floor(y0 + oy), Math.floor(z + oz))) return true;
    return false;
  }
  // chão exatamente sob os pés (evita afundar e quicar a cada quadro)
  function pisando(x, y, z) {
    for (const ox of [-RAIO, RAIO]) for (const oz of [-RAIO, RAIO])
      if (solido(Math.floor(x + ox), Math.floor(y), Math.floor(z + oz))) return true;
    return false;
  }
  function moverH(dx, dz) {
    for (const [ax, az] of [[dx, 0], [0, dz]]) {
      const nx = pos.x + ax, nz = pos.z + az;
      if (!bate(nx, pes(), nz)) { pos.x = nx; pos.z = nz; }
      else if (!bate(nx, pes() + 1, nz) && vy === 0) { pos.x = nx; pos.z = nz; pos.y += 1; } // sobe degrau
    }
  }

  function update(dt) {
    t += dt;
    const k = c => teclas.has(c);
    let f = (k('KeyW') || k('ArrowUp') ? 1 : 0) - (k('KeyS') || k('ArrowDown') ? 1 : 0) - joy.y;
    let s = (k('KeyD') || k('ArrowRight') ? 1 : 0) - (k('KeyA') || k('ArrowLeft') ? 1 : 0) + joy.x;
    const m = Math.hypot(f, s); if (m > 1) { f /= m; s /= m; }
    const sx = Math.sin(yaw), cz = Math.cos(yaw);
    const dx = (-sx * f + cz * s) * VEL * dt, dz = (-cz * f - sx * s) * VEL * dt;
    const v = ((k('Space') || vert.up) ? 1 : 0) - ((k('ShiftLeft') || k('ShiftRight') || vert.down) ? 1 : 0);

    if (!colisao) {
      pos.x += dx; pos.z += dz; pos.y = Math.max(0.3, pos.y + v * VEL * dt);
    } else {
      moverH(dx, dz);
      vy -= GRAV * dt;
      const ny = pos.y + vy * dt;
      if (vy < 0 && pisando(pos.x, ny - OLHO, pos.z)) { pos.y = Math.floor(ny - OLHO) + 1 + OLHO; vy = 0; }
      else if (vy > 0 && bate(pos.x, ny - OLHO, pos.z)) vy = 0;
      else pos.y = ny;
      if (v > 0 && vy === 0) vy = 6; // pulo
    }

    const bob = colisao ? 0 : Math.sin(t * 2) * 0.06;
    camera.position.set(pos.x, pos.y + bob, pos.z);
    camera.rotation.set(pitch, yaw, Math.sin(t * 1.3) * (colisao ? 0 : 0.01), 'YXZ');
  }

  return { update, pos, setSolido: fn => (solido = fn), get colisao() { return colisao; } };
}
