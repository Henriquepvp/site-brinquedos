// Catálogo baseado exclusivamente nas fotografias entregues pelo proprietário.
// Os nomes descrevem o que é visível; consulte a equipe para confirmar modelos e disponibilidade.
window.PRODUCTS = [
  {id:'circuito-roxo-laranja',name:'Circuito inflável roxo e laranja',category:'inflaveis',description:'Percurso inflável colorido com obstáculos e escorregador.',image:'assets/images/catalog/circuito-inflavel-roxo-laranja.webp',alt:'Circuito inflável roxo e laranja com módulos de obstáculos ao ar livre'},
  {id:'carro-bate-bate',name:'Carro temático infantil',category:'recreacao',description:'Carrinho infantil temático fotografado em área externa.',image:'assets/images/catalog/carro-bate-bate-infantil.webp',alt:'Carrinho infantil temático colorido em um gramado'},
  {id:'arcade-multijogos',name:'Arcade multijogos',category:'jogos',description:'Máquina de jogos eletrônicos em gabinete vertical.',image:'assets/images/catalog/arcade-multijogos.webp',alt:'Gabinete vertical de arcade com controles e tela'},
  {id:'mesa-jogo-rede',name:'Mesa de jogo com rede',category:'jogos',description:'Mesa recreativa com rede para partidas e desafios.',image:'assets/images/catalog/mesa-jogo-com-rede.webp',alt:'Mesa azul de jogo com rede montada em gramado'},
  {id:'desafio-alvos',name:'Desafio inflável de alvos',category:'jogos',description:'Estrutura inflável com aberturas para brincadeiras de pontaria.',image:'assets/images/catalog/desafio-inflavel-alvos.webp',alt:'Estrutura inflável colorida com alvos e aberturas'},
  {id:'castelo-escorregador',name:'Castelo inflável com escorregador',category:'inflaveis',description:'Brinquedo inflável colorido com área para pular e escorregar.',image:'assets/images/catalog/castelo-inflavel-com-escorregador.webp',alt:'Castelo inflável azul, verde e laranja com escorregador'},
  {id:'sinuca',name:'Mesa de sinuca',category:'jogos',description:'Mesa de sinuca com bolas para partidas recreativas.',image:'assets/images/catalog/mesa-sinuca.webp',alt:'Mesa de sinuca verde com bolas coloridas'},
  {id:'circuito-colorido',name:'Circuito inflável colorido',category:'inflaveis',description:'Percurso com módulos, túneis e escorregador inflável.',image:'assets/images/catalog/circuito-inflavel-colorido.webp',alt:'Circuito inflável multicolorido com túnel e escorregador'},
  {id:'circuito-verde',name:'Circuito infantil verde',category:'recreacao',description:'Percurso recreativo infantil com obstáculos coloridos.',image:'assets/images/catalog/circuito-infantil-verde.webp',alt:'Circuito infantil com estruturas verdes, laranjas e coloridas'},
  {id:'jogo-arremesso',name:'Jogo inflável de arremesso',category:'jogos',description:'Painel de brincadeira com tema esportivo e área de pontaria.',image:'assets/images/catalog/jogo-inflavel-de-arremesso.webp',alt:'Painel inflável laranja e azul com imagem esportiva e área de jogo'},
  {id:'inflavel-tematico',name:'Atração inflável temática',category:'inflaveis',description:'Brinquedo inflável temático fotografado em ambiente externo.',image:'assets/images/catalog/atracao-inflavel-tematica.webp',alt:'Atração inflável temática colorida em um espaço aberto'},
  {id:'circuito-multicolorido',name:'Circuito inflável multicolorido',category:'inflaveis',description:'Circuito recreativo com obstáculos e módulos de cores vivas.',image:'assets/images/catalog/circuito-inflavel-multicolorido.webp',alt:'Circuito inflável multicolorido montado em uma área externa'},
  {id:'escorregador-aquatico',name:'Escorregador aquático com piscina',category:'aquaticos',description:'Escorregador inflável que termina em uma área de piscina.',image:'assets/images/catalog/escorregador-aquatico-com-piscina.webp',alt:'Escorregador inflável colorido com piscina na chegada'},
  {id:'cama-elastica',name:'Cama elástica com rede',category:'recreacao',description:'Cama elástica circular com rede de proteção.',image:'assets/images/catalog/cama-elastica-com-rede.webp',alt:'Cama elástica circular com rede de proteção montada no gramado'},
  {id:'pingue-pongue',name:'Mesa de pingue-pongue',category:'jogos',description:'Mesa de tênis de mesa para partidas entre amigos.',image:'assets/images/catalog/mesa-de-pingue-pongue.webp',alt:'Mesa de pingue-pongue com rede em área coberta'},
  {id:'inflavel-leao',name:'Inflável temático de leão',category:'inflaveis',description:'Brinquedo inflável com personagem de leão.',image:'assets/images/catalog/inflavel-tematico-leao.webp',alt:'Brinquedo inflável amarelo com rosto de leão'},
  {id:'arcade-basquete',name:'Arcade de basquete',category:'jogos',description:'Jogo eletrônico de arremesso de basquete.',image:'assets/images/catalog/arcade-de-basquete.webp',alt:'Máquina de arcade de basquete com cesta e painel eletrônico'},
  {id:'piscina-recreacao',name:'Piscina inflável de recreação',category:'aquaticos',description:'Estrutura inflável com água para brincadeiras recreativas.',image:'assets/images/catalog/piscina-inflavel-de-recreacao.webp',alt:'Piscina inflável retangular azul e laranja em área externa'},
  {id:'atracao-aquatica',name:'Atração aquática interativa',category:'aquaticos',description:'Atividade com água em estrutura recreativa inflável.',image:'assets/images/catalog/atracao-aquatica-interativa.webp',alt:'Pessoas brincando em atração aquática inflável colorida'},
  {id:'inflavel-elefante',name:'Inflável temático de elefante',category:'inflaveis',description:'Brinquedo inflável colorido com personagem de elefante.',image:'assets/images/catalog/inflavel-tematico-elefante.webp',alt:'Brinquedo inflável laranja com personagem de elefante verde'},
  {id:'castelo-toboga',name:'Castelo inflável com tobogã',category:'inflaveis',description:'Estrutura inflável com área de pula e escorregador.',image:'assets/images/catalog/castelo-inflavel-com-toboga.webp',alt:'Castelo inflável colorido com escorregador e área de pula'},
  {id:'arcade-fliperama',name:'Fliperama',category:'jogos',description:'Gabinete de fliperama para jogos eletrônicos.',image:'assets/images/catalog/arcade-fliperama.webp',alt:'Gabinete de fliperama com tela e controles'},
  {id:'escorregador-verde',name:'Escorregador inflável colorido',category:'inflaveis',description:'Escorregador inflável com piscina na base.',image:'assets/images/catalog/escorregador-inflavel-verde-laranja.webp',alt:'Escorregador inflável verde e laranja com piscina na base'},
  {id:'pula-pula-colorido',name:'Pula-pula inflável colorido',category:'inflaveis',description:'Brinquedo inflável com área cercada para pular.',image:'assets/images/catalog/pula-pula-inflavel-colorido.webp',alt:'Pula-pula inflável azul e vermelho com colunas coloridas'},
  {id:'espaco-play',name:'Espaço play infantil',category:'recreacao',description:'Espaço de recreação infantil com brinquedos e módulos coloridos.',image:'assets/images/catalog/espaco-play-infantil.webp',alt:'Espaço infantil interno com brinquedos, piscina de bolinhas e escorregadores'}
];
window.PRODUCT_CATEGORIES = [
  {id:'todos',label:'Todas as atrações'},
  {id:'inflaveis',label:'Infláveis'},
  {id:'aquaticos',label:'Aquáticos'},
  {id:'jogos',label:'Jogos e desafios'},
  {id:'recreacao',label:'Recreação infantil'}
];
