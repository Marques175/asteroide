{
  const botao = document.querySelector('.menu-botao'), menu = document.querySelector('.menu');
  const mq = matchMedia('(max-width: 760px)');
  const ajustar = () => { menu.hidden = mq.matches; botao.setAttribute('aria-expanded', 'false'); };
  ajustar(); mq.addEventListener('change', ajustar);
  botao.addEventListener('click', () => { menu.hidden = !menu.hidden; botao.setAttribute('aria-expanded', String(!menu.hidden)); });
}
{
  // No celular, fecha o menu depois de escolher uma seção.
  const menu = document.querySelector('.menu');
  menu.addEventListener('click', (ev) => {
    if (ev.target.closest('a') && matchMedia('(max-width: 760px)').matches) {
      menu.hidden = true;
      document.querySelector('.menu-botao').setAttribute('aria-expanded', 'false');
    }
  });
}
