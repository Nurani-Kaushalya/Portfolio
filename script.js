const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');

toggle?.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    links.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  });
});

const sections = [...document.querySelectorAll('main section[id], header[id]')];
const navLinks = [...document.querySelectorAll('.nav-links a')];

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-35% 0px -55%', threshold: 0 });

sections.forEach(section => observer.observe(section));

document.querySelector('#copy-email')?.addEventListener('click', async event => {
  await navigator.clipboard.writeText('kulasuriyanurani@gmail.com');
  event.currentTarget.textContent = 'COPIED';
  setTimeout(() => event.currentTarget.textContent = 'COPY', 1500);
});

document.querySelector('#contact-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = data.get('name');
  const email = data.get('email');
  const message = data.get('message');
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const emailBody = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
  const whatsappText = encodeURIComponent(`Portfolio enquiry\nName: ${name}\nEmail: ${email}\nMessage: ${message}`);

  window.open(`https://wa.me/94702871532?text=${whatsappText}`, '_blank', 'noopener,noreferrer');
  window.location.href = `mailto:kulasuriyanurani@gmail.com?subject=${subject}&body=${emailBody}`;
});
