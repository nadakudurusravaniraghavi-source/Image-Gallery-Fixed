// Image gallery and lightbox
const items = [...document.querySelectorAll('.gallery .item')];
const filterButtons = [...document.querySelectorAll('.filter-btn')];
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeBtn = document.getElementById('close');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

let visibleItems = [...items];
let currentIndex = 0;
let lastFocusedElement = null;

function showImage(index) {
  if (!visibleItems.length) return;
  currentIndex = (index + visibleItems.length) % visibleItems.length;
  const image = visibleItems[currentIndex].querySelector('img');
  const caption = visibleItems[currentIndex].querySelector('figcaption');
  lightboxImg.src = image.src;
  lightboxImg.alt = image.alt;
  lightboxCaption.textContent = `${caption.textContent} (${currentIndex + 1} / ${visibleItems.length})`;
}

function openLightbox(index) {
  if (!visibleItems.length) return;
  lastFocusedElement = document.activeElement;
  showImage(index);
  lightbox.classList.add('active');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  closeBtn.focus();
}

function closeLightbox() {
  lightbox.classList.remove('active');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lightboxImg.removeAttribute('src');
  if (lastFocusedElement) lastFocusedElement.focus();
}

function showNext() { showImage(currentIndex + 1); }
function showPrev() { showImage(currentIndex - 1); }

items.forEach((item) => {
  item.addEventListener('click', () => openLightbox(visibleItems.indexOf(item)));
});

closeBtn.addEventListener('click', closeLightbox);
nextBtn.addEventListener('click', showNext);
prevBtn.addEventListener('click', showPrev);
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (event) => {
  if (!lightbox.classList.contains('active')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowRight') showNext();
  if (event.key === 'ArrowLeft') showPrev();
});

// Swipe support for touch screens
let touchStartX = 0;
lightbox.addEventListener('touchstart', (event) => {
  touchStartX = event.changedTouches[0].clientX;
}, { passive: true });
lightbox.addEventListener('touchend', (event) => {
  const difference = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(difference) > 50) difference < 0 ? showNext() : showPrev();
}, { passive: true });

// Category filtering
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((btn) => btn.classList.toggle('active', btn === button));
    visibleItems = items.filter((item) => filter === 'all' || item.dataset.category === filter);

    items.forEach((item) => {
      const shouldShow = visibleItems.includes(item);
      item.classList.toggle('hide', !shouldShow);
      item.style.display = shouldShow ? '' : 'none';
    });
  });
});
