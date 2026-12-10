// ===== Foto ampliada com zoom =====
// Pinça (2 dedos), toque duplo, arrastar, roda do mouse e botões +/-

const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');
const closeModal = document.querySelector('.close-modal');
const zoomStage = document.getElementById('zoomStage');
const zoomInBtn = document.getElementById('zoom-in');
const zoomOutBtn = document.getElementById('zoom-out');
const zoomResetBtn = document.getElementById('zoom-reset');
const MAX_ZOOM = 5;

let zScale = 1, zTx = 0, zTy = 0;
const pointers = new Map();
let pinchStartDist = 0, pinchStartScale = 1;
let panStart = null, downInfo = null;
let lastTap = { t: 0, x: 0, y: 0 };

function applyZoom() {
    modalImg.style.transform = `translate(${zTx}px, ${zTy}px) scale(${zScale})`;
    zoomResetBtn.textContent = Math.round(zScale * 100) + '%';
    zoomStage.classList.toggle('zoomed', zScale > 1);
}

function clampPan() {
    const maxX = Math.max(0, (modalImg.clientWidth * zScale - zoomStage.clientWidth) / 2);
    const maxY = Math.max(0, (modalImg.clientHeight * zScale - zoomStage.clientHeight) / 2);
    zTx = Math.min(maxX, Math.max(-maxX, zTx));
    zTy = Math.min(maxY, Math.max(-maxY, zTy));
}

// Amplia mantendo o ponto (cx, cy) da tela parado sob o dedo/mouse
function zoomAt(newScale, cx, cy) {
    newScale = Math.min(MAX_ZOOM, Math.max(1, newScale));
    const r = zoomStage.getBoundingClientRect();
    const px = cx - (r.left + r.width / 2);
    const py = cy - (r.top + r.height / 2);
    zTx = px - (px - zTx) * (newScale / zScale);
    zTy = py - (py - zTy) * (newScale / zScale);
    zScale = newScale;
    if (zScale === 1) { zTx = 0; zTy = 0; }
    clampPan();
    applyZoom();
}

function resetZoom() { zScale = 1; zTx = 0; zTy = 0; applyZoom(); }

function openImageModal(src) {
    resetZoom();
    modalImg.src = src;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeImageModal() {
    modal.style.display = 'none';
    document.body.style.overflow = '';
    pointers.clear();
    panStart = null;
    downInfo = null;
}

function stageCenter() {
    const r = zoomStage.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height / 2];
}

zoomStage.addEventListener('pointerdown', e => {
    zoomStage.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
        downInfo = { x: e.clientX, y: e.clientY, t: Date.now(), target: e.target, moved: false };
        panStart = { x: e.clientX, y: e.clientY, tx: zTx, ty: zTy };
    } else if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        pinchStartDist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
        pinchStartScale = zScale;
        downInfo = null;
        panStart = null;
    }
});

zoomStage.addEventListener('pointermove', e => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        zoomAt(pinchStartScale * dist / pinchStartDist, (a.x + b.x) / 2, (a.y + b.y) / 2);
    } else if (pointers.size === 1 && panStart) {
        const dx = e.clientX - panStart.x;
        const dy = e.clientY - panStart.y;
        if (downInfo && Math.hypot(dx, dy) > 8) downInfo.moved = true;
        if (zScale > 1) {
            zTx = panStart.tx + dx;
            zTy = panStart.ty + dy;
            clampPan();
            applyZoom();
        }
    }
});

function endPointer(e) {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);

    if (pointers.size === 1) {
        // sobrou 1 dedo depois da pinça: continua arrastando a partir dele
        const [p] = [...pointers.values()];
        panStart = { x: p.x, y: p.y, tx: zTx, ty: zTy };
        downInfo = null;
        return;
    }
    if (pointers.size === 0) {
        const d = downInfo;
        downInfo = null;
        panStart = null;
        if (e.type === 'pointerup' && d && !d.moved && Date.now() - d.t < 300) {
            const now = Date.now();
            if (now - lastTap.t < 300 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30) {
                // toque duplo: alterna entre normal e 2,5x
                zoomAt(zScale > 1 ? 1 : 2.5, e.clientX, e.clientY);
                lastTap.t = 0;
            } else {
                lastTap = { t: now, x: e.clientX, y: e.clientY };
                // toque no fundo preto (fora da foto) fecha
                if (d.target === zoomStage && zScale === 1) closeImageModal();
            }
        }
    }
}
zoomStage.addEventListener('pointerup', endPointer);
zoomStage.addEventListener('pointercancel', endPointer);

zoomStage.addEventListener('wheel', e => {
    e.preventDefault();
    zoomAt(zScale * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY);
}, { passive: false });

// Evita o zoom da página inteira no iOS enquanto a foto está aberta
zoomStage.addEventListener('gesturestart', e => e.preventDefault());

zoomInBtn.addEventListener('click', () => zoomAt(zScale * 1.5, ...stageCenter()));
zoomOutBtn.addEventListener('click', () => zoomAt(zScale / 1.5, ...stageCenter()));
zoomResetBtn.addEventListener('click', resetZoom);
closeModal.addEventListener('click', closeImageModal);