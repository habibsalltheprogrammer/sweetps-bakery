// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Order form -> builds a WhatsApp message instead of a real backend submission
const orderForm = document.getElementById('orderForm');
orderForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(orderForm);
  const name = (data.get('name') || '').trim();
  const phone = (data.get('phone') || '').trim();
  const occasion = (data.get('occasion') || '').trim();
  const details = (data.get('details') || '').trim();

  const message =
    `Hi Sweet P's Bakery! I'd like to enquire about a cake order.%0A%0A` +
    `Name: ${encodeURIComponent(name)}%0A` +
    `Phone: ${encodeURIComponent(phone)}%0A` +
    `Occasion / date: ${encodeURIComponent(occasion)}%0A` +
    `Details: ${encodeURIComponent(details)}`;

  window.open(`https://wa.me/23275132238?text=${message}`, '_blank');
});
