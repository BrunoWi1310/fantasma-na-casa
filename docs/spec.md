# Spec – Fantasma na Casa (voxel)

Fonte única de verdade. As imagens de referência não são mais consultadas.
Escala: 1 caractere = 1 bloco = ~1 m. Pé-direito: 3 blocos por andar. Sobrado geminado de condomínio (parede-meia em x=15).
Eixo x = colunas (0..15), eixo z = linhas (00 = rua, cresce para o fundo).

## Legenda do grid
```
#  parede          J  janela (parede c/ vidro)   D  porta
E  escada (sobe da linha 08 para a 11, sai no corredor de cima linha 12)   R  rua (asfalto)
=  calçada / deck  "  grama   ~  piscina   P  garagem (pergola por cima)
H  corredor/hall   C  cozinha  L  lavabo   S  sala estar/jantar
G  área gourmet (coberta, telhado de madeira)   A  edícula (lavanderia/depósito)
1  quarto da Olivia   2  quarto da filha do meio   3  quarto do filho caçula   H (em cima) corredor
M  suíte do casal (closet e banheiro por dentro)   K  closet   B  banheiro
```

## Térreo (y = 0)
```
     0123456789012345
00   RRRRRRRRRRRRRRRR
01   ================
02   PPPPPPPP"=""""""
03   PPPPPPPP"=""""""
04   PPPPPPPP"=""""""
05   PPPPPPPP"=""""""
06   #JJJ#####D###J##
07   #CCCCCCC#HHH#LL#
08   #CCCCCCC#HEE#LL#
09   #CCCCCCCDHEE#LL#
10   #CCCCCCC#HEE##D#
11   #CCCCCCC#HEEHHH#
12   #####D###HHHH###
13   #SSSSSSSSSSSSSS#
14   #SSSSSSSSSSSSSS#
15   JSSSSSSSSSSSSSS#
16   #SSSSSSSSSSSSSS#
17   #SSSSSSSSSSSSSS#
18   ##JJDDJJ##JJDD##
19   #GGGGGGGGGGGGGG#
20   #GGGGGGGGGGGGGG#
21   #GGGGGGGGGGGGGG#
22   #GGGGGGGGGGGGGG#
23   #GGGGGGGGGGGGGG#
24   #""""""""""#AAA#
25   #~~~~~=====DAAA#
26   #~~~~~=====#AAA#
27   #~~~~~=====#AAA#
28   #==========#####
29   ################
```
Área gourmet: lados abertos para o quintal (linha 23 → 24 sem parede, só cortina/toldo bege).

## Andar superior (y = 3), linhas 06–21 (avança sobre o gourmet, com 2 pilares)
```
     0123456789012345
06   ##JJ###J##J##J##
07   #2222#333####BB#
08   #2222#333#EE#BB#
09   #2222#333#EE#BB#
10   #2222#333#EE#BB#
11   ##D####D##EE##D#
12   #HHHHHHHHHHHHHH#
13   ####D#####D#####
14   #11111#KK#MM#BB#
15   #11111#KKDMMDBB#
16   J11111####MM####
17   #11111#MMMMMMMM#
18   #11111#MMMMMMMM#
19   #11111#MMMMMMMM#
20   #11111#MMMMMMMM#
21   ##JJJ####JJJJ###
```
E no andar de cima = vão da escada (guarda-corpo de vidro). Suíte: porta do corredor → hall da suíte (closet à esquerda, banheiro à direita) → quarto. Telhado da casa: laje plana com platibanda (y=6). Área gourmet: telhado de madeira inclinado a y=3.

