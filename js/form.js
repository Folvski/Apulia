const WHATSAPP = '390805216783';

// Форма отправляет заявку в WhatsApp
const form = document.querySelector('form');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = form.querySelector('[autocomplete="name"]').value.trim();
  const phone = form.querySelector('[type="tel"]').value.trim();
  const course = form.querySelector('select').value;
  const comment = form.querySelector('textarea').value.trim();
  const agreed = form.querySelector('[type="checkbox"]').checked;

  if (!name || !phone || !agreed) {
    alert('Inserisci nome e telefono e accetta il trattamento dei dati.');
    return;
  }

  const text = `Nome: ${name}\nTelefono: ${phone}\nCorso: ${course || '-'}\nMessaggio: ${comment || '-'}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank');
});
