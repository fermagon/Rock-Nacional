const CHAVE_FAVORITOS = 'rock_nacional_favoritos';

let todasAsBandas = [];
let favoritos = carregarFavoritos();

const listaBandasEl = document.getElementById('lista-bandas');
const templateBanda = document.getElementById('template-banda');
const buscaInput = document.getElementById('busca-texto');
const categoriaSelect = document.getElementById('filtro-categoria');
const ordenacaoSelect = document.getElementById('ordenacao');
const apenasFavoritosCheck = document.getElementById('apenas-favoritos');
const resumoDadosEl = document.getElementById('resumo-dados');
const contadorEl = document.getElementById('contador-resultados');
const erroEl = document.getElementById('mensagem-erro');
const vazioEl = document.getElementById('mensagem-vazia');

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

async function iniciarCatalogo() {
    try {
        const resposta = await fetch('dados.json');
        if (!resposta.ok) {
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }
        todasAsBandas = await resposta.json();
        popularCategorias(todasAsBandas);
        atualizarTela();
    } catch (erro) {
        erroEl.textContent = 'Ops! Não foi possível carregar o catálogo de bandas no momento. Tente recarregar a página.';
        erroEl.hidden = false;
        resumoDadosEl.textContent = '';
    }
}

function popularCategorias(bandas) {
    const categoriasUnicas = [...new Set(bandas.map(b => b.categoria))].sort();
    categoriasUnicas.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        categoriaSelect.appendChild(option);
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

        fragmento.appendChild(clone);
    });

    listaBandasEl.appendChild(fragmento);
}

function atualizarTela() {
    const termo = buscaInput.value.trim().toLowerCase();
    const categoria = categoriaSelect.value;
    const ordem = ordenacaoSelect.value;
    const soFavoritos = apenasFavoritosCheck.checked;

    let resultado = todasAsBandas.filter(banda => {
        const bateTexto = banda.nome.toLowerCase().includes(termo) ||
                          banda.origem.cidade.toLowerCase().includes(termo) ||
                          banda.tags.some(t => t.toLowerCase().includes(termo));
        const bateCategoria = categoria === 'todas' || banda.categoria === categoria;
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
categoriaSelect.addEventListener('change', atualizarTela);
ordenacaoSelect.addEventListener('change', atualizarTela);
apenasFavoritosCheck.addEventListener('change', atualizarTela);

iniciarCatalogo();
