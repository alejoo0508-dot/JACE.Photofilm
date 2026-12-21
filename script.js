const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.photo-card');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
// Filtros por categoría
filterButtons.forEach((btn) => {
btn.addEventListener('click', () => {
filterButtons.forEach((b) => b.classList.remove('active'));
btn.classList.add('active');
const filter = btn.dataset.filter;
cards.forEach((card) => {
const match = filter === 'todas' || card.dataset.category === filter;
card.classList.toggle('hidden', !match);
});
});
});
// Abrir imagen en pantalla completa
cards.forEach((card) => {
card.addEventListener('click', () => {
const img = card.querySelector('img');
const caption = card.querySelector('figcaption');
lightboxImg.src = img.src;
lightboxImg.alt = img.alt;
lightboxCaption.textContent = caption ? caption.textContent : '';
lightbox.classList.add('open');
lightbox.setAttribute('aria-hidden', 'false');
});
});
// Cerrar lightbox
function closeLightbox() {
lightbox.classList.remove('open');
lightbox.setAttribute('aria-hidden', 'true');
lightboxImg.src = '';
}
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
if (e.key === 'Escape') closeLightbox();
});
