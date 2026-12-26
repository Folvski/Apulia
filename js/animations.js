// Блоки плавно появляются при прокрутке
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('scroll-shown');
      observer.unobserve(entry.target);
    }
  });
});

document.querySelectorAll('section:not(:first-of-type) > *').forEach((block) => {
  block.classList.add('scroll-fade');
  observer.observe(block);
});

// Карточки приподнимаются при наведении
document.querySelectorAll('#courses div.grid > *, #steps div.grid > div:not(.absolute), #courses > button').forEach((card) => {
  card.classList.add('lift');
});
