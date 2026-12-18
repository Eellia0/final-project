const header = document.querySelector('.header');
const toggle = header.querySelector('.header__toggle');

function isMenuOpen() {
  return toggle.getAttribute('aria-expanded') === 'true';
}

toggle.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', String(!isMenuOpen()));
});

document.addEventListener('keydown', (evt) => {
  if (evt.key === 'Escape' && isMenuOpen()) {
    evt.preventDefault();
    toggle.setAttribute('aria-expanded', 'false');
    toggle.focus();
  }
});

document.addEventListener('click', (evt) => {
  if (!header.contains(evt.target)) {
    toggle.setAttribute('aria-expanded', 'false');
  }
});
