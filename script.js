
// Function for WhatsApp orders
function order(product) {
  const number = "6580152024"; // SMARTIFY WhatsApp number
  const message = `Hi SMARTIFY, I want to order: ${product}`;
  const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

// Contact form submission
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
  e.preventDefault();
  // Here you can add backend integration later if needed
  alert('Thank you! Your message has been received. We will contact you shortly.');
  contactForm.reset();
});
