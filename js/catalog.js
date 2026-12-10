// ===== Catálogo: cards de produtos, categorias e navegação =====

const navMenu = document.querySelector('nav ul');
const navLinks = document.querySelectorAll('.nav-link');
const footerLinks = document.querySelectorAll('footer [data-category]');
const productsContainer = document.getElementById('products-container');
const productsTitle = document.getElementById('products-title');
const verMaisContainer = document.getElementById('ver-mais-container');
const verMaisBtn = document.getElementById('ver-mais-btn');

let currentCategory = 'all';
let showingInitialProducts = true;

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-category', product.category);

    const badgeHTML = product.badge ? `<div class="product-badge">${product.badge}</div>` : '';

    card.innerHTML = `
        <div class="product-image">
            <img src="${ik(product.image, 500)}" alt="${product.name}"
                 onerror="this.onerror=null; this.src='https://via.placeholder.com/300x400/ffffff/666666?text=Imagem+Indisponível'"
                 loading="lazy">
            ${badgeHTML}
        </div>
        <div class="product-info">
            <h3>${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">${product.price}</div>
            <div class="product-actions">
                <button class="buy-btn">Adicionar ao carrinho</button>
            </div>
        </div>
    `;

    // Tocar na foto abre a versão ampliada (zoom.js)
    const img = card.querySelector('.product-image img');
    img.addEventListener('click', function () {
        if (!this.src.includes('placeholder')) {
            openImageModal(ik(product.image, 1800));
        }
    });

    // Botão de adicionar ao carrinho (cart.js)
    card.querySelector('.buy-btn').addEventListener('click', () => addToCart(product));
    return card;
}

// Início: 4 produtos de cada categoria
function showInitialProducts() {
    productsContainer.innerHTML = '';
    currentCategory = 'all';
    showingInitialProducts = true;

    const byCategory = {};
    products.forEach(p => { (byCategory[p.category] = byCategory[p.category] || []).push(p); });
    Object.keys(byCategory).forEach(cat => {
        byCategory[cat].slice(0, 4).forEach(p => productsContainer.appendChild(createProductCard(p)));
    });

    verMaisContainer.style.display = 'block';
    productsTitle.textContent = 'Produtos em Destaque';
}

// Categoria: todos os produtos dela
function showAllProducts(category) {
    productsContainer.innerHTML = '';
    currentCategory = category;
    showingInitialProducts = false;

    products.filter(p => p.category === category)
        .forEach(p => productsContainer.appendChild(createProductCard(p)));

    verMaisContainer.style.display = 'none';
    productsTitle.textContent = CATEGORY_NAMES[category] || 'Nossos Produtos';
}

function handleCategoryClick(e, link) {
    e.preventDefault();
    navMenu.classList.remove('show');
    const category = link.getAttribute('data-category');
    if (category === 'all') showInitialProducts();
    else showAllProducts(category);
    document.querySelector('.products').scrollIntoView({ behavior: 'smooth' });
}

navLinks.forEach(link => link.addEventListener('click', e => handleCategoryClick(e, link)));
footerLinks.forEach(link => link.addEventListener('click', e => handleCategoryClick(e, link)));
verMaisBtn.addEventListener('click', () => { if (showingInitialProducts) showAllProducts('cordao'); });