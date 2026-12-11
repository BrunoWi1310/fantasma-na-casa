# Spec – Fantasma na Casa (voxel)

Fonte única de verdade. As imagens de referência não são mais consultadas.
Escala: 1 caractere = 1 bloco = ~1 m. Pé-direito: 3 blocos por andar. Sobrado geminado de condomínio (parede-meia em x=15).
Eixo x = colunas (0..15), eixo z = linhas (00 = rua, cresce para o fundo).

## Legenda do grid
```
#  parede          J  janela (parede c/ vidro)   D  porta
E  escada (sobe da linha 10 para a 07)            R  rua (asfalto)
=  calçada / deck  "  grama   ~  piscina   P  garagem (pergola por cima)
H  corredor/hall   C  cozinha  L  lavabo   S  sala estar/jantar
G  área gourmet (coberta, telhado de madeira)   A  edícula (lavanderia/depósito)
1  quarto filha mais velha   2  quarto filha do meio   3  quarto filho mais novo
M  suíte do casal   K  closet   B  banheiro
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
07   #CCCCCCC#HEE#LL#
08   #CCCCCCC#HEE#LL#
09   #CCCCCCCDHEE#LL#
10   #CCCCCCC#HEE##D#
11   #CCCCCCC#HHHHHH#
12   #####D###HH#####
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

## Andar superior (y = 3), linhas 06–18
```
     0123456789012345
