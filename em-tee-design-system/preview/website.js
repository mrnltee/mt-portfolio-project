const drawer = document.querySelector('.menu-drawer');
document.querySelector('.menu-button').onclick = () => drawer.showModal();
drawer.onclick = e => { if (e.target === drawer || e.target.closest('a, button')) drawer.close(); };

const form = document.querySelector('.enquiry');
if (form) form.onsubmit = e => {
  e.preventDefault();
  const sent = form.querySelector('.sent');
  sent.textContent = '';
  let first;
  for (const field of form.querySelectorAll('[required]')) {
    const ok = field.type === 'email' ? /^\S+@\S+\.\S+$/.test(field.value) : field.value.trim();
    field.setAttribute('aria-invalid', !ok);
    document.getElementById(field.id + '-e').textContent = ok ? '' : field.dataset.error;
    if (!ok) first ??= field;
  }
  if (first) return first.focus();
  sent.textContent = 'This is a preview, so nothing was sent.';
  sent.focus();
};
