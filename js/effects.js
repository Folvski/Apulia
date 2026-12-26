// Дополнительные анимации. Не запускаются, если на устройстве отключено движение
const allowMotion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Полоска вверху показывает, сколько страницы пройдено
const road = document.createElement('div');
road.className = 'road';
road.setAttribute('aria-hidden', 'true');
road.innerHTML = '<div class="road__done"></div>';
document.body.append(road);

function updateScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  document.documentElement.style.setProperty('--progress', max > 0 ? window.scrollY / max : 0);
  document.documentElement.style.setProperty('--scroll', window.scrollY);
}
window.addEventListener('scroll', updateScroll, { passive: true });
updateScroll();

// Числа в блоке «О школе» считаются от нуля
function countUp(element) {
  const text = element.textContent.trim();
  const end = parseInt(text, 10);
  const rest = text.slice(String(end).length);
  const start = performance.now();

  function step(now) {
    const part = Math.min((now - start) / 1200, 1);
    element.textContent = Math.round(end * part) + rest;
    if (part < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// Карточки появляются по очереди
function showInTurn(block) {
  block.classList.add('in-view');
}

if (allowMotion) {
  const effectsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      if (entry.target.dataset.count) countUp(entry.target);
      else showInTurn(entry.target);
      effectsObserver.unobserve(entry.target);
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('#about div, #about span').forEach((element) => {
    if (element.children.length === 0 && /^(11|21:00)$/.test(element.textContent.trim())) {
      element.dataset.count = 'yes';
      effectsObserver.observe(element);
    }
  });

  document.querySelectorAll('#courses div.grid, #steps div.grid').forEach((grid) => {
    grid.classList.add('in-turn');
    [...grid.children].forEach((card, index) => card.style.setProperty('--order', index));
    effectsObserver.observe(grid);
  });
}