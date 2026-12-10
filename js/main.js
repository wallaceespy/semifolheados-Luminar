// ===== Inicialização do site (carrega por último) =====

// Menu do celular (☰)
document.querySelector('.mobile-menu').addEventListener('click', () => {
    document.querySelector('nav ul').classList.toggle('show');
});

// Tecla Esc fecha a foto ampliada e o carrinho
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeImageModal(); closeCart(); }
});

// Otimiza as fotos do carrossel pelo ImageKit (se estiver configurado em config.js)
if (IMAGEKIT_URL_ENDPOINT) {
    document.querySelectorAll('.slide img').forEach(img => {
        img.src = ik(decodeURI(img.getAttribute('src')), 1400);
    });
}

// Desenha o carrinho e os produtos na tela
renderCart();
showInitialProducts();