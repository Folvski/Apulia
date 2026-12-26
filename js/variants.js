// Общий скрипт для вариантов «Минимализм» и «Ночной город»
const WHATSAPP = '390805216783';
const links = {
  'Corsi': 'courses',
  'Percorso': 'steps',
  'Chi siamo': 'about',
  'Domande': 'faq',
  'Contatti': 'contacts',
  'Iscriviti': 'signup',
};

const header = document.querySelector('header');
const menuButton = header.querySelector('[aria-label="Menu"]');
const form = document.querySelector('form');
const select = form.querySelector('select');

// Мобильное меню
const mobileMenu = document.createElement('div');
mobileMenu.className = 'mobile-menu';
mobileMenu.hidden = true;

for (const name in links) {
  const button = document.createElement('button');
  button.className = links[name] === 'signup' ? 'menu-signup' : 'menu-link';
  button.textContent = name;
  mobileMenu.append(button);
}
header.append(mobileMenu);

const burgerIcon = menuButton.innerHTML;
const closeIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>';

function toggleMenu(isOpen) {
  mobileMenu.hidden = !isOpen;
  menuButton.innerHTML = isOpen ? closeIcon : burgerIcon;
}

menuButton.addEventListener('click', () => {
  toggleMenu(mobileMenu.hidden);
});

// Кнопки прокрутки; карточка курса сразу выбирает категорию в форме
document.querySelectorAll('button:not([type="submit"]):not([aria-label="Menu"])').forEach((button) => {
  const text = button.textContent.trim();
  const option = button.closest('#courses') && [...select.options]
    .filter((o) => o.value && text.startsWith(o.value))
    .sort((a, b) => b.value.length - a.value.length)[0];
  const target = links[text] || 'signup';

  button.addEventListener('click', () => {
    toggleMenu(false);
    if (option) select.value = option.value;
    document.getElementById(target).scrollIntoView();
  });
});

// Форма отправляет заявку в WhatsApp
form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = form.querySelector('[placeholder="Nome"]').value.trim();
  const phone = form.querySelector('[placeholder="Telefono"]').value.trim();
  const agreed = form.querySelector('[type="checkbox"]').checked;

  if (!name || !phone || !agreed) {
    alert('Inserisci nome e telefono e accetta il trattamento dei dati.');
    return;
  }

  const text = `Nome: ${name}\nTelefono: ${phone}\nCorso: ${select.value || '-'}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank');
});