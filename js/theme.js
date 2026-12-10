// ===== Tema claro / escuro =====
const themeBtn = document.getElementById('theme-toggle');

function applyTheme(theme, save) {
    document.documentElement.setAttribute('data-theme', theme);
    themeBtn.innerHTML = theme === 'dark'
        ? '<span>☀️</span><span class="theme-label">Claro</span>'
        : '<span>🌙</span><span class="theme-label">Escuro</span>';
    themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro');
    if (save) { try { localStorage.setItem('lumina_theme', theme); } catch (e) {} }
}

themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
});

// O tema inicial já foi definido por um pequeno script no <head> do index.html
applyTheme(document.documentElement.getAttribute('data-theme') || 'light', false);