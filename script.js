  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('nav-menu').querySelector('ul');

  toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
  });
const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nome = form.querySelector('input[type="text"]').value;
  const telefone = form.querySelector('input[type="tel"]').value;
  const itens = form.querySelector('textarea').value;
  const horario = form.querySelector('input[type="time"]').value;

  const mensagem = `Olá, sou ${nome}. Meu pedido é: ${itens}. Retirada às ${horario}. Tel: ${telefone}`;
  const url = `https://wa.me/5583996905158?text=${encodeURIComponent(mensagem)}`;
  window.open(url, '_blank');
});

