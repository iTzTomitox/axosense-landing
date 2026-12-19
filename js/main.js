// Menú mobile
const toggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

const setMenu = (open) => {
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
};

toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
window.matchMedia('(min-width: 961px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

// Newsletter (demo, sin backend)
const form = document.getElementById('subscribe');
const note = document.getElementById('subscribeNote');
const defaultNote = note.textContent;

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = form.email;
  if (!email.value || !email.checkValidity()) {
    note.textContent = 'Ingresá un email válido.';
    email.focus();
    return;
  }
  note.textContent = '¡Listo! Te sumaste a la comunidad AxoSense.';
  form.reset();
  setTimeout(() => { note.textContent = defaultNote; }, 5000);
});
