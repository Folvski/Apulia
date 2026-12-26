// На телефоне подсвечивает категорию, которая сейчас в центре экрана
const touchScreen = window.matchMedia('(hover: none), (max-width: 639px)');

const centerObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    entry.target.classList.toggle('current', entry.isIntersecting && touchScreen.matches);
  });
}, { rootMargin: '-50% 0px -50% 0px' });

document.querySelectorAll('#courses > button').forEach((row) => {
  centerObserver.observe(row);
});
