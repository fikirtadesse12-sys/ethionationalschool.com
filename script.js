// Mobile nav toggle, smooth scroll, and simple form handling
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('main-nav');
  const yearEl = document.getElementById('year');

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });

    // close nav on link click (mobile)
    nav.addEventListener('click', (e) => {
      if (e.target.matches('.nav-link')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation');
      }
    });
  }

  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // simple form handlers
  function handleForm(form, msgEl) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get('name') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();
      if (form.id === 'apply-form') {
        if (!name || !email) {
          msgEl.textContent = 'Please fill name and email.';
          return;
        }
        msgEl.textContent = 'Thanks — your application request was received.';
        form.reset();
      } else if (form.id === 'contact-form') {
        const message = (document.getElementById('message') || {}).value || '';
        if (!message.trim()) {
          msgEl.textContent = 'Please enter a message.';
          return;
        }
        msgEl.textContent = 'Message sent — we will reply shortly.';
        form.reset();
      }
    });
  }

  const applyForm = document.getElementById('apply-form');
  const applyMsg = document.getElementById('form-msg');
  if (applyForm && applyMsg) handleForm(applyForm, applyMsg);

  const contactForm = document.getElementById('contact-form');
  const contactMsg = document.getElementById('contact-msg');
  if (contactForm && contactMsg) handleForm(contactForm, contactMsg);
});