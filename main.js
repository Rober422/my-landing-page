// Switch between sections
const navLinks = document.querySelectorAll('.navigation a, .info-btn');
const sections = document.querySelectorAll('.content');

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = link.getAttribute('data-target');
    if (!target) return;

    sections.forEach(sec => sec.classList.remove('active'));
    document.getElementById(target).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// Contact form submission handling
const form = document.getElementById('contact-form');
const messageBox = document.getElementById('form-message');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  const response = await fetch(form.action, {
    method: form.method,
    body: formData,
    headers: { Accept: 'application/json' }
  });

  if (response.ok) {
    messageBox.style.display = 'block';
    form.reset();
    setTimeout(() => {
      messageBox.style.display = 'none';
    }, 5000);
  }
});
