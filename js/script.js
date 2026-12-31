// ============================================
// SAYUMA — JavaScript Principal
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  inicializarNavegacao();
  inicializarAnimacoesScroll();
  inicializarFaq();
  inicializarFiltrosProdutos();
  inicializarPesquisa();
  if (document.querySelector('.produto-detalhe')) inicializarProdutoDetalhe();
  if (document.querySelector('#destaquesGrelha')) renderizarDestaques();
  if (document.querySelector('#carrosselTrack')) renderizarCarrossel();
});

function inicializarNavegacao() {
  const toggle = document.querySelector('.nav__toggle');
  const overlay = document.querySelector('.nav__menu-overlay');
  if (!toggle || !overlay) return;

  toggle.addEventListener('click', function() {
    toggle.classList.toggle('nav__toggle--active');
    overlay.classList.toggle('nav__menu-overlay--aberto');
    document.body.style.overflow = overlay.classList.contains('nav__menu-overlay--aberto') ? 'hidden' : '';
  });

  overlay.querySelectorAll('.nav__link').forEach(function(link) {
    link.addEventListener('click', function() {
      toggle.classList.remove('nav__toggle--active');
      overlay.classList.remove('nav__menu-overlay--aberto');
      document.body.style.overflow = '';
    });
  });
}

function inicializarAnimacoesScroll() {
  const elementos = document.querySelectorAll('.animar');
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) entry.target.classList.add('animar--visivel');
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  elementos.forEach(function(el) { observer.observe(el); });
}

function inicializarFaq() {
  document.querySelectorAll('.faq-item').forEach(function(item) {
    const pergunta = item.querySelector('.faq-pergunta');
    if (!pergunta) return;
    pergunta.addEventListener('click', function() {
      const aberto = item.classList.contains('faq-item--aberto');
      document.querySelectorAll('.faq-item').forEach(function(i) { i.classList.remove('faq-item--aberto'); });
      if (!aberto) item.classList.add('faq-item--aberto');
    });
  });
}

function inicializarFiltrosProdutos() {
  const grelha = document.querySelector('#grelhaProdutos');
  if (!grelha) return;

  const botoes = document.querySelectorAll('.filtro-cat');
  const select = document.getElementById('ordenacao');
  let catAtiva = 'todas';
  let termo = '';

  botoes.forEach(function(btn) {
    btn.addEventListener('click', function() {
      botoes.forEach(function(b) { b.classList.remove('filtro-cat--ativo'); });
      btn.classList.add('filtro-cat--ativo');
      catAtiva = btn.dataset.categoria;
      actualizar();
    });
  });

  if (select) select.addEventListener('change', actualizar);

  window.filtrarProdutos = function(t) { termo = t.toLowerCase(); actualizar(); };

  function actualizar() {
    let lista = produtos;
    if (catAtiva !== 'todas') lista = lista.filter(p => p.categoria === catAtiva);
    if (termo) lista = lista.filter(p =>
      p.nome.toLowerCase().includes(termo) ||
      p.descricao.toLowerCase().includes(termo) ||
      p.referencia.toLowerCase().includes(termo)
    );
    if (select) lista = ordenarProdutos(lista, select.value);
    renderizarProdutos(lista, grelha);
  }

  actualizar();
}

function inicializarPesquisa() {
  const input = document.querySelector('#pesquisa');
  if (!input) return;
  input.addEventListener('input', function() {
    if (typeof window.filtrarProdutos === 'function') window.filtrarProdutos(this.value);
  });
}

function renderizarProdutos(lista, grelha) {
  if (lista.length === 0) {
    grelha.innerHTML = '<div style="text-align: center; padding: var(--esp-4xl) 0; color: var(--cinza-urbano);"><h3 style="font-family: var(--fonte-display); font-size: 2rem; margin-bottom: var(--esp-md);">Nenhum produto encontrado</h3><p>Tenta alterar os filtros ou o termo de pesquisa.</p></div>';
    return;
  }

  grelha.innerHTML = lista.map(function(p) {
    var est = obterEstadoDisponibilidade(p.disponibilidade);
    var img = p.imagem
      ? '<img src="' + p.imagem + '" alt="' + p.nome + '" style="object-position: center 15%;">'
      : '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:var(--cinza-urbano);">Foto em breve</div>';

    return '<a href="produto.html?id=' + p.id + '" class="produto-card">' +
      '<div class="produto-card__img">' + img +
      (p.novidade ? '<span class="produto-card__badge produto-card__badge--novo">Novo</span>' : '') +
      (p.destaque ? '<span class="produto-card__badge" style="left:auto;right:var(--esp-md);background:var(--preto);">Destaque</span>' : '') +
      '</div>' +
      '<div class="produto-card__info">' +
      '<div class="produto-card__cat">' + p.categoria + '</div>' +
      '<h3 class="produto-card__nome">' + p.nome + '</h3>' +
      '<div class="produto-card__preco">' + formatarPreco(p.preco) + '</div>' +
      '<div class="produto-card__estado">' + est.texto + '</div>' +
      '</div></a>';
  }).join('');
}

