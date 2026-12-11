# Fantasma na Casa – jogo voxel 3D

## Stack
HTML + JS puro + Three.js via CDN (importmap, ES modules). Sem npm, bundler, framework ou build.
Caminhos sempre relativos (GitHub Pages).

## Estrutura
- index.html – importmap, canvas, HUD
- src/main.js – cena, loop, relógio, HUD
- src/casa.js – casa a partir do grid do spec, móveis, portas
- src/fantasma.js – câmera 1ª pessoa, controles desktop/celular, colisão (G)
- src/personagens.js – gerador voxel compartilhado + família
- src/animais.js – cachorros e gatos (usam o mesmo gerador)
- src/rotina.js – rotinas, máquina de estados, A*
- src/mundo.js – rua, vizinhos, árvores, morros, nuvens
- docs/spec.md – planta, paleta, personagens, rotinas (fonte única)

## Regras de economia
- Arquivos com no máximo ~300 linhas.
- Edições pontuais (Edit); não reescrever arquivos inteiros sem necessidade.
- Não abrir imagens de referência; usar só docs/spec.md.
- Sem texturas: MeshLambertMaterial de cor sólida; reaproveitar geometria/material; InstancedMesh para paredes e piso.
- Um único gerador de modelo voxel (proporções + cores) para pessoas e animais.
- Respostas curtas: o que foi feito + o que testar. Sem explicar código.
- Nada fora do escopo sem perguntar.
- Fim de cada fase: commit git e parar para teste.
- referencias/ nunca vai para o repositório (.gitignore).