## Paleta (hex)
| Elemento | Cor |
|---|---|
| Fachada verde claro / verde médio | #C9DC8A / #9CC66A |
| Fachada detalhes brancos, portas internas | #F2F0EA |
| Parede interna | #F3EFE6 |
| Azulejo banheiro / faixa pastilha verde | #F5F5F3 / #3E6B1F |
| Piso térreo (cerâmica bege) | #D9C3A0 |
| Piso cozinha (porcelanato branco) | #ECECEA |
| Piso quartos (laminado madeira) | #7A4A2A |
| Granito claro (bancada banheiro) | #CFC6B5 |
| Granito preto (cozinha, gourmet) | #1E1E22 |
| Armários cozinha (madeira clara) | #D8D6D0 |
| Azulejo patchwork cozinha | #E5B82E #3F8FCB #D64545 #4BA35A |
| Degrau escada / guarda-corpo vidro | #8A4B2A / #9FE3D4 (transp.) |
| Teto madeira gourmet / telha | #A0642E / #C98B5A |
| Churrasqueira tijolo | #E2A877 |
| Azulejo hidráulico gourmet | #6F8FB5 #A0522D #F0EDE4 |
| Pendentes cobre | #C47A4A |
| Piscina / borda | #3BA7D9 / #E8C48F |
| Deck / calçada / rua | #CFC8B8 / #B5ADA0 / #5A5A5A |
| Grama | #6DAA3C |
| Pergola concreto | #BDB8AE |
| Painel madeira escura (suíte, rack) | #3B2A22 |
| Porta de correr sala (madeira) | #5C3420 |
| Cortinas | #F4ECD8 |
| Céu dia / noite | #8EC9F0 / #0E1630 |

## Móveis por cômodo
- **Cozinha (C):** bancada granito preto em L com cooktop e pia, painel patchwork na parede, torre de forno + geladeira, mesa/península de madeira clara, potes de ração dos gatos.
- **Lavabo (L):** bancada madeira com cuba de vidro, vaso.
- **Hall (H):** escada de madeira com guarda-corpo de vidro.
- **Sala (S):** rack + painel de madeira com TV, sofá, mesa de jantar para 5, pendente, ar-condicionado, porta de correr de madeira, caminha de cachorro, arranhador de gato.
- **Gourmet (G):** churrasqueira de tijolo, bancada granito preto em L com cooktop, ilha, mesa de vidro com 8 cadeiras brancas, 3 pendentes cobre, ventilador de parede.
- **Quintal:** piscina, 2 espreguiçadeiras, palmeira em vaso, grama.
- **Edícula (A):** máquina de lavar, tanque, potes de ração e água dos cachorros, caminha.
- **Garagem (P):** vaga sob pergola.
- **Quarto da Olivia (1):** cama, parede aquarela (rosa/amarelo/verde-água), ar-condicionado, escrivaninha com luminária, guarda-roupa, estante de livros, tapete, planta, quadro, pendente.
- **Quarto da filha do meio (2):** cama amarela, guarda-roupa, escrivaninha, tapete rosa, quadro, estrelinhas na parede, pendente.
- **Quarto do filho caçula (3):** cama azul, TV com videogame, tapete, prateleira, brinquedos, pendente.
- **Corredor (H, em cima):** passadeira, planta, quadros, 2 pendentes.
- **Suíte (M):** cama casal com cabeceira capitonê bege #A39480, criados-mudos com abajur, painel madeira escura com TV, cômoda com espelho, poltrona, tapete, planta, quadro, ar-condicionado. Porta do hall dá no quarto; closet e banheiro por dentro.
- **Closet (K):** arara com roupas coloridas e prateleiras.
- **Portas:** madeira marrom #6B3E22. Bancada da churrasqueira encostada no muro lateral (não bloqueia as portas da sala).
- **Em volta:** rua de 6 blocos com faixa, guias e postes; casas vizinhas do condomínio (geminada verde à direita, amarelas/creme nos lados e em frente); palmeiras, ciprestes, árvores, arbustos; morros voxel ao longe; nuvens.
- **Banheiros (B):** gabinete branco com bancada granito claro, vaso, box de vidro, faixa de pastilha verde.

