// Lós Pinturas — interações do site
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(opened));
  menuButton.setAttribute('aria-label', opened ? 'Fechar menu' : 'Abrir menu');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

// Ano automático no rodapé
document.getElementById('year').textContent = new Date().getFullYear();

// Filtro da galeria
const filterButtons = document.querySelectorAll('.filter-button');
const galleryItems = document.querySelectorAll('.gallery-item');
const galleryTrack = document.getElementById('gallery-grid');
document.querySelector('.gallery-prev').addEventListener('click', () => {
  galleryTrack.scrollBy({ left: -galleryTrack.clientWidth * 0.8, behavior: 'smooth' });
});
document.querySelector('.gallery-next').addEventListener('click', () => {
  galleryTrack.scrollBy({ left: galleryTrack.clientWidth * 0.8, behavior: 'smooth' });
});
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const filter = button.dataset.filter;
  galleryItems.forEach(item => {
    item.classList.toggle('hidden', filter !== 'todos' && item.dataset.category !== filter);
  });
}));

// Lightbox com navegação entre fotografias visíveis
const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox.querySelector('img');
const caption = lightbox.querySelector('.lightbox-caption');
let currentImages = [];
let currentIndex = 0;
function visibleImageButtons() {
  return [...document.querySelectorAll('[data-lightbox]')].filter(el => !el.classList.contains('hidden'));
}
function showImage(index) {
  currentIndex = (index + currentImages.length) % currentImages.length;
  const item = currentImages[currentIndex];
  const source = item.dataset.lightbox;
  const image = item.querySelector('img');
  lightboxImage.src = source;
  lightboxImage.alt = image ? image.alt : 'Fotografia de acabamento';
  caption.textContent = image ? image.alt : 'Exemplo de acabamento';
}
function openLightbox(item) {
  currentImages = visibleImageButtons();
  currentIndex = currentImages.indexOf(item);
  showImage(currentIndex);
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  lightbox.querySelector('.lightbox-close').focus();
}
document.querySelectorAll('[data-lightbox]').forEach(item => item.addEventListener('click', () => openLightbox(item)));
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
  document.body.style.overflow = '';
}
lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showImage(currentIndex - 1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => showImage(currentIndex + 1));
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => {
  if (!lightbox.classList.contains('open')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') showImage(currentIndex - 1);
  if (event.key === 'ArrowRight') showImage(currentIndex + 1);
});

// Formulário: prepara a mensagem e abre o WhatsApp, sem backend
document.getElementById('quote-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const message = [
    'Olá! Gostaria de solicitar um orçamento com a Lós Pinturas.',
    '',
    `Nome: ${form.get('nome')}`,
    `Cidade: ${form.get('cidade')}`,
    `Serviço desejado: ${form.get('servico')}`,
    `Descrição: ${form.get('descricao')}`,
    '',
    'Aguardo o retorno. Obrigado!'
  ].join('\n');
  window.open(`https://wa.me/5542998393484?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});

// Conteúdo permanece visível; navegação e fotos funcionam sem animações obrigatórias.\n