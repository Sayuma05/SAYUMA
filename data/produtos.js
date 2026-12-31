// ============================================
// SAYUMA — Base de Dados de Produtos
// ============================================

const produtos = [
  {
    id: "nova-geracao-bege-001",
    nome: "Camiseta Oversized SAYUMA — Bege",
    preco: 20000,
    categoria: "t-shirts",
    descricao: "Camiseta oversized em algodão premium na cor bege neutro. Estampa editorial 'NOVA GERAÇÃO' nas costas com design gráfico inspirado em revistas de moda, celebrando a cultura africana com linguagem streetwear contemporânea. Corte amplo que oferece conforto e movimento. Perfeita para combinar com peças escuras ou tons terrosos.",
    cores: ["Bege"],
    tamanhos: ["S", "M", "L", "XL"],
    referencia: "SY-NG-001",
    disponibilidade: "disponivel",
    imagem: "images/tshirt-bege-costas.jpeg",
    imagemSecundaria: "images/hero-grupo-bege.jpeg",
    imagensGaleria: [
      "images/tshirt-bege-costas.jpeg",
      "images/hero-grupo-bege.jpeg"
    ],
    destaque: true,
    novidade: true
  },
  {
    id: "nova-geracao-branco-002",
    nome: "Camiseta Oversized SAYUMA — Branco",
    preco: 20000,
    categoria: "t-shirts",
    descricao: "Camiseta oversized branca com estampa editorial 'NOVA GERAÇÃO' nas costas em tons de preto, vermelho e cinzento. Logo SAYUMA bordado no peito esquerdo. O branco puro realça o design gráfico e torna esta peça versátil para qualquer ocasião. Algodão premium de alta qualidade com caimento amplo e confortável. Ideal para quem quer destacar a estampa com máximo contraste.",
    cores: ["Branco"],
    tamanhos: ["S", "M", "L", "XL"],
    referencia: "SY-NG-002",
    disponibilidade: "disponivel",
    imagem: "images/tshirt-branca-frente-costas.jpeg",
    imagensGaleria: [
      "images/tshirt-branca-frente-costas.jpeg"
    ],
    destaque: true,
    novidade: true
  },
  {
    id: "nova-geracao-preto-003",
    nome: "Camiseta Oversized SAYUMA — Preto",
    preco: 20000,
    categoria: "t-shirts",
    descricao: "Camiseta oversized preta com estampa editorial 'NOVA GERAÇÃO' nas costas. A peça mais icónica da colecção. O preto profundo cria um contraste poderoso com os detalhes em branco e vermelho do design gráfico. Corte amplo que oferece liberdade de movimento. Algodão premium com acabamento suave ao toque. Perfeita para looks monocromáticos ou para adicionar atitude a qualquer outfit.",
    cores: ["Preto"],
    tamanhos: ["S", "M", "L", "XL"],
    referencia: "SY-NG-003",
    disponibilidade: "disponivel",
    imagem: "images/tshirt-preta-costas.jpeg",
    imagensGaleria: [
      "images/tshirt-preta-costas.jpeg"
    ],
    destaque: true,
    novidade: true
  },
  {
    id: "nova-geracao-cinzento-004",
    nome: "Camiseta Oversized SAYUMA — Castanha",
    preco: 20000,
    categoria: "t-shirts",
    descricao: "Camiseta oversized em cinzento mescla com estampa editorial 'NOVA GERAÇÃO' nas costas. O tom cinzento oferece um equilíbrio perfeito entre o discreto e o statement. Design gráfico que celebra a identidade africana com linguagem contemporânea. Corte amplo e confortável em algodão premium. Versátil para o dia a dia urbano, combina facilmente com jeans, calças cargo ou shorts.",
    cores: ["Cinzento"],
    tamanhos: ["S", "M", "L", "XL"],
    referencia: "SY-NG-004",
    disponibilidade: "disponivel",
    imagem: "images/tshirt-castanha-oversized.jpeg",
    imagensGaleria: [
      "images/tshirt-castanha-oversized.jpeg"
    ],
    destaque: true,
    novidade: true
  },
  {
    id: "nova-geracao-castanho-005",
    nome: "Camiseta Oversized SAYUMA — Branca",
    preco: 18000,
    categoria: "t-shirts",
    descricao: "Camiseta oversized em castanho terra com logo SAYUMA em branco no peito. Design minimalista e sofisticado que privilegia a elegância do símbolo da marca. O tom castanho quente transmite autenticidade e conexão com as raízes. Algodão premium de alta qualidade com caimento amplo e confortável. Perfeita para quem prefere uma declaração subtil mas igualmente poderosa. Combina na perfeição com peças em tons neutros ou brancas.",
    cores: ["Castanho"],
    tamanhos: ["S", "M", "L", "XL"],
    referencia: "SY-NG-005",
    disponibilidade: "disponivel",
    imagem: "images/tshirt-branca-oversized.jpeg",
    imagensGaleria: [
      "images/tshirt-branca-oversized.jpeg"
    ],
    destaque: false,
    novidade: true
  },
  {
    id: "nova-geracao-preto-logo-006",
    nome: "Camiseta Oversized SAYUMA — Cinzenta",
    preco: 18000,
    categoria: "t-shirts",
    descricao: "Camiseta oversized preta com logo SAYUMA em branco no peito. O clássico atemporal que nunca sai de moda. O contraste entre o preto profundo e o branco do logo cria uma declaração visual poderosa na sua simplicidade. Algodão premium com acabamento suave. Corte amplo que oferece conforto e versatilidade. A peça essencial do guarda-roupa streetwear, perfeita para qualquer ocasião.",
    cores: ["Preto"],
    tamanhos: ["S", "M", "L", "XL"],
    referencia: "SY-NG-006",
    disponibilidade: "disponivel",
    imagem: "images/tshirt-preta-albino.jpeg",
    imagensGaleria: [
      "images/tshirt-preta-albino.jpeg"
    ],
    destaque: false,
    novidade: false
  }
];

