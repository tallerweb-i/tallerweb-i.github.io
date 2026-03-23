document.addEventListener('DOMContentLoaded', () => {
  // 1. --- Navbar Burger (Menú móvil) ---
  const $navbarBurgers = Array.prototype.slice.call(document.querySelectorAll('.navbar-burger'), 0);
  $navbarBurgers.forEach( el => {
    el.addEventListener('click', (event) => {
      event.preventDefault();
      const targetId = el.dataset.target;
      const $target = document.getElementById(targetId);
      if ($target) {
        el.classList.toggle('is-active');
        $target.classList.toggle('is-active');
      }
    });
  });

  // 2. --- Theme Toggle Logic ---
  const htmlElement = document.documentElement;
  const toggleDesktop = document.getElementById('theme-toggle');
  const toggleMobile = document.getElementById('theme-toggle-mobile');
  
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  let currentTheme = savedTheme || (prefersDark ? 'dark' : 'light');

  function applyTheme(theme) {
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    const icon = theme === 'dark' ? '☀️' : '🌙';
    if (toggleDesktop) {
        const iconSpan = toggleDesktop.querySelector('.icon');
        if (iconSpan) iconSpan.textContent = icon;
    }
    if (toggleMobile) {
        const iconSpan = toggleMobile.querySelector('.icon');
        if (iconSpan) iconSpan.textContent = icon;
    }
  }

  // Aplicar tema inicial
  applyTheme(currentTheme);

  // Eventos de clic para los botones de tema
  const toggles = [toggleDesktop, toggleMobile];
  toggles.forEach(btn => {
    if (btn) {
      btn.addEventListener('click', (event) => {
        event.preventDefault(); // Evitar comportamientos predeterminados que RoboForm podría malinterpretar
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(currentTheme);
      });
    }
  });
});
