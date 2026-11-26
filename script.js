const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Открыть меню');
  navigation.classList.remove('is-open');
  document.body.classList.remove('menu-open');
}

menuButton.addEventListener('click', () => {
  const willOpen = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(willOpen));
  menuButton.setAttribute('aria-label', willOpen ? 'Закрыть меню' : 'Открыть меню');
  navigation.classList.toggle('is-open', willOpen);
  document.body.classList.toggle('menu-open', willOpen);
});

navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
window.addEventListener('resize', () => {
  if (window.innerWidth > 680) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    closeMenu();
    menuButton.focus();
  }
});

const reviews = [...document.querySelectorAll('[data-review]')];
const counter = document.querySelector('.review-counter b');
let currentReview = 0;

function showReview(index) {
  currentReview = (index + reviews.length) % reviews.length;
  reviews.forEach((review, reviewIndex) => {
    const isCurrent = reviewIndex === currentReview;
    review.hidden = !isCurrent;
    review.classList.toggle('is-active', isCurrent);
  });
  counter.textContent = String(currentReview + 1).padStart(2, '0');
}

document.querySelector('.review-prev').addEventListener('click', () => showReview(currentReview - 1));
document.querySelector('.review-next').addEventListener('click', () => showReview(currentReview + 1));

const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
const lightboxClose = lightbox.querySelector('.lightbox-close');
let lightboxTrigger = null;

document.querySelectorAll('[data-lightbox]').forEach((button) => {
  button.addEventListener('click', () => {
    lightboxTrigger = button;
    lightboxImage.src = button.dataset.lightbox;
    lightbox.showModal();
    document.body.classList.add('lightbox-open');
    lightboxClose.focus();
  });
});

function closeLightbox() {
  lightbox.close();
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
lightbox.addEventListener('close', () => {
  document.body.classList.remove('lightbox-open');
  lightboxImage.src = '';
  lightboxTrigger?.focus();
});