// Imagens extras para o carrossel editorial (não são produtos individuais)
const imagensCarrossel = [
  { src: "images/grupo-tres.jpeg", alt: "SAYUMA — Grupo" },
  { src: "images/tshirt-preta-mulher-costas.jpeg", alt: "SAYUMA — Camiseta Preta Costas" },
  { src: "images/tshirt-castanha-costas.jpeg", alt: "SAYUMA — Camiseta Castanha" },
  { src: "images/tshirt-preta-pb.jpeg", alt: "SAYUMA — Camiseta Preta P&B" },
  { src: "images/grupo-tres-escuro.jpeg", alt: "SAYUMA — Grupo Escuro" },
  { src: "images/casal-pb.jpeg", alt: "SAYUMA — Casal" }
];

const categorias = [
  { id: "todas", nome: "Todas" },
  { id: "t-shirts", nome: "T-Shirts" }
];

function formatarPreco(preco) {
  return preco.toLocaleString('pt-AO') + ' Kz';
}

function obterProduto(id) {
  return produtos.find(p => p.id === id);
}

function obterProdutosPorCategoria(categoria) {
  if (categoria === 'todas') return produtos;
  return produtos.filter(p => p.categoria === categoria);
}

function obterProdutosDestaque() {
  return produtos.filter(p => p.destaque);
}

function obterNovidades() {
  return produtos.filter(p => p.novidade);
}

function pesquisarProdutos(termo) {
  const t = termo.toLowerCase();
  return produtos.filter(p =>
    p.nome.toLowerCase().includes(t) ||
    p.descricao.toLowerCase().includes(t) ||
    p.referencia.toLowerCase().includes(t)
  );
}

function ordenarProdutos(lista, criterio) {
  const copia = [...lista];
  switch (criterio) {
    case 'preco-asc': return copia.sort((a, b) => a.preco - b.preco);
    case 'preco-desc': return copia.sort((a, b) => b.preco - a.preco);
    case 'novidade': return copia.sort((a, b) => (b.novidade ? 1 : 0) - (a.novidade ? 1 : 0));
    case 'nome': return copia.sort((a, b) => a.nome.localeCompare(b.nome));
    default: return copia;
  }
}

function obterEstadoDisponibilidade(d) {
  switch (d) {
    case 'disponivel': return { texto: 'Disponível', classe: 'disponivel' };
    case 'esgotado': return { texto: 'Esgotado', classe: 'esgotado' };
    case 'brevemente': return { texto: 'Brevemente', classe: 'brevemente' };
    default: return { texto: 'Disponível', classe: 'disponivel' };
  }
}
