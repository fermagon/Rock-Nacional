const formContato = document.getElementById('form-contato');
const statusFormulario = document.getElementById('status-formulario');

const campos = [
  {
    input: document.getElementById('nome'),
    erroEl: document.getElementById('erro-nome'),
    mensagens: {
      valueMissing: 'Por favor, informe o seu nome.',
      tooShort: 'O nome deve ter pelo menos 3 caracteres.'
    }
  },
  {
    input: document.getElementById('email'),
    erroEl: document.getElementById('erro-email'),
    mensagens: {
      valueMissing: 'Por favor, informe o seu e-mail.',
      typeMismatch: 'Digite um endereço de e-mail válido (ex: nome@dominio.com).'
    }
  },
  {
    input: document.getElementById('assunto'),
    erroEl: document.getElementById('erro-assunto'),
    mensagens: {
      valueMissing: 'Selecione um assunto para a mensagem.'
    }
  },
  {
    input: document.getElementById('ano-banda'),
    erroEl: document.getElementById('erro-ano'),
    mensagens: {
      rangeUnderflow: 'O ano deve ser igual ou superior a 1950.',
      rangeOverflow: 'O ano não pode ser maior que 2026.',
      badInput: 'Digite um ano válido em números.'
    }
  },
  {
    input: document.getElementById('cep'),
    erroEl: document.getElementById('erro-cep'),
    mensagens: {
      patternMismatch: 'Use o formato 00000-000 (ex: 38010-000).'
    }
  },
  {
    input: document.getElementById('mensagem'),
    erroEl: document.getElementById('erro-mensagem'),
    mensagens: {
      valueMissing: 'Por favor, escreva sua mensagem.',
      tooShort: 'A mensagem deve ter no mínimo 10 caracteres.'
    }
  }
];

function validarCampo(item) {
  const { input, erroEl, mensagens } = item;
  const validade = input.validity;

  if (validade.valid) {
    input.removeAttribute('aria-invalid');
    erroEl.textContent = '';
    return true;
  }

  input.setAttribute('aria-invalid', 'true');

  if (validade.valueMissing) erroEl.textContent = mensagens.valueMissing;
  else if (validade.tooShort) erroEl.textContent = mensagens.tooShort;
  else if (validade.typeMismatch) erroEl.textContent = mensagens.typeMismatch;
  else if (validade.patternMismatch) erroEl.textContent = mensagens.patternMismatch;
  else if (validade.rangeUnderflow) erroEl.textContent = mensagens.rangeUnderflow;
  else if (validade.rangeOverflow) erroEl.textContent = mensagens.rangeOverflow;
  else erroEl.textContent = 'Preencha este campo corretamente.';

  return false;
}

campos.forEach(item => {
  item.input.addEventListener('blur', () => validarCampo(item));
  item.input.addEventListener('input', () => {
    if (item.input.getAttribute('aria-invalid') === 'true') {
      validarCampo(item);
    }
  });
});

formContato.addEventListener('submit', (e) => {
  e.preventDefault();
  statusFormulario.hidden = true;

  let formularioValido = true;
  let primeiroInvalido = null;

  campos.forEach(item => {
    const ok = validarCampo(item);
    if (!ok) {
      formularioValido = false;
      if (!primeiroInvalido) primeiroInvalido = item.input;
    }
  });

  if (!formularioValido) {
    primeiroInvalido.focus();
    return;
  }

  const nomeUsuario = document.getElementById('nome').value.trim();
  statusFormulario.textContent = `Valeu, ${nomeUsuario}! Sua mensagem foi enviada com sucesso.`;
  statusFormulario.hidden = false;
  formContato.reset();
});
