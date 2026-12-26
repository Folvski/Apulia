// Вопросы и ответы
const questions = document.querySelectorAll('#faq h3 button');

function setOpen(button, isOpen) {
  const state = isOpen ? 'open' : 'closed';
  const title = button.parentElement;
  [button, title, title.parentElement, title.nextElementSibling].forEach((el) => {
    el.dataset.state = state;
  });
  button.setAttribute('aria-expanded', isOpen);
}

questions.forEach((question) => {
  question.addEventListener('click', () => {
    const wasOpen = question.dataset.state === 'open';
    questions.forEach((other) => setOpen(other, false));
    setOpen(question, !wasOpen);
  });
});
