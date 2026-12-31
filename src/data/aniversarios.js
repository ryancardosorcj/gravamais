/* Conteúdo de /aniversarios.

   Para personalizar para uma família, mexa só em FAMILIA, nas fotos, nos vídeos
   e nos valores. Campo vazio = a página usa o texto genérico. */

export const FAMILIA = {
  saudacao: 'Olá, Camilla', // linha acima do título; vazia = some
  nome: '', // nome da criança (vai na mensagem do WhatsApp)
  data: '', // ex.: '12/04/2027' (idem)
};

const foto = (nome) => `/festas/${nome}.jpg`;

export const HERO = {
  titulo: 'Cobertura Audiovisual',
  subtitulo: 'Um filme para assistir sempre que a saudade bater',
  cta: 'Ver a proposta',
  /* Fundo sem som, horizontal. No celular aparece o centro do quadro. */
  video: { id: '8e9ff041-67c3-4175-87a0-75a5ec167aa3', capa: foto('capa-hero') },
};

export const FAIXA = [
  'Família',
  'Abraços',
  'Brincadeiras',
  'Parabéns',
  'Detalhes',
  'Risadas',
  'Memória',
];

export const ABERTURA = {
  titulo: ['O evento acontece uma vez.', 'A lembrança fica para sempre.'],
  texto:
    'Enquanto você vive o momento, nós cuidamos de guardar cada detalhe que não pode se perder.',
};

/* A primeira é o destaque. `classe` é a posição no mosaico do computador. */
export const GALERIA = [
  { src: foto('avo-beijo'), alt: 'Avô beija a mão da aniversariante no colo do pai', classe: 'md:col-span-2 md:row-span-2' },
  { src: foto('beijo-pb'), alt: 'Pai e mãe beijam a filha, em preto e branco', classe: 'md:row-span-2' },
  { src: foto('no-alto'), alt: 'Pais erguem a filha atrás do bolo', classe: 'md:row-span-2' },
  { src: foto('primeiros-passos'), alt: 'Criança anda segurando as mãos dos pais', classe: 'md:row-span-2' },
  { src: foto('bolhas'), alt: 'Menino fazendo bolhas de sabão', classe: 'md:col-span-2 md:row-span-2' },
  { src: foto('asas'), alt: 'Aniversariante de costas, com asas de borboleta', classe: 'md:row-span-2' },
  { src: foto('sorriso'), alt: 'Aniversariante sentada, sorrindo', classe: 'md:row-span-2' },
  { src: foto('gargalhada'), alt: 'Aniversariante rindo em frente ao bolo', classe: 'md:row-span-2' },
  { src: foto('motinha'), alt: 'Menino sorrindo em uma motinha vermelha', classe: 'md:col-span-2 md:row-span-2' },
];

export const METODO = {
  sobretitulo: 'Nosso processo',
  titulo: 'Como a gente',
  destaque: 'filma',
  passos: [
    { quando: 'Antes', texto: 'Conversamos para saber quem não pode faltar no filme e quais momentos importam para vocês.' },
    { quando: 'Na festa', texto: 'Enquanto vocês aproveitam, a gente cuida de guardar cada momento.' },
    { quando: 'Depois', texto: 'Transformamos tudo em um filme para reviver esse dia em família.' },
  ],
};

export const DESTAQUE = {
  titulo: 'Uma festa, dois jeitos de reviver',
  filme: {
    id: '3bd2f104-c324-4ec3-8bb7-859e7e199fbb',
    titulo: 'O filme completo',
    legenda: 'Do primeiro convidado ao parabéns.',
    capa: foto('capa-livia-filme'),
  },
  teaser: {
    id: 'eaed1afb-b9e3-4dd2-b988-40430787096e',
    titulo: 'O teaser',
    legenda: 'Um resumo para compartilhar.',
    selo: 'Incluso a partir do Ouro',
    capa: foto('capa-livia-abraco'),
    vertical: true,
  },
};

