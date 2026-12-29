// ==================== YEAR IN FOOTER ====================
document.getElementById('year').textContent = new Date().getFullYear();

// ==================== MOBILE MENU TOGGLE ====================
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

mobileLinks.forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// ==================== NAVBAR SHADOW ON SCROLL ====================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('shadow-md');
  } else {
    navbar.classList.remove('shadow-md');
  }
});

// ==================== DETAILED SERVICES TABS ====================
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-tab');

    // Reset all buttons
    tabButtons.forEach((b) => b.classList.remove('active-tab'));
    btn.classList.add('active-tab');

    // Show target panel
    tabPanels.forEach((panel) => {
      if (panel.id === `tab-${target}`) {
        panel.classList.remove('hidden');
      } else {
        panel.classList.add('hidden');
      }
    });
  });
});

// ==================== PROJECT CATEGORY FILTERS ====================
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.getAttribute('data-filter');

    filterButtons.forEach((b) => b.classList.remove('active-filter'));
    btn.classList.add('active-filter');

    projectCards.forEach((card) => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ==================== QUOTE MODAL CONTROLS ====================
const quoteModal = document.getElementById('quote-modal');
const modalServiceSelect = document.getElementById('modal-service-select');

function openQuoteModal(preselectedService = '') {
  if (preselectedService && modalServiceSelect) {
    modalServiceSelect.value = preselectedService;
  }
  quoteModal.classList.remove('hidden');
  quoteModal.classList.add('flex');
}

function closeQuoteModal() {
  quoteModal.classList.add('hidden');
  quoteModal.classList.remove('flex');
}

// Close modal on outside click
quoteModal.addEventListener('click', (e) => {
  if (e.target === quoteModal) {
    closeQuoteModal();
  }
});

// ==================== FORM SUBMISSION TO WHATSAPP ====================
function handleWhatsAppForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name') || '';
    const phone = data.get('phone') || '';
    const email = data.get('email') || 'Not provided';
    const service = data.get('service') || 'Interior Inquiry';
    const message = data.get('message') || 'N/A';

    const whatsappText =
      `Hello NS Interior,%0A` +
      `*New Website Inquiry*%0A` +
      `Name: ${encodeURIComponent(name)}%0A` +
      `Phone: ${encodeURIComponent(phone)}%0A` +
      `Email: ${encodeURIComponent(email)}%0A` +
      `Service: ${encodeURIComponent(service)}%0A` +
      `Details: ${encodeURIComponent(message)}`;

    window.open(`https://wa.me/919915381141?text=${whatsappText}`, '_blank');
    form.reset();
    if (formId === 'modal-quote-form') closeQuoteModal();
  });
}

handleWhatsAppForm('contact-form');
handleWhatsAppForm('modal-quote-form');