const header = document.querySelector('header');
const menuButton = header.querySelector('[aria-label="Menu"]');

const mobileMenu = document.createElement('div');
mobileMenu.className = 'mobile-menu';
mobileMenu.hidden = true;

for (const name in links) {
  const button = document.createElement('button');
  button.className = 'menu-link';
  button.textContent = name;
  mobileMenu.append(button);
}

const signupButton = document.createElement('button');
signupButton.className = 'menu-signup';
signupButton.textContent = 'Iscriviti';
mobileMenu.append(signupButton);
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

header.querySelector('[aria-label="Autoscuola APULIA"]').addEventListener('click', () => scrollToSection('top'));

// Кнопки прокрутки
document.querySelectorAll('button[type="button"]:not([aria-expanded]), button:not([type])').forEach((button) => {
  const text = button.textContent.trim();
  let target = links[text];
  if (text.startsWith('Iscriviti')) target = 'signup';
  if (text.startsWith('Indirizzo') || text.startsWith('Orari')) target = 'contacts';
  if (text.startsWith('Per chi lavora')) target = 'evening';
  if (!target) return;

  button.addEventListener('click', () => {
    toggleMenu(false);
    scrollToSection(target);
  });
});
