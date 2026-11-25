// Sobrevida — novidades por versão (regra 12). Atualizar em toda versão nova, nos três idiomas.
// Frases curtas, do ponto de vista de quem usa. Aparece uma vez, na primeira abertura depois da atualização.
globalThis.SV_NOVIDADES = {
  pt: {
    '0.13.4': [
      "Volta a funcionar com as atualizações do jogo de 23 e de 25/11: a Sobrevida não reconhecia algumas partes do jogo que mudaram por dentro, e o farm ficava parado com \"O jogo mudou\".",
      "Gacha: quando o gacha para por falha da tela, o motivo da parada sempre chega ao painel (antes podia não aparecer).",
      "A troca de parceiro funciona com as formas regionais (como o Braviary de Hisui): antes o farm não achava a ficha delas na coleção e parava de gastar moedas.",
    ],
    '0.13.3': [
      "A partida não trava mais no Cassino da Equipe Rocket: o farm sai na hora pelo botão \"Sair\" e nunca aposta.",
      "Escolha de item no formato novo do jogo (até 4 itens): fica com o melhor, troca o pior, e itens de moeda (Moneda Amuleto, Incienso Suerte, Amuleto Exp.) vêm primeiro. Antes ele recusava todo item que já conhecia.",
      "Com a janela estreita, \"Jogar\" abre a escolha de dificuldade: o farm escolhe o modo que você já usa e a partida começa.",
      "Esferas e poder (Mega, Dinamax, Z, Teracristal) pela tecla do próprio jogo. O poder é usado assim que fica pronto; na escolha, Teracristal no tipo do golpe principal.",
      "Opções novas: modo mais difícil liberado (desligada), abrir ovos prontos, usar o poder e começar com a Moneda Amuleto (só quando a partida rende o dobro do preço).",
      "Melhorias e cartas na conta nova do jogo: Fortuna primeiro, Segundo objeto, Veto até 5, cartas de moeda (Racha de suerte, Bolsa de monedas), e nunca a carta que só esquece golpe.",
      "Se o jogo pedir a verificação \"não sou um robô\", o farm desliga e avisa: quem resolve é você.",
      "Partida tocada pelo farm também não manda o relatório de cada minuto ao ranking; o desafio semanal fica fora do farm.",
    ],
    '0.13.2': [
      "Volta a funcionar com a atualização do jogo de 14 a 16/11: o farm e a colinha reconhecem de novo as partes do jogo que mudaram.",
      "A Loja Kecleon agora tem abas: o farm e o ⚡ Aplicar a colinha acham a Menta, as Cápsulas e as MT na aba certa.",
      "A partida não para mais nas telas novas do jogo: na evolução e na troca de forma o farm mantém o parceiro como está, no esquecer golpe não esquece nenhum e no poder (mega, Z, Teracristal) escolhe a primeira opção.",
      "Depois do fim da partida o farm volta ao menu de novo (o jogo trocou o botão da tela final) e a rotina e a próxima partida seguem sozinhas.",
      "Partida do farm continua fora do ranking, inclusive no desafio semanal: o bloqueio acompanha o novo endereço do selo do jogo.",
    ],
    '0.13.1': [
      "Com \"Continuar em segundo plano\" ligada, a rotina entre partidas também roda com a aba escondida: missões, gacha, troca de parceiro, loja, melhorias e começar a próxima partida. Antes, ela esperava você voltar para a aba.",
    ],
    '0.13.0': [
      "Nova opção (desligada por padrão): \"Continuar em segundo plano\". Com ela ligada, o farm continua com a aba escondida ou a janela minimizada. Usa cerca de 1 núcleo do processador enquanto escondida.",
    ],
    '0.12.6': [
      "O farm gasta todas as moedas antes de começar a partida: trabalha um parceiro depois do outro até não sobrar o que comprar (fica só a reserva). O painel mostra quanto gastou e em quantos parceiros.",
      "Se você tem o shiny do parceiro, o farm escolhe a versão shiny pelo botão do jogo (é só visual; dá para desligar nas opções).",
      "Volta a funcionar com o jogo de 06/11 (a Sobrevida não reconhecia uma parte do jogo e o farm ficava parado com \"O jogo mudou\").",
    ],
    '0.12.5': [
      "Gacha: o farm agora gasta todos os tickets numa rotina só (antes parava em 4.000 tiros e ia para a partida com ticket sobrando). O painel mostra \"Gacha parou: …\" e os tiros da rotina.",
    ],
    '0.12.4': [
      "Botão Auto na partida: no lugar da barrinha do farm, só um botão com um ponto (cinza = desligado, verde = ligado) e um \"⋯\" para abrir o menu. Clicar faz o mesmo que Alt+F. Quando o farm não pode jogar, o botão fica âmbar com um aviso curto. Quem prefere a barra de antes escolhe \"completa\" no menu.",
      "Gacha de shiny: com a coleção completa, o farm continua tirando gacha atrás dos shinies que faltam, no banner com mais shinies faltando. Para quando pega todos, depois de 3.000 tiros seguidos sem shiny novo ou quando os tickets acabam. O painel mostra \"Shiny: X de Y\". É uma opção do menu (ligada).",
      "O Firefox saiu da lista de navegadores: a Sobrevida fica só para Chrome, Edge, Brave e Opera GX.",
    ],
    '0.12.3': [
      "Volta a funcionar com o jogo de 05/11: o jogo passou a esconder os nomes por dentro, e a Sobrevida agora reconhece cada parte pelo que ela tem.",
      "Se o jogo mudar de novo e a Sobrevida não reconhecer alguma parte, o farm não liga e o painel diz qual parte faltou.",
    ],
    '0.12.2': [
      "O jogo passou a fechar o acesso interno e a trancar a tela com \"extensão não compatível\" quando acha a Sobrevida. Voltou a funcionar.",
      "A troca de parceiro agora é só pelo botão do jogo (sem o caminho de reserva que mexia no save).",
    ],
    '0.12.1': [
      "Na partida, o farm sobe os golpes da build (mesmo que estejam no nível 1) em vez do que já está mais alto, e não ocupa o espaço do 3º ataque com golpe fora da build. A faixa Colinha mostra o nível de cada golpe, e o parceiro de troca fica à parte (opcional: o jogo dá 4 espaços e o 5º golpe só cabe depois de fundir).",
      "\"Aplicar\" não fica mais carregando para sempre. Se a Sobrevida se atualizou com o jogo aberto, o botão pede para recarregar a página; e o jogo sempre responde (ou avisa em 25 s).",
      "Dois botões com papéis separados: na colinha, \"Aplicar a colinha\" (MT, Menta, Cápsula, golpe inicial e veto); na tela de Melhorias, \"Comprar as melhores melhorias\" (como o farm), guardando o dinheiro da Menta/Cápsula que a colinha ainda pede.",
      "Enquanto aplica, um quadro com barra de progresso cobre o jogo; no fim você está de volta na mesma tela. Os botões mostram \"✓\" quando já está tudo certo, ou o que falta.",
      "A colinha aparece também na tela de Melhorias.",
      "MT: golpe que o Pokémon só aprende por MT entra na conta da build, e a MT vem antes da Menta. A colinha diz se a MT está na loja hoje, na Mochila ou fora.",
      "Conta da build refeita com o dano real de cada golpe, medido no motor do jogo (92 golpes, sozinhos, nível 1 e máximo). Pokémon especial agora sai com build especial (Alakazam: Confusion + Psychic) e o Substitute deixou de aparecer em quase toda build.",
    ],
    '0.12.0': [
      "Loja Kecleon antes de tudo: entre as partidas, a natureza e a habilidade da colinha são conferidas primeiro, e a Menta ou a Cápsula entram antes de qualquer melhoria. A conta é refeita a cada volta (evolução e golpes novos mudam a build).",
      "Natureza e habilidade agora são escolhidas juntas: a Menta não vai mais para uma natureza que deixa de ser a melhor depois da Cápsula.",
      "Colinha da coleção com dois botões: \"↻ Recalcular\" e \"⚡ Aplicar tudo\" (compra Menta, Cápsula e MT que valem e gasta o resto nas melhorias, pelos botões do jogo). Funciona com o farm desligado.",
      "Na tela de Melhorias do jogo, o botão \"⚡ Otimizar com a Sobrevida\" faz o mesmo para o Pokémon escolhido.",
    ],
    '0.11.2': [
      "Novo botão Apoiar ♥ no rodapé, opcional: Pix (Brasil) ou GitHub Sponsors (outros países). Não muda nada na Sobrevida.",
    ],
    '0.11.1': [
      "Farm: quando as melhorias compradas entre as partidas deixam o parceiro em 100%, ele troca na hora para o próximo (e já compra as melhorias dele). Antes ainda jogava uma partida inteira com o Pokémon completo.",
      "A troca de parceiro agora é feita pelo botão \"Escolher parceiro\" da coleção do jogo.",
    ],
    '0.11.0': [
      "Farm em grupo joga junto com os amigos: se um companheiro cai, o farm vai até ele e fica do lado até ele levantar (o jogo exige ficar colado por 3 s).",
      "Fica perto do grupo sem grudar: longe demais de todos, volta; colado em alguém, prefere as gemas do outro lado. Gema, baú, altar e ladrão mais perto de um companheiro ficam para ele (a experiência é do time).",
    ],
    '0.10.0': [
      "Visual novo da partida também no cooperativo: seu nick aparece em cima do card e, embaixo, um card para cada amigo com o Pokémon, o nick na cor do jogo, a vida e a distância. Caído, o card pisca e mostra quanto falta para ele levantar.",
    ],
    '0.9.0': [
      "Gacha automático com opção nova: priorizar a região onde você tem menos Pokémon. O farm tira no banner com mais chance de Pokémon novo por tiro (conta a raridade: lendário é raro). Desmarcada, continua como antes: fecha primeiro a região mais perto de completar, que dá o Amuleto Íris.",
    ],
    '0.8.0': [
      "Colinha também na partida: ao subir de nível, a carta que a build da Sobrevida pegaria ganha o selo \"Colinha\" (ou o botão de trocar cartas, quando nenhuma serve). O mesmo vale para o item e o vínculo.",
      "Na pausa aparece a colinha completa do Pokémon da partida, e no HUD novo uma faixa mostra os golpes da build (acesos os que você já tem).",
      "Farm: o jogo passou a mostrar no menu o aviso de vídeo novo do canal, e ele ficava aberto por cima da partida. Agora o farm fecha o aviso (\"Agora não\") antes de começar.",
    ],
    '0.7.1': [
      "Visual novo da partida: o golpe pronto esperando um inimigo no alcance não pisca mais na barra de golpes (ficava completando e voltando).",
    ],
    '0.7.0': [
      "Colinha na coleção: abra qualquer Pokémon seu na coleção do jogo e, embaixo de natureza e habilidade, aparece a melhor natureza, a melhor habilidade (e se é a oculta), a build (2 ataques, buffs e o de troca), com que golpe começar, o que vetar e as MT que valem a pena.",
      "Quando a sua natureza ou habilidade não é a melhor, a colinha diz quanto de força você ganha trocando.",
      "A conta é feita contra todos os inimigos e chefes que podem aparecer, então não muda de uma partida para outra. Dá para desligar no menu da Sobrevida.",
    ],
    '0.6.0': [
      "Visual novo da partida, no estilo do jogo: card do seu Pokémon com o sprite animado, nível, vida (verde, amarela e vermelha, com o rastro do dano) e experiência embaixo.",
      "Buffs com timer: cada um mostra os acúmulos, os segundos que faltam e uma barrinha, e pisca nos 2 últimos segundos.",
      "Relógio com derrotados e moedas, painel do chefe com o retrato e a porcentagem, e barra de golpes com a recarga em forma de relógio e os segundos do golpe ativo.",
      "Dá para voltar ao visual do jogo no menu da Sobrevida (\"Visual novo da partida\"). Funciona também com o farm desligado.",
    ],
    '0.5.0': [
      "Loja Kecleon automática: entre as partidas, o farm calcula quanto cada natureza, cada habilidade e cada MT do dia deixam o parceiro mais forte. Quando vale a pena, compra a Menta, a Cápsula ou a MT e usa na ficha do Pokémon, pelos botões do jogo.",
      "Só compra quando o ganho passa do mínimo e rende mais por moeda que a próxima melhoria de Força. Usa também o que já estiver na Mochila. Dá para desligar nas Opções do farm.",
      "Os cálculos agora usam a natureza e a habilidade de verdade de cada Pokémon. O painel mostra as duas embaixo da build.",
    ],
    '0.4.1': [
      "Tutorial, novidades e aviso de versão nova agora só aparecem fora da partida (no menu). Se uma partida começa com um deles aberto, ele some e volta no menu.",
      "Versão urgente: a partida em andamento termina normalmente; o farm pausa só no menu.",
    ],
    '0.4.0': [
      "Base de cálculo: a Sobrevida lê do próprio jogo os dados de todos os Pokémon, golpes e inimigos e calcula, para cada Pokémon, o valor de cada golpe (dano por segundo, lado físico/especial, monotipo, clima e eficácia contra os inimigos que vão aparecer na partida).",
      "Com isso o farm monta a build de cada Pokémon (2 ataques principais, buffs e o parceiro de troca) e escolhe cartas, melhorias e fusões por ela. A build aparece no painel do farm.",
      "Melhorias: além de comprar, o farm agora configura o Golpe inicial, o Segundo golpe inicial e o Veto pela base de cálculo (veta primeiro os buffs fora da build e os golpes mais fracos).",
      "Aprende jogando: mede o dano real de cada golpe nas suas partidas e corrige os cálculos nas próximas.",
      "O parceiro mais forte agora é escolhido pela força calculada da build, e o farm sai do caminho das investidas dos inimigos que miram antes de correr.",
    ],
    '0.3.0': [
      "Troca de ataque sozinho: logo depois que um golpe sai, o farm troca para o outro espaço, que o jogo deixa quase pronto. Os buffs (Danza Espada, Fortaleza…) agora são usados e ficam carregados. No laboratório, de 3 a 7 vezes mais dano por segundo.",
      "Desvio de tiros pela trajetória inteira: no laboratório, o dano tomado de tiros caiu de 66 para menos de 20 por minuto.",
      "Prefere o ataque super eficaz contra o inimigo da vez.",
      "Build: pega um 3º ataque para servir de parceiro de troca e volta a entrar nas fendas depois de juntar os ataques (tickets, ×10, moedas).",
    ],
    '0.2.6': [
      "Farm com dois modos separados no menu do coração: Sozinho (partidas sozinho em loop, com missões, gacha, parceiro e melhorias) e Em grupo (partidas com amigos: joga só o seu Pokémon e nunca mexe no menu).",
      "Em grupo: se você criou a sala, ligue quando quiser; como convidado, ligue na sala antes de a partida começar. O painel diz se o modo escolhido não serve para a partida em que você está.",
    ],
    '0.2.5': [
      "Na partida, a barrinha da Sobrevida aparece sempre no canto superior direito, mesmo com o farm desligado: clique nela para abrir o menu, ou em \"Ligar\" para o farm assumir na hora.",
      "Cooperativo: se você criou a sala, pode ligar o farm no meio da partida em grupo. Como convidado, ligue antes de a partida começar.",
    ],
    '0.2.4': [
      "Modo cooperativo: o farm agora joga em grupo com os amigos, sendo você o anfitrião ou convidado. Ligue o farm antes de a partida em grupo começar.",
      "Em grupo, entre as partidas o farm não mexe no menu (nada de gacha, troca de parceiro ou partida sozinho) e não volta da tela final sozinho.",
      "A partida em grupo com o farm não entra no ranking, nem para os amigos.",
    ],
    '0.2.3': [
      "Na partida, a barrinha do farm agora fica no canto superior direito, onde não cobre nada do jogo.",
    ],
    '0.2.2': [
      "O farm agora luta com o chefe da fenda e com os chefes do mapa: chega na distância do ataque que você está usando (encosta se for de perto) em vez de só fugir. Com pouca vida, volta a desviar.",
      "Na luta com chefe, o farm prefere o ataque que alcança de longe, quando ele é tão bom quanto o outro.",
      "Parceiro: o farm termina as melhorias do Pokémon atual até 100% e só depois troca para o mais forte que você tem. Se você escolher outro no jogo, ele respeita.",
      "Pokémon grandes (como o Yveltal) aparecem inteiros no painel.",
    ],
    '0.2.1': [
      'Se a Sobrevida for atualizada com o jogo aberto, o painel avisa e mostra o botão "Recarregar agora" (antes o farm ficava parado esperando).',
      'Só uma aba joga por vez: com duas abas do PokéSurvivor abertas, a outra mostra que o farm está na primeira.',
    ],
    '0.2.0': [
      'Farm automático: no menu do coração, "Ligar farm" (ou Alt+F). Ele joga sozinho em loop: desvia, pega experiência, escolhe cartas, entra em fenda e abre baús.',
      'Entre as partidas: recolhe as missões, tira o gacha (Noite Espectral no Halloween), troca para o melhor parceiro que ainda não está 100% e compra as melhorias dele.',
      'No Halloween compra as skins de bruxa com os doces. Mostra moedas por hora e o que fez.',
      'As partidas do farm nunca vão para o ranking.',
    ],
    '0.1.0': [
      'Escolha seu parceiro antes do teste: menu com os 29 Pokémon iniciais, com sprites, tipos, ataque inicial e atributos do próprio jogo.',
      'A Sobrevida responde as 8 perguntas por você e o Pokémon vem certo, até nos pares que o jogo sorteia.',
      'O ⭐ marca o melhor parceiro pelo ranking do jogo.',
    ],
  },
  en: {
    '0.13.4': [
      "Works again with the game updates of Nov 23 and Nov 25: Sobrevida did not recognize some game parts that changed inside, and the farm stood still with \"The game changed\".",
      "Gacha: when the gacha stops because the screen failed, the reason always reaches the panel (it could go missing before).",
      "Partner switching works with regional forms (like Hisuian Braviary): the farm could not find their page in the collection and stopped spending coins.",
    ],
    '0.13.3': [
      "The run no longer stalls in the Team Rocket Casino: the farm leaves right away with the \"Exit\" button and never bets.",
      "Item choice in the game's new layout (up to 4 items): keeps the best, swaps the worst, and coin items (Amulet Coin, Luck Incense, Exp. Charm) come first. It used to turn down every item it already knew.",
      "In a narrow window \"Play\" opens the difficulty choice: the farm picks the mode you already use and the run starts.",
      "Orbs and power (Mega, Dynamax, Z, Terastal) through the game's own key. The power is used as soon as it is ready; when choosing, Terastal in the type of the main move.",
      "New options: hardest unlocked mode (off), hatch ready eggs, use the power, and start with the Amulet Coin (only when a run earns twice its price).",
      "Upgrades and cards follow the game's new numbers: Fortune first, Second item, Bans up to 5, coin cards (Lucky streak, Coin pouch), and never the card that only forgets a move.",
      "If the game asks for the \"I am not a robot\" check, the farm turns off and tells you: you solve it yourself.",
      "A run touched by the farm also skips the every-minute leaderboard report; the weekly challenge stays out of the farm.",
    ],
    '0.13.2': [
      "Works again after the game update of Nov 14–16: the farm and the cheat sheet recognize the parts of the game that changed.",
      "The Kecleon Shop now has tabs: the farm and ⚡ Apply the cheat sheet find the Mint, Capsules and TMs in the right tab.",
      "Runs no longer stop at the game's new screens: on evolution and form change the farm keeps the partner as it is, on forget a move it forgets none, and on power (Mega, Z, Terastal) it picks the first option.",
      "After a run ends the farm goes back to the menu again (the game changed the button on the end screen), so the routine and the next run carry on by themselves.",
      "Farm runs still stay off the leaderboard, including the weekly challenge: the block follows the game's new seal address.",
    ],
    '0.13.1': [
      "With \"Keep going in the background\" on, the routine between runs also runs with the tab hidden: missions, gacha, switching partner, shop, upgrades and starting the next run. Before, it waited for you to come back to the tab.",
    ],
    '0.13.0': [
      "New option (off by default): \"Keep going in the background\". With it on, the farm keeps going with the tab hidden or the window minimized. It uses about one CPU core while hidden.",
    ],
    '0.12.6': [
      "The farm spends all your coins before starting a run: it works on one partner after another until there's nothing left to buy (only the reserve stays). The panel shows how much it spent and on how many partners.",
      "If you have your partner's shiny, the farm picks the shiny version through the game's button (it's only visual; you can turn it off in the options).",
      "Works again with the 11/06 game update (Sobrevida didn't recognize one part of the game and the farm stood still with \"The game changed\").",
    ],
    '0.12.5': [
      "Gacha: the farm now spends every ticket in a single round (before, it stopped at 4,000 pulls and went to a run with tickets left). The panel shows \"Gacha stopped: …\" and the pulls of the round.",
    ],
    '0.12.4': [
      "Auto button during a run: instead of the farm bar, just one button with a dot (grey = off, green = on) and a \"⋯\" that opens the menu. Clicking does the same as Alt+F. When the farm can't play, the button turns amber with a short note. If you prefer the old bar, pick \"full\" in the menu.",
      "Shiny gacha: once the collection is complete, the farm keeps pulling for the shinies you're missing, on the banner with the most missing. It stops when it has them all, after 3,000 pulls in a row without a new shiny, or when tickets run out. The panel shows \"Shiny: X of Y\". It's a menu option (on).",
      "Firefox is gone from the supported browsers: Sobrevida is now for Chrome, Edge, Brave and Opera GX only.",
    ],
    '0.12.3': [
      "Works again with the 11/05 game update: the game started hiding its internal names, and Sobrevida now recognizes each part by what it contains.",
      "If the game changes again and Sobrevida can't recognize a part, the farm stays off and the panel says which part is missing.",
    ],
    '0.12.2': [
      "The game started closing its internal access and locking the screen with \"extension not compatible\" when it finds Sobrevida. It works again.",
      "Switching partner now only goes through the game's button (no more fallback that wrote to the save).",
    ],
    '0.12.1': [
      "In a run, the farm levels up the build's moves (even at level 1) instead of whatever is already higher, and no longer fills the 3rd attack slot with a move outside the build. The Cheat sheet strip shows each move's level, and the switch move sits apart (optional: the game gives 4 slots and a 5th move only fits after fusing).",
      "\"Apply\" no longer spins forever. If Sobrevida updated with the game open, the button asks you to reload the page; and the game always answers (or you get a notice within 25 s).",
      "Two buttons with separate jobs: on the cheat sheet, \"Apply the cheat sheet\" (TM, Mint, Capsule, starting move and ban); on the Upgrades screen, \"Buy the best upgrades\" (like the farm), keeping the coins for the Mint/Capsule the cheat sheet still asks for.",
      "While it applies, a box with a progress bar covers the game; at the end you are back on the same screen. The buttons show \"✓\" when everything is set, or what is missing.",
      "The cheat sheet also shows on the Upgrades screen.",
      "TMs: moves a Pokémon only learns by TM now count in the build math, and the TM comes before the Mint. The cheat sheet says whether the TM is in today's shop, in your Bag or not available.",
      "Build math redone with each move's real damage, measured in the game engine (92 moves, alone, level 1 and max). Special Pokémon now get special builds (Alakazam: Confusion + Psychic) and Substitute no longer shows up in almost every build.",
    ],
    '0.12.0': [
      "Kecleon Shop comes first: between runs, the cheat sheet's nature and ability are checked first, and the Mint or Capsule go in before any upgrade. The math is redone every round (evolutions and new moves change the build).",
      "Nature and ability are now chosen together: the Mint no longer goes to a nature that stops being the best after the Capsule.",
      "Collection cheat sheet with two buttons: \"↻ Recalculate\" and \"⚡ Apply all\" (buys the Mint, Capsule and TMs worth it and spends the rest on upgrades, through the game's buttons). Works with the farm off.",
      "On the game's Upgrades screen, the \"⚡ Optimize with Sobrevida\" button does the same for the chosen Pokémon.",
    ],
    '0.11.2': [
      "New optional Support ♥ button in the footer: Pix (Brazil) or GitHub Sponsors (other countries). It doesn't change anything in Sobrevida.",
    ],
    '0.11.1': [
      "Farm: when the upgrades bought between runs take the partner to 100%, it switches to the next one right away (and buys its upgrades too). Before, it still played a whole run with the finished Pokémon.",
      "The partner switch now goes through the game's own \"Choose partner\" button in the collection.",
    ],
    '0.11.0': [
      "The group farm plays with your friends: when a teammate goes down, the farm goes to them and stays close until they're back up (the game needs you right next to them for 3 s).",
      "It stays near the group without sticking to it: too far from everyone, it comes back; right on top of someone, it goes for the gems on the other side. Gems, chests, altars and thieves closer to a teammate are left to them (XP is shared).",
    ],
    '0.10.0': [
      "New in-run look in co-op too: your nickname sits on top of the card and, below it, each friend gets a card with their Pokémon, nickname in their game color, HP and distance. When someone is down, the card blinks and shows how close they are to getting back up.",
    ],
    '0.9.0': [
      "Auto gacha has a new option: prioritize the region where you have the fewest Pokémon. The farm pulls on the banner with the best chance of a new Pokémon per pull (rarity counts: legendaries are rare). Unchecked, it works as before: it first finishes the region closest to complete, which gives the Iris Charm.",
    ],
    '0.8.0': [
      "Cheat sheet in the run too: on level-up, the card Sobrevida's build would take gets a \"Cheat sheet\" badge (or the reroll button, when none fits). Same for items and bonds.",
      "The pause screen shows the full cheat sheet for the Pokémon you're playing, and the new HUD has a strip with the build's moves (lit up once you have them).",
      "Farm: the game now shows a new channel video notice in the menu, and it stayed open on top of the run. The farm now closes it (\"Not now\") before starting.",
    ],
    '0.7.1': [
      "New in-run look: a ready move waiting for an enemy in range no longer flickers in the moves bar (it kept filling up and going back).",
    ],
    '0.7.0': [
      "Cheat sheet in the collection: open any of your Pokémon in the game's collection and, under nature and ability, you'll see the best nature, the best ability (and whether it's the hidden one), the build (2 attacks, buffs and the switch move), which move to start with, what to ban and the TMs worth buying.",
      "When your nature or ability isn't the best, it tells you how much strength you'd gain by changing it.",
      "It's worked out against every enemy and boss that can show up, so it doesn't change from run to run. You can turn it off in the Sobrevida menu.",
    ],
    '0.6.0': [
      "New in-run look, in the game's style: your Pokémon's card with its animated sprite, level, HP (green, yellow and red, with a damage trail) and EXP underneath.",
      "Buffs with timers: each one shows its stacks, seconds left and a small bar, and blinks in the last 2 seconds.",
      "Clock with defeated count and coins, a boss panel with portrait and percentage, and a moves bar with a clock-style cooldown and the active move's seconds.",
      "You can switch back to the game's look in the Sobrevida menu (\"New in-run look\"). It works with the farm off too.",
    ],
    '0.5.0': [
      "Automatic Kecleon Shop: between runs, the farm works out how much stronger each nature, each ability and each of today's TMs would make your partner. When it's worth it, it buys the Mint, Capsule or TM and uses it on the Pokémon's page, through the game's own buttons.",
      "It only buys when the gain clears the minimum and pays off better per coin than the next Strength upgrade. It also uses what's already in the Bag. You can turn it off in the farm Options.",
      "The math now uses each Pokémon's real nature and ability. The panel shows both under the build.",
    ],
    '0.4.1': [
      "The tutorial, What's new and new-version notices now only show outside a run (in the menu). If a run starts with one open, it hides and comes back in the menu.",
      "Urgent version: the current run finishes normally; the farm only pauses in the menu.",
    ],
    '0.4.0': [
      "Calculation base: Sobrevida reads the data of every Pokémon, move and enemy from the game itself and works out, for each Pokémon, the value of each move (damage per second, physical/special side, mono-type, weather and effectiveness against the enemies coming up in the run).",
      "The farm builds each Pokémon's loadout from it (2 main attacks, buffs and the switching partner) and picks cards, upgrades and fusions accordingly. The build shows in the farm panel.",
      "Upgrades: besides buying them, the farm now sets the Starting move, the Second starting move and the Bans from the calculation base (it bans buffs outside the build and the weakest moves first).",
      "Learns as it plays: it measures the real damage of each move in your runs and corrects the calculations in the next ones.",
      "The strongest partner is now chosen by the build's calculated strength, and the farm gets out of the way of enemies that aim before charging.",
    ],
    '0.3.0': [
      "Attack switching by itself: right after a move fires, the farm switches to the other slot, which the game leaves almost ready. Buffs (Swords Dance, Harden…) are now used and kept stacked. In the lab, 3 to 7 times more damage per second.",
      "Dodges shots along their whole path: in the lab, damage taken from shots dropped from 66 to under 20 per minute.",
      "Prefers the super-effective move against the current target.",
      "Build: takes a 3rd attack as a switching partner and goes back into rifts after merging its attacks (tickets, ×10, coins).",
    ],
    '0.2.6': [
      "The farm has two separate modes in the heart menu: Solo (solo runs in a loop, with missions, gacha, partner and upgrades) and Group (runs with friends: it only plays your Pokémon and never touches the menu).",
      "Group: if you created the room, turn it on any time; as a guest, turn it on in the room before the run starts. The panel tells you when the chosen mode doesn't fit the run you're in.",
    ],
    '0.2.5': [
      "During a run, the Sobrevida bar always shows in the top-right corner, even with the farm off: click it to open the menu, or \"Start\" to let the farm take over right away.",
      "Co-op: if you created the room, you can turn the farm on in the middle of a group run. As a guest, turn it on before the run starts.",
    ],
    '0.2.4': [
      "Co-op: the farm now plays in a group with your friends, whether you're the host or a guest. Turn the farm on before the group run starts.",
      "In a group, the farm doesn't touch the menu between runs (no gacha, partner switch or solo run) and doesn't leave the results screen by itself.",
      "A group run with the farm doesn't go to the leaderboard, not even for your friends.",
    ],
    '0.2.3': [
      "During a run, the farm bar now sits in the top-right corner, where it doesn't cover anything in the game.",
    ],
    '0.2.2': [
      "The farm now fights the rift boss and map bosses: it moves to the range of the attack you're using (up close for short attacks) instead of only running. Low on HP, it goes back to dodging.",
      "In boss fights the farm prefers the long-range attack when it's as good as the other one.",
      "Partner: the farm finishes the current Pokémon's upgrades to 100% and only then switches to the strongest one you own. If you pick another one in the game, it keeps it.",
      "Big Pokémon (like Yveltal) show up whole in the panel.",
    ],
    '0.2.1': [
      'If Sobrevida is updated with the game open, the panel tells you and shows a "Reload now" button (before, the farm just sat waiting).',
      'Only one tab plays at a time: with two PokéSurvivor tabs open, the other one shows the farm is running in the first.',
    ],
    '0.2.0': [
      'Auto farm: in the heart menu, "Start farm" (or Alt+F). It plays by itself in a loop: dodges, picks up XP, chooses cards, enters rifts and opens chests.',
      'Between runs: claims missions, pulls gacha (Spectral Night during Halloween), switches to the best partner not at 100% yet and buys its upgrades.',
      'During Halloween it buys the witch skins with candy. Shows coins per hour and what it did.',
      'Farm runs never go to the leaderboard.',
    ],
    '0.1.0': [
      'Choose your partner before the quiz: a menu with the 29 starters, with the game\'s own sprites, types, starting move and stats.',
      'Sobrevida answers the 8 questions for you and you get exactly that Pokémon, even for the pairs the game picks at random.',
      '⭐ marks the best partner according to the game\'s leaderboard.',
    ],
  },
  es: {
    '0.13.4': [
      "Vuelve a funcionar con las actualizaciones del juego del 23 y del 25/11: Sobrevida no reconocía algunas partes del juego que cambiaron por dentro, y el farm se quedaba parado con \"El juego cambió\".",
      "Gacha: cuando el gacha se detiene por un fallo de la pantalla, el motivo siempre llega al panel (antes podía no aparecer).",
      "El cambio de compañero funciona con las formas regionales (como Braviary de Hisui): antes el farm no encontraba su ficha en la colección y dejaba de gastar monedas.",
    ],
    '0.13.3': [
      "La partida ya no se queda en el Casino del Team Rocket: el farm sale enseguida con el botón \"Salir\" y nunca apuesta.",
      "Elección de objeto en el formato nuevo del juego (hasta 4 objetos): se queda con el mejor, cambia el peor y los objetos de monedas (Moneda Amuleto, Incienso Suerte, Amuleto Exp.) van primero. Antes rechazaba todo objeto que ya conocía.",
      "Con la ventana estrecha, \"Jugar\" abre la elección de dificultad: el farm elige el modo que ya usas y la partida empieza.",
      "Esferas y poder (Mega, Dinamax, Z, Teracristal) con la tecla del propio juego. El poder se usa en cuanto está listo; al elegir, Teracristal del tipo del ataque principal.",
      "Opciones nuevas: modo más difícil desbloqueado (desactivada), abrir huevos listos, usar el poder y empezar con la Moneda Amuleto (solo cuando la partida rinde el doble del precio).",
      "Mejoras y cartas con las cuentas nuevas del juego: Fortuna primero, Segundo objeto, Veto hasta 5, cartas de monedas (Racha de suerte, Bolsa de monedas) y nunca la carta que solo quita movimientos.",
      "Si el juego pide la verificación \"no soy un robot\", el farm se desactiva y avisa: la resuelves tú.",
      "La partida tocada por el farm tampoco manda el informe de cada minuto al ranking; el desafío semanal queda fuera del farm.",
    ],
    '0.13.2': [
      "Vuelve a funcionar con la actualización del juego del 14 al 16/11: el farm y la chuleta reconocen de nuevo las partes del juego que cambiaron.",
      "La Tienda Kecleon ahora tiene pestañas: el farm y ⚡ Aplicar la chuleta encuentran la Menta, las Cápsulas y las MT en la pestaña correcta.",
      "La partida ya no se detiene en las pantallas nuevas del juego: en la evolución y el cambio de forma el farm deja al compañero como está, en olvidar movimiento no olvida ninguno y en el poder (mega, Z, Teracristal) elige la primera opción.",
      "Al terminar la partida el farm vuelve otra vez al menú (el juego cambió el botón de la pantalla final) y la rutina y la siguiente partida siguen solas.",
      "Las partidas del farm siguen fuera del ranking, también en el desafío semanal: el bloqueo sigue la nueva dirección del sello del juego.",
    ],
    '0.13.1': [
      "Con \"Seguir en segundo plano\" encendida, la rutina entre partidas también funciona con la pestaña oculta: misiones, gacha, cambio de compañero, tienda, mejoras y empezar la siguiente partida. Antes esperaba a que volvieras a la pestaña.",
    ],
    '0.13.0': [
      "Nueva opción (apagada por defecto): \"Seguir en segundo plano\". Con ella encendida, el farm sigue con la pestaña oculta o la ventana minimizada. Usa cerca de un núcleo del procesador mientras está oculta.",
    ],
    '0.12.6': [
      "El farm gasta todas las monedas antes de empezar la partida: trabaja un compañero tras otro hasta que no quede nada que comprar (solo queda la reserva). El panel muestra cuánto gastó y en cuántos compañeros.",
      "Si tienes el shiny de tu compañero, el farm elige la versión shiny con el botón del juego (es solo visual; se puede apagar en las opciones).",
      "Vuelve a funcionar con el juego del 06/11 (Sobrevida no reconocía una parte del juego y el farm se quedaba parado con \"El juego cambió\").",
    ],
    '0.12.5': [
      "Gacha: el farm ahora gasta todos los tickets en una sola ronda (antes paraba en 4.000 tiradas y pasaba a la partida con tickets sobrando). El panel muestra \"Gacha paró: …\" y las tiradas de la ronda.",
    ],
    '0.12.4': [
      "Botón Auto en la partida: en lugar de la barrita del farm, solo un botón con un punto (gris = apagado, verde = activado) y un \"⋯\" que abre el menú. Hacer clic equivale a Alt+F. Cuando el farm no puede jugar, el botón se pone ámbar con un aviso corto. Si prefieres la barra de antes, elige \"completa\" en el menú.",
      "Gacha de shiny: con la colección completa, el farm sigue tirando gacha por los shinies que faltan, en el banner con más shinies pendientes. Para al conseguirlos todos, tras 3.000 tiradas seguidas sin shiny nuevo o cuando se acaban los tickets. El panel muestra \"Shiny: X de Y\". Es una opción del menú (activada).",
      "Firefox sale de los navegadores compatibles: Sobrevida queda solo para Chrome, Edge, Brave y Opera GX.",
    ],
    '0.12.3': [
      "Vuelve a funcionar con el juego del 05/11: el juego empezó a esconder sus nombres internos y Sobrevida ahora reconoce cada parte por lo que contiene.",
      "Si el juego vuelve a cambiar y Sobrevida no reconoce alguna parte, el farm no se enciende y el panel dice qué parte falta.",
    ],
    '0.12.2': [
      "El juego empezó a cerrar su acceso interno y a bloquear la pantalla con \"extensión no compatible\" cuando encuentra Sobrevida. Vuelve a funcionar.",
      "El cambio de compañero ahora es solo con el botón del juego (sin el camino de reserva que tocaba la partida guardada).",
    ],
    '0.12.1': [
      "En la partida, el farm sube los movimientos de la build (aunque estén en nivel 1) en vez del que ya está más alto, y no ocupa el espacio del 3.er ataque con un movimiento fuera de la build. La franja Chuleta muestra el nivel de cada movimiento, y el compañero de cambio queda aparte (opcional: el juego da 4 espacios y el 5.º solo cabe después de fusionar).",
      "\"Aplicar\" ya no se queda cargando para siempre. Si Sobrevida se actualizó con el juego abierto, el botón pide recargar la página; y el juego siempre responde (o avisa en 25 s).",
      "Dos botones con papeles separados: en la chuleta, \"Aplicar la chuleta\" (MT, Menta, Cápsula, movimiento inicial y veto); en la pantalla de Mejoras, \"Comprar las mejores mejoras\" (como el farm), guardando las monedas de la Menta/Cápsula que la chuleta aún pide.",
      "Mientras aplica, un cuadro con barra de progreso cubre el juego; al final vuelves a la misma pantalla. Los botones muestran \"✓\" cuando ya está todo listo, o lo que falta.",
      "La chuleta también aparece en la pantalla de Mejoras.",
      "MT: los movimientos que el Pokémon solo aprende por MT entran en la cuenta de la build, y la MT va antes de la Menta. La chuleta dice si la MT está en la tienda hoy, en la Mochila o no está.",
      "Cuenta de la build rehecha con el daño real de cada movimiento, medido en el motor del juego (92 movimientos, solos, nivel 1 y máximo). Los Pokémon especiales ahora salen con build especial (Alakazam: Confusion + Psychic) y Substitute dejó de aparecer en casi todas las builds.",
    ],
    '0.12.0': [
      "La Tienda Kecleon va primero: entre partidas, la naturaleza y la habilidad de la chuleta se revisan primero, y la Menta o la Cápsula entran antes de cualquier mejora. La cuenta se rehace en cada vuelta (las evoluciones y los movimientos nuevos cambian la build).",
      "Naturaleza y habilidad ahora se eligen juntas: la Menta ya no va a una naturaleza que deja de ser la mejor después de la Cápsula.",
      "Chuleta de la colección con dos botones: \"↻ Recalcular\" y \"⚡ Aplicar todo\" (compra la Menta, la Cápsula y las MT que valen y gasta el resto en mejoras, con los botones del juego). Funciona con el farm apagado.",
      "En la pantalla de Mejoras del juego, el botón \"⚡ Optimizar con Sobrevida\" hace lo mismo para el Pokémon elegido.",
    ],
    '0.11.2': [
      "Nuevo botón Apoyar ♥ en el pie, opcional: Pix (Brasil) o GitHub Sponsors (otros países). No cambia nada en Sobrevida.",
    ],
    '0.11.1': [
      "Farm: cuando las mejoras compradas entre partidas dejan al compañero al 100 %, cambia al siguiente en el momento (y compra sus mejoras). Antes jugaba todavía una partida entera con el Pokémon completo.",
      "El cambio de compañero ahora se hace con el botón \"Elegir compañero\" de la colección del juego.",
    ],
    '0.11.0': [
      "El farm en grupo juega con tus amigos: si un compañero cae, el farm va hasta él y se queda al lado hasta que se levanta (el juego pide estar pegado 3 s).",
      "Se queda cerca del grupo sin pegarse: muy lejos de todos, vuelve; pegado a alguien, prefiere las gemas del otro lado. Gemas, cofres, altares y ladrones más cerca de un compañero se quedan para él (la experiencia es del equipo).",
    ],
    '0.10.0': [
      "Visual nuevo de la partida también en cooperativo: tu nick aparece encima de la tarjeta y, debajo, una tarjeta para cada amigo con su Pokémon, el nick en su color del juego, la vida y la distancia. Si cae, la tarjeta parpadea y muestra cuánto le falta para levantarse.",
    ],
    '0.9.0': [
      "Gacha automático con opción nueva: priorizar la región donde tienes menos Pokémon. El farm tira en el banner con más probabilidad de Pokémon nuevo por tirada (cuenta la rareza: los legendarios son raros). Sin marcar, sigue como antes: completa primero la región más cerca del final, que da el Amuleto Iris.",
    ],
    '0.8.0': [
      "Chuleta también en la partida: al subir de nivel, la carta que cogería la build de Sobrevida lleva el sello \"Chuleta\" (o el botón de cambiar cartas, si ninguna sirve). Lo mismo con el objeto y el vínculo.",
      "En la pausa sale la chuleta completa del Pokémon de la partida, y en el HUD nuevo una franja muestra los golpes de la build (encendidos los que ya tienes).",
      "Farm: el juego ahora muestra en el menú el aviso de vídeo nuevo del canal, y se quedaba abierto encima de la partida. Ahora el farm lo cierra (\"Ahora no\") antes de empezar.",
    ],
    '0.7.1': [
      "Visual nuevo de la partida: el golpe listo esperando un enemigo a su alcance ya no parpadea en la barra de golpes (se completaba y volvía).",
    ],
    '0.7.0': [
      "Chuleta en la colección: abre cualquiera de tus Pokémon en la colección del juego y, debajo de naturaleza y habilidad, verás la mejor naturaleza, la mejor habilidad (y si es la oculta), la build (2 ataques, buffs y el de cambio), con qué golpe empezar, qué vetar y las MT que valen la pena.",
      "Cuando tu naturaleza o habilidad no es la mejor, te dice cuánta fuerza ganas al cambiarla.",
      "Se calcula contra todos los enemigos y jefes que pueden salir, así que no cambia de una partida a otra. Se puede desactivar en el menú de Sobrevida.",
    ],
    '0.6.0': [
      "Visual nuevo de la partida, al estilo del juego: tarjeta de tu Pokémon con el sprite animado, nivel, vida (verde, amarilla y roja, con el rastro del daño) y experiencia debajo.",
      "Buffs con temporizador: cada uno muestra las cargas, los segundos que quedan y una barrita, y parpadea en los 2 últimos segundos.",
      "Reloj con derrotados y monedas, panel del jefe con retrato y porcentaje, y barra de golpes con la recarga en forma de reloj y los segundos del golpe activo.",
      "Puedes volver al visual del juego en el menú de Sobrevida (\"Visual nuevo de la partida\"). También funciona con el farm apagado.",
    ],
    '0.5.0': [
      "Tienda Kecleon automática: entre partidas, el farm calcula cuánto más fuerte dejan al compañero cada naturaleza, cada habilidad y cada MT del día. Cuando compensa, compra la Menta, la Cápsula o la MT y la usa en la ficha del Pokémon, con los botones del juego.",
      "Solo compra cuando la ganancia supera el mínimo y rinde más por moneda que la siguiente mejora de Fuerza. También usa lo que ya está en la Mochila. Se puede desactivar en las Opciones del farm.",
      "Los cálculos ahora usan la naturaleza y la habilidad reales de cada Pokémon. El panel las muestra debajo de la build.",
    ],
    '0.4.1': [
      "El tutorial, las novedades y el aviso de versión nueva ahora solo aparecen fuera de la partida (en el menú). Si empieza una partida con uno abierto, se oculta y vuelve en el menú.",
      "Versión urgente: la partida en curso termina normalmente; el farm solo se pausa en el menú.",
    ],
    '0.4.0': [
      "Base de cálculo: Sobrevida lee del propio juego los datos de todos los Pokémon, golpes y enemigos y calcula, para cada Pokémon, el valor de cada golpe (daño por segundo, lado físico/especial, monotipo, clima y eficacia contra los enemigos que van a salir en la partida).",
      "Con eso el farm arma la build de cada Pokémon (2 ataques principales, potenciadores y el compañero de cambio) y elige cartas, mejoras y fusiones según ella. La build aparece en el panel del farm.",
      "Mejoras: además de comprarlas, el farm ahora configura el Golpe inicial, el Segundo golpe inicial y el Veto con la base de cálculo (veta primero los potenciadores fuera de la build y los golpes más flojos).",
      "Aprende jugando: mide el daño real de cada golpe en tus partidas y corrige los cálculos en las siguientes.",
      "El compañero más fuerte ahora se elige por la fuerza calculada de la build, y el farm se aparta de las embestidas de los enemigos que apuntan antes de correr.",
    ],
    '0.3.0': [
      "Cambio de ataque solo: justo después de que sale un golpe, el farm cambia al otro hueco, que el juego deja casi listo. Los potenciadores (Danza Espada, Fortaleza…) ahora se usan y se mantienen cargados. En el laboratorio, de 3 a 7 veces más daño por segundo.",
      "Esquiva los disparos por toda su trayectoria: en el laboratorio, el daño recibido de disparos bajó de 66 a menos de 20 por minuto.",
      "Prefiere el ataque súper eficaz contra el enemigo de turno.",
      "Build: coge un 3.er ataque como compañero de cambio y vuelve a entrar en las grietas después de fusionar sus ataques (tickets, ×10, monedas).",
    ],
    '0.2.6': [
      "El farm tiene dos modos separados en el menú del corazón: Solo (partidas en solitario en bucle, con misiones, gacha, compañero y mejoras) y En grupo (partidas con amigos: solo juega tu Pokémon y nunca toca el menú).",
      "En grupo: si creaste la sala, actívalo cuando quieras; como invitado, actívalo en la sala antes de que empiece la partida. El panel avisa si el modo elegido no sirve para la partida en la que estás.",
    ],
    '0.2.5': [
      "En la partida, la barrita de Sobrevida aparece siempre en la esquina superior derecha, aunque el farm esté apagado: haz clic para abrir el menú, o en \"Activar\" para que el farm tome el control al momento.",
      "Cooperativo: si creaste la sala, puedes activar el farm en medio de la partida en grupo. Como invitado, actívalo antes de que empiece.",
    ],
    '0.2.4': [
      "Cooperativo: el farm ahora juega en grupo con tus amigos, seas el anfitrión o un invitado. Activa el farm antes de que empiece la partida en grupo.",
      "En grupo, entre partidas el farm no toca el menú (ni gacha, ni cambio de compañero, ni partida en solitario) y no sale solo de la pantalla final.",
      "La partida en grupo con el farm no entra en el ranking, ni para tus amigos.",
    ],
    '0.2.3': [
      "En la partida, la barrita del farm ahora va en la esquina superior derecha, donde no tapa nada del juego.",
    ],
    '0.2.2': [
      "El farm ahora pelea con el jefe de la grieta y los jefes del mapa: se pone a la distancia del ataque que usas (pegado si es de cerca) en vez de solo huir. Con poca vida, vuelve a esquivar.",
      "En la pelea con jefes, el farm prefiere el ataque de largo alcance cuando es tan bueno como el otro.",
      "Compañero: el farm termina las mejoras del Pokémon actual hasta el 100% y solo después cambia al más fuerte que tengas. Si eliges otro en el juego, lo respeta.",
      "Los Pokémon grandes (como Yveltal) se ven enteros en el panel.",
    ],
    '0.2.1': [
      'Si Sobrevida se actualiza con el juego abierto, el panel avisa y muestra el botón "Recargar ahora" (antes el farm se quedaba esperando).',
      'Solo una pestaña juega a la vez: con dos pestañas de PokéSurvivor abiertas, la otra muestra que el farm está en la primera.',
    ],
    '0.2.0': [
      'Farm automático: en el menú del corazón, "Activar farm" (o Alt+F). Juega solo en bucle: esquiva, recoge experiencia, elige cartas, entra en grietas y abre cofres.',
      'Entre partidas: recoge misiones, tira el gacha (Noche Espectral en Halloween), cambia al mejor compañero que aún no está al 100% y compra sus mejoras.',
      'En Halloween compra las skins de bruja con los caramelos. Muestra monedas por hora y lo que hizo.',
      'Las partidas del farm nunca van al ranking.',
    ],
    '0.1.0': [
      'Elige a tu compañero antes del test: un menú con los 29 iniciales, con los sprites, tipos, movimiento inicial y estadísticas del propio juego.',
      'Sobrevida responde las 8 preguntas por ti y te toca justo ese Pokémon, incluso en las parejas que el juego sortea.',
      '⭐ marca el mejor compañero según el ranking del juego.',
    ],
  },
};
