const CHAVE_FAVORITOS = 'rock_nacional_favoritos';

let todasAsBandas = [];
let favoritos = carregarFavoritos();
let categoriaAtiva = 'todas';

const listaBandasEl = document.getElementById('lista-bandas');
const templateBanda = document.getElementById('template-banda');
const buscaInput = document.getElementById('busca-texto');
const filtrosContainer = document.getElementById('filtros-categoria');
const ordenacaoSelect = document.getElementById('ordenacao');
const apenasFavoritosCheck = document.getElementById('apenas-favoritos');
const resumoDadosEl = document.getElementById('resumo-dados');
const contadorEl = document.getElementById('contador-resultados');
const erroEl = document.getElementById('mensagem-erro');
const vazioEl = document.getElementById('mensagem-vazia');

const modalDetalhe = document.getElementById('modal-detalhe');
const modalTitulo = document.getElementById('modal-titulo');
const modalImg = document.getElementById('modal-img');
const modalMeta = document.getElementById('modal-meta');
const modalDesc = document.getElementById('modal-desc');
const btnFecharModal = document.getElementById('btn-fechar-modal');

function carregarFavoritos() {
  try {
    const salvos = localStorage.getItem(CHAVE_FAVORITOS);
    return salvos ? JSON.parse(salvos) : [];
  } catch {
    return [];
  }
}

function salvarFavoritos() {
  localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(favoritos));
}

function alternarFavorito(id) {
  if (favoritos.includes(id)) {
    favoritos = favoritos.filter(favId => favId !== id);
  } else {
    favoritos.push(id);
  }
  salvarFavoritos();
  atualizarTela();
}

function abrirDetalhes(banda) {
  modalTitulo.textContent = banda.nome;
  modalMeta.textContent = `${banda.categoria} • ${banda.origem.cidade}/${banda.origem.estado} (${banda.anoFormacao})`;
  modalDesc.textContent = banda.descricao;
  modalImg.setAttribute('src', banda.imagem);
  modalImg.setAttribute('alt', `Foto promocional da banda ${banda.nome}`);
  modalDetalhe.showModal();
}

btnFecharModal.addEventListener('click', () => modalDetalhe.close());
modalDetalhe.addEventListener('click', (e) => {
  if (e.target === modalDetalhe) modalDetalhe.close();
});

async function iniciarCatalogo() {
  try {
    const resposta = await fetch('dados.json');
    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }
    todasAsBandas = await resposta.json();
    popularBotoesCategoria(todasAsBandas);
    atualizarTela();
  } catch (erro) {
    erroEl.textContent = 'Ops! Não foi possível carregar o catálogo de bandas no momento. Abra usando um servidor local (Live Server).';
    erroEl.hidden = false;
    vazioEl.hidden = true;
    resumoDadosEl.textContent = '';
  }
}

function popularBotoesCategoria(bandas) {
  const categoriasUnicas = [...new Set(bandas.map(b => b.categoria))].sort();
  categoriasUnicas.forEach(cat => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-filtro';
    btn.dataset.categoria = cat;
    btn.setAttribute('aria-pressed', 'false');
    btn.textContent = cat;
    filtrosContainer.appendChild(btn);
  });

  filtrosContainer.addEventListener('click', (e) => {
    const botao = e.target.closest('.btn-filtro');
    if (!botao) return;

    filtrosContainer.querySelectorAll('.btn-filtro').forEach(b => {
      b.classList.remove('ativa');
      b.setAttribute('aria-pressed', 'false');
    });

    botao.classList.add('ativa');
    botao.setAttribute('aria-pressed', 'true');
    categoriaAtiva = botao.dataset.categoria;
    atualizarTela();
  });
}

