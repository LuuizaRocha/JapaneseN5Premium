// Marca link ativo do navbar
window.Router = {
  init(){
    const path = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.navbar-link').forEach(l => {
      const href = l.getAttribute('href');
      if(href === path) l.classList.add('active');
    });
    // toggle mobile
    const toggle = document.querySelector('.mobile-toggle');
    const links = document.querySelector('.navbar-links');
    if(toggle && links){
      toggle.addEventListener('click', ()=> links.classList.toggle('open'));
    }
  }
};