export const OUTRAS_FESTAS = [
  { id: 'b2732489-fe1e-41d0-86c3-1615656d2c56', titulo: 'Cecília · Um aninho', capa: foto('capa-cecilia') },
  { id: '148353b3-4d36-4f94-9a8e-e7527e420507', titulo: 'Helena · Um aninho', capa: foto('capa-helena') },
];

export const OUTRA_HISTORIA = {
  id: '529251c7-1310-4a61-b07b-9f2c9d202aac',
  titulo: 'Mateus & Mariane',
  legenda: 'Teaser da cerimônia de casamento',
  capa: foto('capa-casamento'),
};

/* A cena (foto, nomes, layout) é a mesma da página principal. */
export const SERVICOS = ['Produções', 'Fotografias', 'Aniversários', 'Casamentos', 'Eventos'];

export const QUEM_SOMOS = [
  'Somos Ryan e Gabrieli, apaixonados por registrar histórias e momentos que merecem ser lembrados.',
  'Para nós, um bom vídeo vai além da imagem bonita: é olhar atento, técnica e sensibilidade para captar o que acontece de verdade.',
  'Enquanto você vive o momento, nós cuidamos de guardar cada detalhe que não pode se perder.',
];

export const PACOTES = {
  titulo: 'Pacotes',
  emTodos: [
    'Até 4 horas de gravação',
    'Recepção dos convidados',
    'Crianças brincando',
    'Família reunida',
    'Detalhes da decoração',
    'Parabéns',
    'Depoimentos',
  ],
  /* Mesma ordem de `itens` em cada plano. `false` = não incluso. */
  planos: [
    {
      nome: 'Prata',
      frase: 'Para quem quer garantir a festa do início ao fim',
      valor: 'R$ 1.300',
      itens: ['1 câmera', false, 'Aftermovie com depoimentos, 5 a 6 min', false, false, false],
    },
    {
      nome: 'Ouro',
      frase: 'Para quem quer tudo: um registro completo e versões para reviver e compartilhar',
      valor: 'R$ 1.500',
      recomendado: true,
      itens: ['1 câmera', 'Drone', 'Aftermovie com depoimentos, 6 a 8 min', 'Teaser de até 1min30', 'Vídeo extra do parabéns ou outro momento', false],
    },
    {
      nome: 'Platinum',
      frase: 'Para quem quer uma experiência completa',
      valor: 'R$ 2.700',
      itens: ['2 câmeras', 'Drone', 'Aftermovie com depoimentos, 6 a 8 min', 'Teaser de até 1min30', 'Vídeo extra do parabéns ou outro momento', 'Fotos editadas ilimitadas'],
    },
  ],
  /* Nome de cada linha, para mostrar o que NÃO entra. */
  linhas: ['Câmeras', 'Drone', 'Aftermovie', 'Teaser', 'Vídeo extra', 'Fotos editadas'],
};

export const ADICIONAIS = [
  ['Cobertura fotográfica', 'R$ 1.000'],
  ['Teaser de até 1min30', 'R$ 400'],
  ['Drone', 'R$ 300'],
  ['Storymaker', 'R$ 800'],
  ['Hora extra de gravação', 'R$ 300'],
];

export const PAGAMENTO = [
  'À vista no Pix, na contratação: 5% de desconto.',
  'Entrada de 50% no Pix e o restante no dia da festa.',
  'Cartão em até 12x, com juros da maquininha.',
  'Entrega entre 7 e 15 dias úteis após o evento.',
];

export const FECHO = {
  titulo: 'Vamos guardar esse dia?',
  cta: 'Reservar a data',
  foto: foto('encerramento'),
};

export const mensagemWhatsApp = ({ nome, data } = FAMILIA) =>
  `Olá! Quero reservar a data para o aniversário.\nNome da criança: ${nome}\nData: ${data}`;
