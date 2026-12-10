// ===== Carrinho e pedido no WhatsApp =====

const cartBtn = document.getElementById('cart-open');
const cartCount = document.getElementById('cart-count');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const cartClose = document.getElementById('cart-close');
const cartItemsEl = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const clearBtn = document.getElementById('clear-btn');

// Carrega o carrinho salvo no navegador
let cart = [];
try { cart = JSON.parse(localStorage.getItem('lumina_cart')) || []; } catch (e) { cart = []; }

function saveCart() {
    try { localStorage.setItem('lumina_cart', JSON.stringify(cart)); } catch (e) {}
}

function addToCart(product) {
    const existing = cart.find(i => i.id === product.id);
    if (existing) existing.qty += 1;
    else cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        qty: 1
    });
    saveCart();
    renderCart();
    cartBtn.classList.remove('bump');
    void cartBtn.offsetWidth;
    cartBtn.classList.add('bump');
    showToast('✓ Adicionado ao carrinho');
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
    saveCart();
    renderCart();
}

function removeItem(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    renderCart();
}

function renderCart() {
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    const total = cart.reduce((s, i) => s + parsePrice(i.price) * i.qty, 0);
    cartCount.textContent = totalQty;
    cartTotalEl.textContent = formatPrice(total);
    checkoutBtn.disabled = cart.length === 0;

    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p class="cart-empty">Seu carrinho está vazio 💛<br>Adicione peças para começar.</p>';
        return;
    }

    cartItemsEl.innerHTML = '';
    cart.forEach(item => {
        const row = document.createElement('div');
        row.className = 'cart-item';
        row.innerHTML = `
            <img src="${ik(item.image, 150)}" alt="${item.name}">
            <div class="ci-info">
                <div class="ci-name">${item.name}</div>
                <div class="ci-price">${item.price}</div>
                <div class="qty">
                    <button data-act="minus" aria-label="Diminuir">−</button>
                    <span>${item.qty}</span>
                    <button data-act="plus" aria-label="Aumentar">+</button>
                </div>
            </div>
            <button class="ci-remove" aria-label="Remover">🗑</button>
        `;
        row.querySelector('[data-act="minus"]').addEventListener('click', () => changeQty(item.id, -1));
        row.querySelector('[data-act="plus"]').addEventListener('click', () => changeQty(item.id, 1));
        row.querySelector('.ci-remove').addEventListener('click', () => removeItem(item.id));
        cartItemsEl.appendChild(row);
    });
}

function openCart() {
    toastEl.classList.remove('show'); // esconde o aviso para não cobrir o botão do WhatsApp
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('open');
}
function closeCart() { cartDrawer.classList.remove('open'); cartOverlay.classList.remove('open'); }

// Monta a mensagem do pedido e abre o WhatsApp
function checkout() {
    if (cart.length === 0) return;
    let msg = 'Olá! Gostaria de fazer o seguinte pedido:\n\n';
    let total = 0;
    cart.forEach((item, idx) => {
        const sub = parsePrice(item.price) * item.qty;
        total += sub;
        msg += `*${idx + 1}. ${item.name}*\n`;
        msg += `Categoria: ${CATEGORY_NAMES[item.category] || 'Outros'}\n`;
        msg += `Qtd: ${item.qty} x ${item.price} = ${formatPrice(sub)}\n`;
        msg += `Foto: ${absoluteImageUrl(item.image)}\n\n`;
    });
    msg += `*Total: ${formatPrice(total)}*`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
checkoutBtn.addEventListener('click', checkout);
clearBtn.addEventListener('click', () => {
    if (cart.length && confirm('Esvaziar o carrinho?')) {
        cart = [];
        saveCart();
        renderCart();
    }
});