// 1. Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// 2. Fallback Image Loader (uses local file first; swaps to fallback if missing)
document.querySelectorAll('img[data-fallback]').forEach((img) => {
  img.addEventListener('error', () => {
    if (img.src !== img.dataset.fallback) {
      img.src = img.dataset.fallback;
    }
  });
});

// 3. Collection Category Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const selected = button.getAttribute('data-filter');
    productCards.forEach((card) => {
      const category = card.getAttribute('data-category');
      card.classList.toggle('hidden', selected !== 'all' && category !== selected);
    });
  });
});

// 4. Pre-select Category When Clicking "Inquire About This Collection"
const categorySelect = document.getElementById('category');
document.querySelectorAll('.card-link[data-inquiry]').forEach((link) => {
  link.addEventListener('click', () => {
    categorySelect.value = link.dataset.inquiry;
  });
});

// 5. On-Page Lightbox Viewer for Showroom & Product Photos
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('.zoomable').forEach((img) => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = img.alt;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

const closeLightbox = () => {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
};

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

// 6. On-Page Inquiry Form Confirmation (Stays on Website)
const inquiryForm = document.getElementById('inquiryForm');
const formStatus = document.getElementById('formStatus');

inquiryForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const category = categorySelect.value;
  formStatus.textContent = `Thank you, ${name}! Your inquiry for ${category} has been received. Our Sujanpur showroom team will contact you shortly on your phone number.`;
  inquiryForm.reset();
});