06   #JJJJ####J###JJ#
07   #1111111#HEE#33#
08   #1111111DHEE#33#
09   #1111111#HEED33#
10   #########HEE#33#
11   #2222222DHHHH###
12   J2222222#HHHDBB#
13   #2222222#HHH#BB#
14   ##########D#####
15   #MMMMMMMM#KK#BB#
16   JMMMMMMMMDKKDBB#
17   #MMMMMMMM#KK#BB#
18   ##JJJJ##########
```
E no andar de cima = vão da escada (guarda-corpo de vidro). Telhado da casa: laje plana com platibanda (y=6). Área gourmet: telhado de madeira inclinado a y=3.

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
- **Quarto 1 (filha mais velha):** cama, parede aquarela (rosa/amarelo/verde-água), ar-condicionado, escrivaninha.
- **Quarto 2 (filha do meio):** cama, guarda-roupa de correr branco, tapete.
- **Quarto 3 (filho mais novo):** cama, escrivaninha suspensa, armário aéreo branco, adesivos de planetas, videogame + TV pequena.
- **Suíte (M):** cama casal com cabeceira capitonê bege #A39480, criados-mudos, painel madeira escura com TV, ar-condicionado.
- **Closet (K):** prateleiras e araras brancas.
- **Banheiros (B):** gabinete branco com bancada granito claro, vaso, box de vidro, faixa de pastilha verde.

## Família (só cores e formas)
| | Altura (blocos) | Cabelo | Pele | Roupa típica | Traços |
|---|---|---|---|---|---|
| **Pai – Rafael** | 1.85 | castanho muito escuro #2A1E18, curto, laterais raspadas, topo bagunçado | clara #E8B996 | jaqueta puffer preta #1C1C1E, camiseta branca, calça jeans #34435E | barba cheia curta #2A1E18, óculos armação preta grossa, brinco prata, tatuagens escuras nas mãos |
| **Mãe – Júlia** | 1.70 | ruivo-acobreado #B5562B, longo e liso até o peito, repartido | clara #F1C6A8 | top amarelo-claro #F3E9A6, calça rosa-claro #E9B8C0 | óculos aro fino dourado, tatuagens pequenas nos braços |
| **Filha mais velha – Helena** (~14) | 1.55 | ruivo-acobreado #B5562B, longo liso (da mãe) | clara #F1C6A8 | moletom verde-água #8FD3C7, short jeans | óculos aro fino (da mãe) |
| **Filha do meio – Laura** (~10) | 1.30 | castanho escuro #3A2A20, médio com franja | clara #EDBE9F | vestido amarelo #F3D36B | sardas (pontos #C98B5A) |
| **Filho mais novo – Davi** (~6) | 1.05 | castanho muito escuro #2A1E18, curto bagunçado (do pai) | clara #E8B996 | camiseta azul de foguete #3F6FCB, bermuda cinza | óculos armação preta (do pai) |

*Nomes provisórios — troque aqui se quiser.*

## Animais
- **Cachorro 1: Thor** – golden retriever, porte grande (0.9 alto × 1.3 comp.), dourado #D9A441, focinho/orelhas #B8812E.
- **Cachorro 2: Pipoca** – shih-tzu, porte pequeno (0.45 × 0.6), branco #F2EEE6 com orelhas e manchas caramelo #C68A4A.
- **Gato 1: Mingau** – branco #F5F3EE, olhos azuis, nariz rosa.
- **Gato 2: Frajola** – preto #1E1E1E com peito e patas brancos.

## Rotina diária (hora do jogo → cômodo → atividade)
**Rafael (pai):** 06:30 suíte acordar · 07:00 cozinha café · 08:00 sai pela garagem (trabalho) · 12:10 volta para o almoço · 12:30 sala almoço · 13:30 sai · 18:00 chega pela frente · 18:30 gourmet churrasqueira · 19:30 sala jantar · 20:30 sala TV · 22:30 suíte dormir.
**Júlia (mãe):** 06:30 suíte acordar · 07:00 cozinha café · 08:00 sala notebook (home office) · 12:00 cozinha cozinhar · 12:30 sala almoço · 14:00 edícula lavar roupa · 15:00 sala notebook · 17:00 quintal piscina · 19:00 cozinha cozinhar · 19:30 sala jantar · 21:00 sala TV · 23:00 suíte dormir.
**Helena:** 07:00 cozinha café · 07:30 sai (escola) · 12:20 chega · 12:30 sala almoço · 14:00 quarto 1 estudar · 16:00 quarto 1 celular · 17:00 quintal piscina · 19:30 sala jantar · 20:30 quarto 1 celular · 23:00 dormir.
**Laura:** 07:00 cozinha café · 07:30 sai (escola) · 12:20 chega · 12:30 sala almoço · 14:00 quarto 2 lição · 15:30 quintal brincar com cachorros · 17:00 sala TV · 19:30 sala jantar · 21:00 quarto 2 dormir.
**Davi:** 07:30 cozinha café · 08:00 sala brincar · 10:00 quintal brincar com cachorros · 12:30 sala almoço · 14:00 quarto 3 cochilo · 15:30 quarto 3 videogame · 17:00 quintal piscina · 19:30 sala jantar · 20:30 quarto 3 dormir.
**Thor:** 06:00 edícula comer · 07:00 segue quem está na cozinha · 09:00 quintal deitar ao sol · 12:30 sala embaixo da mesa · 15:30 quintal brincar/correr · 18:00 garagem esperar o pai · 19:30 sala caminha · 22:00 caminha dormir.
**Pipoca:** 06:00 edícula comer · 08:00 sala caminha · 10:00 quintal brincar · 12:30 sala pedir comida · 14:00 quarto 3 dormir · 15:30 quintal correr · 18:00 segue quem chega · 21:00 quarto 2 dormir.
**Mingau:** 06:00 cozinha comer · 07:00 sala espreguiçar · 09:00 sofá dormir enrolado · 13:00 arranhador · 15:00 quarto 1 cama · 19:00 cozinha comer · 21:00 sofá ao lado de alguém · 23:00 suíte dormir.
**Frajola:** 06:00 cozinha comer · 08:00 escada patrulhar · 10:00 gourmet bancada · 13:00 quarto 2 dormir enrolado · 16:00 quintal caçar · 19:00 cozinha comer · 21:00 sofá ao lado de alguém · 23:00 sala dormir.