## Família (só cores e formas)
| | Altura (blocos) | Cabelo | Pele | Roupa típica | Traços |
|---|---|---|---|---|---|
| **Pai – Bruno** | 1.85 | castanho muito escuro #2A1E18, curto, laterais raspadas, topo bagunçado | clara #E8B996 | jaqueta puffer preta #1C1C1E, camiseta branca, calça jeans #34435E | barba cheia curta #2A1E18, óculos armação preta grossa, brinco prata, tatuagens escuras nas mãos |
| **Mãe – Andreza** | 1.70 | ruivo-acobreado #B5562B (pintado), longo e liso até o peito, repartido | clara #F1C6A8 | top amarelo-claro #F3E9A6, calça rosa-claro #E9B8C0 | óculos aro fino dourado, tatuagens pequenas nos braços |
| **Filha mais velha – Olivia** (~14) | 1.55 | castanho #5A3A28, longo liso | clara #F1C6A8 | moletom verde-água #8FD3C7, short jeans | óculos aro fino (da mãe) |
| **Filha do meio** (sem nome) | 1.30 | castanho #4A3224, franja | clara #EDBE9F | vestido amarelo #F3D36B | sardas |
| **Filho caçula** (sem nome) | 1.05 | castanho escuro #3A2A20, bagunçado | clara #E8B996 | camiseta azul com emblema, bermuda | óculos pretos |

## Animais
- **Cachorro 1: Thor** – golden retriever, porte grande (0.9 alto × 1.3 comp.), dourado #D9A441, focinho/orelhas #B8812E.
- **Cachorro 2: Pipoca** – shih-tzu, porte pequeno (0.45 × 0.6), branco #F2EEE6 com orelhas e manchas caramelo #C68A4A.
- **Gato 1: Mingau** – branco #F5F3EE, olhos azuis, nariz rosa.
- **Gato 2: Frajola** – preto #1E1E1E com peito e patas brancos.

## Rotina diária (hora do jogo → cômodo → atividade)
**Bruno (pai):** 06:30 suíte acordar · 07:00 cozinha café · 08:00 trabalha de casa (notebook na mesa) · 12:30 sala almoço · 13:30 notebook · 16:00 quintal com cachorros · 17:00 sofá · 18:30 gourmet churrasqueira · 19:30 sala jantar · 20:30 sala TV · 22:30 suíte dormir.
**Andreza (mãe):** 06:30 suíte acordar · 07:00 cozinha café · 08:00 notebook na mesa da sala · 12:00 cozinha cozinhar · 12:30 sala almoço · 14:00 edícula lavar roupa · 15:00 notebook · 17:00 quintal piscina · 19:00 cozinha cozinhar · 19:30 sala jantar · 21:00 sala TV · 23:00 suíte dormir.
A família nunca sai de casa. Filhos menores sem placa de nome.
**Olivia:** 07:00 cozinha café · 07:30 aula online no quarto · 10:30 celular · 12:30 sala almoço · 14:00 quarto estudar · 15:30 quintal brincar com cachorros · 16:30 quarto celular · 17:00 quintal piscina · 19:30 sala jantar · 20:30 quarto celular · 23:00 dormir.
**Filha do meio:** 07:00 café · 07:30 aula online · 10:00 quintal · 12:30 almoço · 14:00 quarto lição · 15:30 quintal com cachorros · 17:00 sofá TV · 19:30 jantar · 21:00 dormir.
**Filho caçula:** 07:30 café · 08:00 brincar na sala · 10:00 quintal com cachorros · 12:30 almoço · 14:00 cochilo · 15:30 videogame no quarto · 17:00 piscina · 19:30 jantar · 20:30 dormir.
**Thor:** 06:00 edícula comer · 07:00 segue quem está na cozinha · 09:00 quintal deitar ao sol · 12:30 sala embaixo da mesa · 15:30 quintal brincar/correr · 18:00 garagem esperar o pai · 19:30 sala caminha · 22:00 caminha dormir.
**Pipoca:** 06:00 edícula comer · 08:00 sala caminha · 10:00 quintal brincar · 12:30 sala pedir comida · 14:00 quarto 3 dormir · 15:30 quintal correr · 18:00 segue quem chega · 21:00 quarto 2 dormir.
**Mingau:** 06:00 cozinha comer · 07:00 sala espreguiçar · 09:00 sofá dormir enrolado · 13:00 arranhador · 15:00 quarto 1 cama · 19:00 cozinha comer · 21:00 sofá ao lado de alguém · 23:00 suíte dormir.
**Frajola:** 06:00 cozinha comer · 08:00 escada patrulhar · 10:00 gourmet bancada · 13:00 quarto 2 dormir enrolado · 16:00 quintal caçar · 19:00 cozinha comer · 21:00 sofá ao lado de alguém · 23:00 sala dormir.