function renderizarDestaques() {
  var grelha = document.querySelector('#destaquesGrelha');
  if (!grelha) return;
  var destaques = obterProdutosDestaque();
  if (destaques.length === 0) destaques = produtos.slice(0, 4);
  
  grelha.innerHTML = destaques.map(function(p) {
    var img = p.imagem
      ? '<img src="' + p.imagem + '" alt="' + p.nome + '" style="object-position: center 10%;">'
      : '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">Foto em breve</div>';
    
    return '<a href="produto.html?id=' + p.id + '" class="coleccao-item">' +
      '<div style="width:100%;height:100%;">' + img + '</div>' +
      (p.novidade ? '<span class="coleccao-item__badge">Novo</span>' : '') +
      '<div class="coleccao-item__overlay">' +
      '<div class="coleccao-item__nome">' + p.nome + '</div>' +
      '<div class="coleccao-item__preco">' + formatarPreco(p.preco) + '</div>' +
      '</div></a>';
  }).join('');
}

function renderizarCarrossel() {
  var track = document.querySelector('#carrosselTrack');
  if (!track || typeof imagensCarrossel === 'undefined') return;

  // Duplicar imagens para loop infinito contínuo
  var html = '';
  imagensCarrossel.forEach(function(img) {
    html += '<div class="carrossel__item"><img src="' + img.src + '" alt="' + img.alt + '"></div>';
  });

  // Duplicar para efeito de scroll infinito
  track.innerHTML = html + html;
}

function inicializarProdutoDetalhe() {
  var params = new URLSearchParams(window.location.search);
  var id = params.get('id');
  if (!id) return;

  var produto = obterProduto(id);
  if (!produto) return;

  // Imagem principal
  var imgP = document.querySelector('.produto-detalhe__img-principal');
  if (imgP) {
    imgP.innerHTML = produto.imagem
      ? '<img src="' + produto.imagem + '" alt="' + produto.nome + '" style="object-position: center 10%;">'
      : '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:var(--cinza-urbano);">Foto em breve</div>';
  }

  // Miniaturas
  var mini = document.querySelector('.produto-detalhe__miniaturas');
  if (mini && produto.imagensGaleria && produto.imagensGaleria.length) {
    mini.innerHTML = produto.imagensGaleria.map(function(img, i) {
      return '<div class="produto-detalhe__miniatura' + (i===0 ? ' produto-detalhe__miniatura--ativa' : '') + '" onclick="trocarImagem(\'' + img + '\', this)"><img src="' + img + '" alt="" style="object-position: center 10%;"></div>';
    }).join('');
  }

  // Info
  var el;
  el = document.querySelector('.produto-detalhe__ref'); if (el) el.textContent = 'REF: ' + produto.referencia;
  el = document.querySelector('.produto-detalhe__nome'); if (el) el.textContent = produto.nome;
  el = document.querySelector('.produto-detalhe__preco'); if (el) el.textContent = formatarPreco(produto.preco);
  el = document.querySelector('.produto-detalhe__desc'); if (el) el.textContent = produto.descricao;

  // Tamanhos
  var elT = document.querySelector('.produto-detalhe__tamanhos');
  if (elT && produto.tamanhos) {
    elT.innerHTML = produto.tamanhos.map(function(t, i) {
      return '<button class="produto-detalhe__tamanho' + (i===0 ? ' produto-detalhe__tamanho--sel' : '') + '" onclick="selTamanho(this)">' + t + '</button>';
    }).join('');
  }

  // Cores
  var elC = document.querySelector('.produto-detalhe__cores');
  if (elC && produto.cores) {
    elC.innerHTML = produto.cores.map(function(c, i) {
      var hex = obterCorHex(c);
      return '<button class="produto-detalhe__cor' + (i===0 ? ' produto-detalhe__cor--sel' : '') + '" style="background:' + hex + '" title="' + c + '" onclick="selCor(this)"></button>';
    }).join('');
  }

  // Botão WhatsApp
  var btn = document.getElementById('btnWhatsApp');
  if (btn && contactosInfo.whatsapp) {
    btn.href = linkWhatsApp(mensagemWhatsAppProduto(produto));
    btn.style.display = 'inline-flex';
  }
}

window.trocarImagem = function(src, el) {
  var principal = document.querySelector('.produto-detalhe__img-principal');
  if (principal) {
    principal.innerHTML = '<img src="' + src + '" alt="" style="object-position: center 10%;">';
  }
  document.querySelectorAll('.produto-detalhe__miniatura').forEach(function(m) {
    m.classList.remove('produto-detalhe__miniatura--ativa');
  });
  el.classList.add('produto-detalhe__miniatura--ativa');
};

window.selTamanho = function(el) {
  el.parentElement.querySelectorAll('.produto-detalhe__tamanho').forEach(function(t) { t.classList.remove('produto-detalhe__tamanho--sel'); });
  el.classList.add('produto-detalhe__tamanho--sel');
};

window.selCor = function(el) {
  el.parentElement.querySelectorAll('.produto-detalhe__cor').forEach(function(c) { c.classList.remove('produto-detalhe__cor--sel'); });
  el.classList.add('produto-detalhe__cor--sel');
};

function obterCorHex(c) {
  var m = { 'Preto': '#000000', 'Branco': '#FFFFFF', 'Cinzento': '#8A8A8A', 'Bege': '#C9A96E', 'Verde': '#4A6741', 'Vermelho': '#BB0B0C', 'Azul': '#2A3A5C', 'Castanho': '#6F4E37' };
  return m[c] || '#8A8A8A';
}
