// ===== Configurações e funções de apoio (usadas por todos os outros arquivos) =====

// Número do WhatsApp que recebe os pedidos (com 55 + DDD)
const WHATSAPP_NUMBER = '5521989519259';

// Cole aqui o "URL endpoint" do seu ImageKit (painel ImageKit > Developer options).
// Exemplo: 'https://ik.imagekit.io/seu_id'
// IMPORTANTE: as fotos do products.js e do carrossel estão escritas só com o NOME do arquivo.
// Por isso, este campo PRECISA estar preenchido e as fotos precisam estar no ImageKit (na raiz, com o mesmo nome).
const IMAGEKIT_URL_ENDPOINT = '';

// Nomes das categorias (usados no título da página e na mensagem do WhatsApp)
const CATEGORY_NAMES = {
    cordao: 'Cordões',
    brinco: 'Brincos',
    pulseira: 'Pulseiras',
    anel: 'Anéis'
};

// Monta a URL otimizada: redimensiona (w), comprime (q) e escolhe o melhor formato (f-auto: WebP/AVIF)
// Aceita 3 formas de escrever a foto no products.js (campo image):
//   1) "brinco minimalista.jpeg"                       -> usa o IMAGEKIT_URL_ENDPOINT + o nome do arquivo
//   2) "https://ik.imagekit.io/seu_id/foto.jpeg"       -> link completo copiado do ImageKit
//   3) "/assets/foto.jpeg"                             -> foto da pasta local (sem ImageKit)
function ik(path, width) {
    const p = String(path);
    const tr = '?tr=w-' + width + ',q-75,f-auto';
    if (/^https?:\/\//i.test(p)) {
        // link completo: se for do ImageKit, aplica a otimização; se for de outro site, deixa como está
        return p.includes('ik.imagekit.io') ? p.split('?')[0] + tr : p;
    }
    if (!IMAGEKIT_URL_ENDPOINT) return p;
    const clean = p.replace(/^\//, '');
    return IMAGEKIT_URL_ENDPOINT.replace(/\/$/, '') + '/' + encodeURI(clean) + tr;
}

// "R$ 89,90" ou "R$89,90" -> 89.9
function parsePrice(str) {
    return parseFloat(String(str).replace(/[^\d,]/g, '').replace(',', '.')) || 0;
}

// 89.9 -> "R$ 89,90"
function formatPrice(n) {
    return 'R$ ' + n.toFixed(2).replace('.', ',');
}

// Link completo da foto para ir no pedido do WhatsApp
function absoluteImageUrl(path) {
    if (/^https?:\/\//i.test(String(path))) return ik(path, 800);
    if (IMAGEKIT_URL_ENDPOINT) return ik(path, 800); // link leve e público, funciona mesmo antes de publicar o site
    // Sem ImageKit: precisa do site publicado na internet para o link abrir no WhatsApp
    try { return new URL(encodeURI(path), window.location.href).href; }
    catch (e) { return path; }
}

// Aviso rápido na parte de baixo da tela
const toastEl = document.getElementById('toast');
function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove('show'), 1800);
}