// Dados do menu Guias. Fontes: material reunido pela Liga 8.
window.PCW=window.PCW||{};
window.PCW.guias={
// nome, Pokémon exigidos (cada um com as formas que mostram a estrela na ficha), efeito
estrelas:[
['Zygarde Chama',[[23411,23412,23413],[21084,21085,21086]],['Em batalha, poder de habilidade de todos os aliados +15%','Dano de restrição de todos os inimigos −15%']],
['Nihilego (Void Mine)',[[22115,22116,22114],[22181]],['Em batalha, tenacidade (resistência a crítico) de todos os aliados +20%','Pode acumular']],
['Demônio do Oceano',[[20563,20564],[21401,21402]],['Cura que o próprio Pokémon recebe +50%']],
['Demônio da Terra',[[20953,20954],[21401,21402]],['50% de chance de aumentar o crítico por 2 rodadas, até 2 vezes','Não pode ser dissipado nem absorvido']],
['Urshifu',[[23933,23934,23935,23936],['img/guias/estrela-urshifu.webp']],['Depois de usar habilidade auxiliar, ganha escudo de 10% do próprio PS máximo','Recarga de 3 rodadas','É individual e não acumula']],
['Unova',[[23431,23432],[21061]],['Em batalha, poder de habilidade +20%','Anula o efeito de Garras Rápidas dos inimigos']],
['Soul Heart',[[20383],[22323,22324]],['No início, 50% de chance de aumentar o próprio poder de habilidade Fada e Metálico em 15% por 2 rodadas']],
['Rayquaza',[[20352,20353,20354],[21001,21002,21003,21004,21005,21006,21007,21008,22881,22882,22883,22884]],['No início de cada rodada, 50% de chance de aumentar o próprio poder de habilidade Voador e Dragão em 15%','Dura 2 rodadas, até 2 vezes']],
['Onix de Cristal',[[21224,21225,21226],[22564]],['Em batalha, todos os inimigos recebem 15% a mais de dano']],
['Mewtwo Sombrio X',[[23062,23064,23066],[20421,20422]],['Em batalha, cada ataque dá mais 10% de fúria','Pokémon Ressonância recebem o dobro, 20%']],
['Mewtwo Blindado',[[21859,21869,21860],[23181,23182,23183,23184]],['No início de cada rodada, 50% de chance de ganhar 10% de fúria','DEF e DEF.ES +15% por 2 rodadas, até 2 vezes','Não pode ser dissipado']],
['Mew',[[20464,20466,20467],[20421,20422]],['A cada rodada, 30% de chance de ficar confuso ou de ganhar ATQ.F e ATQ.ES +10% por 1 rodada']],
['Mestre das Ilusões',[[22311],[22313,22314]],['Dano de restrição recebido −25%']],
['Melmetal',[[23632,23633,23634],[23631]],['Chance de dar uma ação extra aos aliados, uma vez para cada']],
['Lugia',[[20441,20442,20443],[20464,20466,20467]],['Cada ataque tem 30% de chance de causar queimadura, paralisia ou congelamento em um Pokémon aleatório']],
['Lugia Sombrio',[[23091,23092],[20441,20442,20443]],['Em batalha, redução de dano +15%','Dano de restrição dos Pokémon Sombrios (Shadow) +15%']],
['Lucario',[[20421,20422],[20383]],['Ao usar ataque Lutador, 30% de chance de aumentar ATQ.F, DEF, ATQ.ES, DEF.ES e VEL em 5% por 1 rodada']],
['Ho-Oh Negro',[[20054,20055],[20961,20962,20963]],['No início de cada rodada, 50% de chance de ganhar chance de crítico +100% e dano crítico +20% por 1 rodada']],
['Genesect',[[20433,20435,20437],[21561,21562,21563,21564,21565,21566,21567]],['Ao usar ataque Inseto, 50% de chance de aumentar a VEL dos Pokémon Inseto em 8%','Dura 3 rodadas, até 3 vezes']],
['Feitiço dos Unown',[[20464,20466,20467],[20972,20973,20974]],['No início, 50% de chance de aumentar o próprio poder de habilidade Fogo e Terra em 15% por 2 rodadas']],
['Mega Diancie',[[21312,21313,21314],[21031,21032]],['ATQ.ES dos Pokémon Fada +8%','VEL dos Pokémon Pedra +8%']],
['Dialga Primal',[[21044,21045],[20415,20417]],['Em batalha, a própria VEL +5%','VEL de todos os inimigos −10%','Não pode ser removido']],
['Creator Arceus',[[23521,23522,23523],[20611,20612,20613]],['Em batalha, poder de habilidade de todos os aliados +15%','Acumula: +45% com 3 estrelas no time']],
['Ashachu',[[20415,20417],[22301],[22541,22542]],['Dano de restrição causado +20%','Os inimigos não ativam habilidades depois da morte, por 5 rodadas','Não pode ser dissipado nem absorvido']],
['Dragão de Osso',[[20663,20664],[20733]],['Em batalha, PS máximo +10%']],
['Volcanion',[[21591,21592],[21084,21085,21086]],['ATQ.ES dos Pokémon Fogo +8%','VEL dos Pokémon Água +8%']]],
comuns:[['Investida','A cada acerto crítico, recupera 12% do PS máximo'],['Extremo','Com PS abaixo de 45%, dano crítico +30% por 3 rodadas'],['Imortal','Com PS abaixo de 40%, a própria evasão +20% por 3 rodadas'],['Vajra','Depois de 5 rodadas de batalha, DEF, DEF.ES e resistência +30%']],
// nome, ícone, nota, uso, efeitos por classificação (de 1 a 5)
lacos:[
['Laço do Campeão','campeao','S','Atacante, crítico',['Ao causar um crítico, dano crítico +20%','Chance de crítico +6%','Ao causar um crítico, dano crítico +40%','Chance de crítico +12%','50% de chance de ganhar chance de crítico +5% e dano crítico +6%, até 5 vezes, sem poder ser removido']],
['Laço do Desejo','desejo','S','Atacante, velocidade e imunidade',['Em batalha, VEL +5%','Imune a controle na primeira rodada','Em batalha, VEL +10%','Imune a controle nas duas primeiras rodadas','A cada ação, 50% de chance de VEL +15% por 2 rodadas, até 2 vezes']],
['Laço Encantador','encantador','A','Suporte, habilidade Z',['Dano de habilidade Z de todos os aliados +10%','Dano de habilidade Z recebido pelos aliados −8%','Dano de habilidade Z de todos os aliados +20%','Dano de habilidade Z recebido pelos aliados −16%','Ao usar um buff, o efeito dele aumenta em 20%']],
['Belo Laço','belo','A','Suporte, restrição',['Dano de restrição de todos os aliados +6%','Dano de restrição recebido pelos aliados −5%','Dano de restrição de todos os aliados +12%','Dano de restrição recebido pelos aliados −10%','50% de chance de dano de restrição de todos os aliados +6%, até 3 vezes']],
['Laço Lendário','lendario','B','Tanque, defesas',['DEF.F e DEF.ES +8%','A cada ataque, 50% de chance de reduzir a VEL do oponente em 10% por 2 rodadas, até 2 vezes','DEF.F e DEF.ES +16%','A cada ataque, 50% de chance de reduzir a VEL do oponente em 15% por 2 rodadas, até 2 vezes','Ao receber ataque, dano refletido −20%']],
['Laço do Mestre','mestre','B','Atacante, ATQ e ATQ.ES',['ATQ.F e ATQ.ES +8%','Dano de habilidade recebido −8%','ATQ.F e ATQ.ES +16%','Dano de habilidade recebido −16%','Ao atacar, 50% de chance de ATQ.F e ATQ.ES +12%, até 3 vezes, sem poder ser dissipado']],
['Lindo Laço','lindo','C','Atacante, restrição',['Dano de restrição +10%','Dano de restrição recebido −8%','Dano de restrição +20%','Dano de restrição recebido −16%','Nas 3 primeiras rodadas, dano de restrição +16% e recebido −16%']],
['Laço Luxuoso','luxuoso','C','Atacante, habilidade Z',['Dano de habilidade Z +15%','Dano de habilidade Z recebido −12%','Dano de habilidade Z +30%','Dano de ATQ.ES recebido −25%','Nas 3 primeiras rodadas, dano de habilidade Z +25% e recebido −25%']]],
// tipo: receita do líder, cube específico, cubes roxos, tipos para os times 2 e 3, sem receita específica
cube:{
normal:['r gd bd','b','Pidgeotto, Raticate e Wigglytuff','dark fairy flying'],fighting:['y yc p','gd','Poliwrath','water'],flying:['r gd bd','','Pidgeotto e Dragonite','dragon normal'],poison:['y yc p','','Victreebel, Gengar, Vileplume e Beedrill','grass bug ghost'],ground:['b oc g','y','Rhydon e Golem','rock'],rock:['r gd bd','','Rhydon, Golem e Kabutops','water ground'],bug:['b oc g','g','Beedrill','poison',1],ghost:['r gd bd','','Gengar','poison'],steel:['y yc p','','Magnemite','electric'],fire:['r gd bd','r','Magmar','fire'],water:['b oc g','bd','Poliwrath, Lapras e Kabutops','rock fighting ice'],grass:['r gd bd','g','Victreebel, Exeggutor e Vileplume','poison psychic'],electric:['y yc p','yc','Magnemite','steel'],psychic:['y yc p','','Mr. Mime, Jynx e Exeggutor','grass ice fairy'],ice:['b oc g','','Lapras e Jynx','water psychic'],dragon:['b oc g','yc','Dragonite','flying'],dark:['b oc g','oc','Raticate','normal'],fairy:['y yc p','p','Mr. Mime e Wigglytuff','normal psychic']},
pulseiras:['normal fighting','psychic steel','water ice','grass dark','poison ghost','fairy fire','electric ground rock','flying bug dragon'],
// custo do +5, atributo do +5 ao +10, atributo máximo
pedras:{DEF:[2560,[580,1200,2460,5010,10130,20480],[2320,4800,9840,20040,40520,81920]],VEL:[6400,[234,482,984,2006,4054,8192],[1170,2410,4920,10030,20270,40960]],ATQ:[3840,[1170,2410,4920,10030,20270,40960],[4680,9640,19680,40120,81080,163840]],PS:[2000,[3820,7860,16020,32670,66000,133330],[22920,47160,96120,196020,396000,799980]]},
// item, Pokémon, fichas em que aparece, Livro de Fogo até +8, valor não confirmado. A posição na lista é o número do ícone
itens:[
['Adamant Orb','Dialga',[21041,21042,21043],150],['Alma da Amizade','Metal Garurumon X',[26625],1200],['Alma da Coragem','War Greymon X',[26615],1200],['Armadura da Próxima Geração','Mewtwo Blindado',[23181,23182,23183,23184],150],['Armadura de Composto Celular','Overlord Zygarde',[21084,21085],150],['Asa Prateada','Ressonância Lugia',[20441,20443],150],['Baga de Anona','Ressonância Mewtwo Y',[20433,20437],150],['Broca Cardíaca','Overlord Groudon',[20951,20955],150],['Broca Cardíaca Azul-água','Overlord Kyogre',[20561,20565],150],['Casulo da Destruição','Yveltal',[20551,20552,20553],150,1],['Cristal de Chama de Gelo','Overlord Black Kyurem',[21062,21064],150],['Drive de Choque','Genesect',[21561,21562,21563,21564,21565],150],['Echo Pedra Estilhaçada','Mewtwo Sombrio X',[23062,23064,23066],150],['Escudo Enferrujado','Zamazenta',[23601,23602,23603],1400],['Espada Enferrujada','Zacian',[23501,23502,23503],1400],['Fonte de Meteoro Voraz','Overlord Rayquaza',[20351,20352,20353],150],
['Garrafa de Aprisionamento','Hoopa',[21571,21572,21573,21574],150],['Griseus Orb','Giratina',[20591,20592,20593,20594],150],['Impulso de Fogo Overlord','Overlord Genesect',[21566,21567],150],['Lustrous Orb','Palkia',[21051,21052,21053],150],['Luva de Boxe Aquática','Overlord Urshifu',[23933,23934,23935],150],['Manto Noturno','Overlord Marshadow',[22541,22542],150],['Memória Noturna','Silvally',[22361,22371,22381,22391,22401,22411,22421,22431,22441,22451,22461,22471,22481,22491,22501,22511,22521,22531],150,1],['Meteoritos Variados Ressonância','Ressonância Deoxys',[21001,22881,22882,22883,22884],150],['Núcleo de Energia','Eternatus',[23961,23962,23793],1400],['Orb de Jade Branca','Giratina',[20591,20592,20593,20594],150],['Orvalho Espiritual','Latios ou Latias',[21011,21012,21013,21021,21022,21023],150],['Overlord Meteoro de Lord','Overlord Deoxys',[21001,21005,21006,21007,21008],150],['Pedra Brilhante de Ressonância','Ressonância White Kyurem',[21063,21067],150],['Pedra de Magma','Ressonância Heatran',[21441,21443],150],
['Pedra do Trovão de Gelo','Overlord White Kyurem',[21063,21065],150],['Pedra Escura de Ressonância','Ressonância Black Kyurem',[21062,21066],150],['Placas do Arceus','Arceus',[20611,20612,20613,21861,21871,21881,21891,21901,21911,21921,21931,21932,21933,21941,21951,21961,21971,21981,21991,22001,22011,22021],0],['Prova de Glória','Overlord Keldeo',[21581,21583],150],['Prova do Rei','Ressonância Mewtwo X',[20432,20436],150],['Rifle de Aço','Overlord Corviknight',[23943,23944],150],['Semente de Ouro','Morpeko',[23421,23422],150,1],['Spray de Ouro Líquido','Overlord Melmetal',[23632,23633,23634],150],['Troféu de Campeão de Alola','Lycanroc Forma Anoitecer',[22564],150,1],['Ultra Necrozma Z','Ultra Necrozma',[22182,22183,22184],1400],['Voltorb','Ressonância Zeraora',[22661,22663],150],['Zygarde Cube','Ressonância Zygarde',[21084,21086],150]],
// nome | categoria | observação | preço | custo-benefício (quanto menor, melhor)
base:`Cadeira pesada|Cadeira||58|64,44
Cadeira Pokébola|Cadeira||58|64,44
Planta colorida|Planta||58|64,44
Lapras|Boneco||78|78,00
Bonsai elegante|Planta||108|90,00
Kecleon|Boneco||200|100,00
Rhydon|Boneco||200|100,00
Roller Skater|Traje|VIP 6|2888|137,52
Tohsaka Rin, acerto e evasão|Traje da base||5888|147,20
Luo Tianyi, acerto e evasão|Traje da base||5888|147,20
Blastoise|Boneco||298|149,00
Cadeira bonita|Cadeira||298|149,00
Cadeira de tijolo|Cadeira||298|149,00
Charizard|Boneco||298|149,00
Cloyster|Boneco||298|149,00
Delibird|Boneco||298|149,00
Venusaur|Boneco||298|149,00
Wynaut|Boneco||168|152,73
Cadeira longa, ATQ.ES|Cadeira||168|152,73
Cadeira longa, ATQ|Cadeira||168|152,73
Fóssil Sofá|Cadeira|Tema de Pedra|168|152,73
Cadeira|Cadeira|Tema de Terra|438|162,22
Skitty|Boneco||198|165,00
Lickitung|Boneco||198|165,00
Cadeira antiga|Cadeira|Tema de Aço, exclusiva|348|165,71
Cadeira macia|Cadeira||348|165,71
Garota de combate|Traje|VIP 9|2888|169,88
Dono de casa|Traje|VIP 10|3888|194,40
Enfermeira Joy|Traje|VIP 8|8888|197,51
Roller Girl|Traje|VIP 6|2888|206,29
Dona de casa|Traje|VIP 10|3888|216,00
Homem Misterioso|Traje|VIP 11|3688|216,94
Smoochum|Boneco||198|220,00
Mesa de Pokébola|Mesa||488|221,82
Mesa pesada|Mesa||488|221,82
Chikorita|Boneco||138|230,00
Mascarado|Traje|VIP 3|1688|234,44
Garota|Traje|VIP 6|1888|236,00
Magma Homem|Traje|VIP 1|1288|238,52
Árvore de frutas|Planta||168|240,00
Duskull|Boneco||168|240,00
Treecko|Boneco||168|240,00
Swablu|Boneco||168|240,00
Misty (Swimsuit)|Traje|VIP 3|3888|243,00
Planta grande|Planta||198|247,50
Steven Stone|Traje||9888|253,54
Dragão azul|Boneco||108|270,00
Dragão verde|Boneco||108|270,00
Fung Pine|Planta||108|270,00
Garota Piquenique|Traje|VIP 2|3888|277,71
Carpete de neve|Carpete||1688|281,33
Magma Mulher|Traje|VIP 5|1888|294,08
Tohsaka Rin, tenacidade e crítico|Traje da base||5888|294,40
Cabine de Terra|Tema|Terra|3000|300,00
N|Traje|VIP 10|8888|341,85
Balão de celebração|Outros||3588|345,00
Mascarada|Traje|VIP 7|2688|349,09
Rohdea|Planta||108|360,00
Admin do Time Água|Traje|VIP 10|3688|368,80
Mesa longa, ATQ|Mesa||1088|375,17
Banner de celebração|Pôster||1888|385,31
Mesa de tijolos|Mesa||1888|385,31
Prêmio de celebração|Pôster||1888|385,31
Cyndaquil|Boneco||78|390,00
Pergaminho verde|Pôster||2188|390,71
Mesa|Mesa|Tema de Terra|2388|391,48
Mesa elegante|Mesa||1888|393,33
Mesa longa, ATQ.ES|Mesa||1288|402,50
Mesa macia|Mesa||2188|405,19
Clefairy|Boneco||168|420,00
Korrina|Traje|Lutador, VIP 10|8888|444,40
Viola|Traje|Inseto, VIP 10|8888|444,40
Tapete de espinhos|Carpete||2788|472,54
Acerola|Traje|Fantasma, VIP 15|9888|494,40
Clemont|Traje|Elétrico, VIP 15|9888|494,40
Drake|Traje|Dragão, VIP 15|9888|494,40
Olympia|Traje|Psíquico, VIP 15|9888|494,40
Siebold|Traje|Gelo, VIP 6|9888|494,40
Valerie|Traje|Fada, VIP 10|9888|494,40
Estante|Outros||4488|498,67
Cadeira elegante|Cadeira|Tema de Terra, exclusiva|508|564,44
Dialga|Boneco||13366|571,20
Ho-Oh|Boneco||13366|571,20
Diancie|Boneco||13366|581,13
Tapete azul|Carpete||1688|582,07
História|Traje da base||5888|588,80
Liner|Traje da base||5888|588,80
Carta|Outros||5888|594,75
Ginásio de Pewter|Tema|Pedra|6000|600,00
Hotel da Canção da Maré|Tema|Água|6000|600,00
Prédio de Aether|Tema|Aço|6000|600,00
Sala maravilhosa|Tema|Fantasma|6000|600,00
Quadro de foto de chama|Outros||5888|600,82
Carpete do trovão|Carpete||2188|607,78
Copa do planeta|Outros||6688|608,00
Janela|Outros|Tema de Terra|6688|608,00
Lâmpada antiga|Outros|Tema de Aço|6688|608,00
Soco de pancada|Outros||6688|608,00
Sofá|Outros|Tema de Terra|6688|608,00
Telefone|Outros||3588|608,14
Cabeceira antiga|Outros|Tema de Aço|4788|613,85
Janela brilhante|Outros|Tema de Terra|4788|613,85
Pôster Torchic|Pôster||888|634,29
Pôster Treecko|Pôster||888|634,29
Pergaminho azul|Pôster||2988|649,57
Cadeira grossa|Cadeira||198|660,00
Estande de aquário|Outros|Recarga|9000|681,82
Meowth|Boneco||138|690,00
Quadro de foto XY|Outros||6288|786,00
Pergaminho vermelho|Pôster||1788|894,00
Prêmio nacional|Pôster|Recarga|2000|909,09
Copa da celebração|Outros||3988|972,68
Torneio|Outros||2388|995,00
Mini carpete|Carpete||3388|996,47
Gerador elétrico|Outros||7188|998,33
Lata de lixo|Outros||7988|998,50
Estátua de Magikarp|Outros||12088|1033,16
Televisão|Outros||9988|1073,98
Torre de luz|Outros||5888|1090,37
Pôster Mudkip|Pôster||888|1110,00
Fóssil mural|Pôster||688|1146,67
Hatsune Miku|Traje da base||6888|1148,00
Tohsaka Rin, VEL|Traje da base||5888|1177,60
Mudkip|Boneco|Recarga|1000|1428,57
Torchic|Boneco|Recarga|1000|1428,57
Mesa elegante|Mesa|Tema de Terra, exclusiva|3288|1429,57
Carta de celebração|Pôster||6588|1464,00
Luz brilhante|Outros||1288|1610,00
Carpete de chamas|Carpete||3688|1676,36
Cabine de TV|Outros||3988|1733,91
Mesa antiga|Mesa||1388|1735,00
Armário ocidental|Outros||3988|1812,73
Tropa campeã|Outros||3988|1812,73
Cama de princesa|Outros||4488|1870,00
Cama do cavalheiro|Outros||4488|1870,00
Quadro-negro|Outros||5888|2180,74
Relógio de parede|Outros|Tema de Terra|4788|2660,00`,
// lista do DanyV1: nível | três posições | observação. Mais de um número na posição: qualquer um deles serve
dany:{livre:[
'SS|20053,20664,21513','SS|22315,22314,20552/21542','SS|20353,21011,21021','SS|20353,20053,21513','SS|21566,22132,21542',
'S|22042,22032,21411/20593|Lunala é a principal','S|20053,20955,21542','S|22542,20593,21173','S|20954,20053,20955','S|22682,20593,21173','S|20417,22072,22662/21542',
'A|21313,22102,21032','A|21032,22102,22021/21542|Xerneas é o atacante','A|20442,21011,21021','A|20442,20053,21513','A|20962,22662,22072','A|21442,20053,20955'],
gasto:[
'SS||Ressonância Koraidon ou Ressonância Miraidon, com Mesprit, Ressonância Ho-Oh ou Overlord Tapu Koko',
'SS|21066,21067,21421|Com ou sem Dynamax','SS|23502,23602,23633|Com ou sem Dynamax','SS|23962,23502,23602|Zacian e Zamazenta como suportes','SS|23962,21011,21021','SS|23962,20056,21224',
'S|23412,21085,21224/20056/20955','S|21314,22672/21225,20056|Overlord Onix de Cristal é melhor que Stakataka','S|21443,20056,20955',
'A|20553,22315,20056/23064','A|21053,20565,20056','A|23522,21542,20056','A|22581,21011,21021','A|22182,21011,21021','A|22581,22591,22182','A|20056,21542,20955','A|21043,23633,20056',
'B|21043,21011,21021','B|20443,21011,21021','B|20443,20056,21513|Um pouco melhor que com Latias e Latios','B|21053,21011,21021','B|23182,21011,21021','B|23182,22082,21542','B|21573,21011,21021','B|21573,22315,23064']}
};
// Void Mine não tinha custo cadastrado
if(window.PCW.fichas&&window.PCW.fichas[22115])window.PCW.fichas[22115].c=[['Overlords','Livro de Fogo',1000]];
