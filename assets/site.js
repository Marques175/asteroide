// Menu em telas estreitas
(() => {
  const botao = document.querySelector('.menu-botao');
  const menu = document.getElementById('menu-principal');
  if (!botao || !menu) return;

  const estreito = () => window.matchMedia('(max-width: 760px)').matches;
  const ajustar = () => {
    if (estreito()) {
      menu.hidden = botao.getAttribute('aria-expanded') !== 'true';
    } else {
      menu.hidden = false;
    }
  };

  botao.addEventListener('click', () => {
    const aberto = botao.getAttribute('aria-expanded') === 'true';
    botao.setAttribute('aria-expanded', String(!aberto));
    ajustar();
  });

  document.addEventListener('click', (e) => {
    if (!estreito()) return;
    if (botao.contains(e.target)) return;
    botao.setAttribute('aria-expanded', 'false');
    ajustar();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && botao.getAttribute('aria-expanded') === 'true') {
      botao.setAttribute('aria-expanded', 'false');
      ajustar();
      botao.focus();
    }
  });

  window.addEventListener('resize', ajustar);
  ajustar();
})();

// Galeria em tela cheia
(() => {
  const galerias = document.querySelectorAll('[data-galeria]');
  if (!galerias.length) return;

  const dialogo = document.createElement('dialog');
  dialogo.className = 'lente';
  dialogo.innerHTML = `
    <img alt="">
    <div class="controles">
      <button type="button" data-anterior>Anterior</button>
      <span class="passo" aria-live="polite"></span>
      <button type="button" data-proxima>Próxima</button>
      <button type="button" data-fechar>Fechar</button>
    </div>`;
  document.body.appendChild(dialogo);

  const img = dialogo.querySelector('img');
  const passo = dialogo.querySelector('.passo');
  let itens = [];
  let indice = 0;

  function mostrar(i) {
    if (!itens.length) return;
    indice = (i + itens.length) % itens.length;
    const alvo = itens[indice];
    img.src = alvo.dataset.cheia || alvo.src;
    img.alt = alvo.alt || '';
    passo.textContent = `${indice + 1} de ${itens.length}`;
  }

  for (const galeria of galerias) {
    galeria.addEventListener('click', (e) => {
      const botao = e.target.closest('button[data-item]');
      if (!botao) return;
      itens = [...galeria.querySelectorAll('button[data-item] img')];
      mostrar(itens.indexOf(botao.querySelector('img')));
      dialogo.showModal();
    });
  }

  dialogo.querySelector('[data-anterior]').addEventListener('click', () => mostrar(indice - 1));
  dialogo.querySelector('[data-proxima]').addEventListener('click', () => mostrar(indice + 1));
  dialogo.querySelector('[data-fechar]').addEventListener('click', () => dialogo.close());
  dialogo.addEventListener('click', (e) => { if (e.target === dialogo) dialogo.close(); });
  dialogo.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); mostrar(indice + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); mostrar(indice - 1); }
  });
})();
