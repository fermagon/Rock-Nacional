const CHAVE_TEMA = 'rock_nacional_tema';
const btnTema = document.getElementById('btn-tema');
const htmlEl = document.documentElement;

function aplicarTema(tema) {
  htmlEl.setAttribute('data-tema', tema);
  if (btnTema) {
    btnTema.textContent = tema === 'claro' ? '🌙 Tema Escuro' : '☀️ Tema Claro';
  }
}

const temaSalvo = localStorage.getItem(CHAVE_TEMA) || 'escuro';
aplicarTema(temaSalvo);

if (btnTema) {
  btnTema.addEventListener('click', () => {
    const atual = htmlEl.getAttribute('data-tema');
    const proximo = atual === 'claro' ? 'escuro' : 'claro';
    aplicarTema(proximo);
    localStorage.setItem(CHAVE_TEMA, proximo);
  });
}

const btnMenu = document.getElementById('btn-menu');
const listaMenu = document.getElementById('lista-menu');

function controlarVisibilidadeMenu() {
  if (!btnMenu || !listaMenu) return;

  if (window.innerWidth > 768) {
    btnMenu.hidden = true;
    listaMenu.hidden = false;
  } else {
    btnMenu.hidden = false;
    const aberto = btnMenu.getAttribute('aria-expanded') === 'true';
    listaMenu.hidden = !aberto;
  }
}

if (btnMenu && listaMenu) {
  btnMenu.addEventListener('click', () => {
    const aberto = btnMenu.getAttribute('aria-expanded') === 'true';
    btnMenu.setAttribute('aria-expanded', String(!aberto));
    listaMenu.hidden = aberto;
  });

  window.addEventListener('resize', controlarVisibilidadeMenu);
  controlarVisibilidadeMenu();
}