function atualizarResumo(bandasFiltradas) {
  if (bandasFiltradas.length === 0) {
    resumoDadosEl.textContent = 'Total: 0 bandas | Média de formação: - | Mais antiga: - | Mais recente: -';
    return;
  }

  const estatisticas = bandasFiltradas.reduce((acc, banda) => {
    acc.total += 1;
    acc.somaAnos += banda.anoFormacao;
    if (banda.anoFormacao < acc.maisAntiga) acc.maisAntiga = banda.anoFormacao;
    if (banda.anoFormacao > acc.maisRecente) acc.maisRecente = banda.anoFormacao;
    return acc;
  }, {
    total: 0,
    somaAnos: 0,
    maisAntiga: Infinity,
    maisRecente: -Infinity
  });

  const mediaAno = Math.round(estatisticas.somaAnos / estatisticas.total);
  resumoDadosEl.textContent = `Exibindo: ${estatisticas.total} banda(s) | Ano médio de formação: ${mediaAno} | Mais antiga: ${estatisticas.maisAntiga} | Mais recente: ${estatisticas.maisRecente}`;
}

function renderizarBandas(bandas) {
  listaBandasEl.replaceChildren();

  if (bandas.length === 0) {
    vazioEl.hidden = false;
    contadorEl.textContent = '0 bandas encontradas.';
    return;
  }

  vazioEl.hidden = true;
  contadorEl.textContent = `${bandas.length} ${bandas.length === 1 ? 'banda encontrada' : 'bandas encontradas'}.`;

  const fragmento = document.createDocumentFragment();

  bandas.forEach(banda => {
    const clone = templateBanda.content.cloneNode(true);
    const article = clone.querySelector('.card-banda');
    article.dataset.id = banda.id;
    article.dataset.categoria = banda.categoria;
    article.dataset.ano = banda.anoFormacao;

    const isFav = favoritos.includes(banda.id);

    clone.querySelector('.banda-nome').textContent = banda.nome;

    const btnFav = clone.querySelector('.btn-favorito');
    btnFav.textContent = isFav ? '★ Favorita' : '☆ Favoritar';
    btnFav.setAttribute('aria-pressed', String(isFav));
    if (isFav) btnFav.classList.add('ativo');
    btnFav.addEventListener('click', () => alternarFavorito(banda.id));

    clone.querySelector('.banda-categoria').textContent = banda.categoria;
    clone.querySelector('.banda-info').textContent = `Origem: ${banda.origem.cidade} - ${banda.origem.estado} • Formada em ${banda.anoFormacao}`;
    clone.querySelector('.banda-status').textContent = banda.emAtividade ? 'Status: Em atividade' : 'Status: Encerrada';

    const ulTags = clone.querySelector('.banda-tags');
    banda.tags.forEach(tag => {
      const li = document.createElement('li');
      li.textContent = `#${tag}`;
      ulTags.appendChild(li);
    });

    const btnDetalhes = clone.querySelector('.btn-detalhes');
    btnDetalhes.addEventListener('click', () => abrirDetalhes(banda));

    fragmento.appendChild(clone);
  });

  listaBandasEl.appendChild(fragmento);
}

function atualizarTela() {
  const termo = buscaInput.value.trim().toLowerCase();
  const ordem = ordenacaoSelect.value;
  const soFavoritos = apenasFavoritosCheck.checked;

  let resultado = todasAsBandas.filter(banda => {
    const bateTexto = banda.nome.toLowerCase().includes(termo) ||
                      banda.origem.cidade.toLowerCase().includes(termo) ||
                      banda.tags.some(t => t.toLowerCase().includes(termo));
    const bateCategoria = categoriaAtiva === 'todas' || banda.categoria === categoriaAtiva;
    const bateFavorito = !soFavoritos || favoritos.includes(banda.id);

    return bateTexto && bateCategoria && bateFavorito;
  });

  resultado.sort((a, b) => {
    if (ordem === 'nome-asc') return a.nome.localeCompare(b.nome);
    if (ordem === 'nome-desc') return b.nome.localeCompare(a.nome);
    if (ordem === 'ano-asc') return a.anoFormacao - b.anoFormacao;
    if (ordem === 'ano-desc') return b.anoFormacao - a.anoFormacao;
    return 0;
  });

  atualizarResumo(resultado);
  renderizarBandas(resultado);
}

buscaInput.addEventListener('input', atualizarTela);
ordenacaoSelect.addEventListener('change', atualizarTela);
apenasFavoritosCheck.addEventListener('change', atualizarTela);

iniciarCatalogo();
