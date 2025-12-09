// =============================
// JavaScript – Navegação entre páginas
// Projeto acadêmico individual
// =============================

// Seleciona links do menu e seções
const links = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section');

// Função responsável por exibir a página selecionada
function showPage(pageId){
  sections.forEach(section => {
    section.hidden = section.id !== pageId;
  });

  links.forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageId);
  });
}

// Evento de clique no menu
links.forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    showPage(link.dataset.page);
  });
});

// Inicializa sempre na página inicial
showPage('home');

// Atualiza automaticamente o ano no rodapé
document.getElementById('year').textContent = new Date().getFullYear();
