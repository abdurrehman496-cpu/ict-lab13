// Filter the visible dishes and announce the result to assistive technology.
const filters = document.querySelectorAll('.filter');
const dishes = document.querySelectorAll('.dish');
const filterStatus = document.querySelector('#filter-status');

filters.forEach((button) => {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    let count = 0;
    filters.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    dishes.forEach((dish) => {
      const visible = category === 'all' || dish.dataset.category === category;
      dish.hidden = !visible;
      if (visible) count += 1;
    });
    filterStatus.textContent = `${count} ${count === 1 ? 'dish' : 'dishes'} shown.`;
  });
});

// Native validation checks required fields and email format before this event.
const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  formStatus.textContent = 'Demo complete. Your message was validated and was not sent.';
  form.reset();
});
form.addEventListener('input', () => { formStatus.textContent = ''; });
