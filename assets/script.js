const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.navlinks');
if (menuBtn && navLinks) {
  function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    navLinks.classList.toggle('open', open);
  }
  menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
  navLinks.addEventListener('click', () => setMenu(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navLinks.classList.contains('open')) {
      setMenu(false);
      menuBtn.focus();
    }
  });
  function closeOutside(event) {
    if (!menuBtn.contains(event.target) && !navLinks.contains(event.target)) setMenu(false);
  }
  document.addEventListener('focusin', closeOutside);
  document.addEventListener('click', closeOutside);
  matchMedia('(max-width: 900px)').addEventListener('change', () => setMenu(false));
}

const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name') || '';
    const email = data.get('email') || '';
    const project = data.get('project') || '';
    const message = data.get('message') || '';
    const subject = encodeURIComponent(`Raccoon Lane Software project inquiry - ${project}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nProject type: ${project}\n\n${message}`);
    window.location.href = `mailto:info@raccoonlane.com?subject=${subject}&body=${body}`;
  });
}

const homepageProcess = document.querySelector('.process-section .process');
if (homepageProcess && 'IntersectionObserver' in window) {
  const processObserver = new IntersectionObserver(([entry]) => {
    homepageProcess.classList.toggle('is-in-view', entry.isIntersecting);
  }, { rootMargin: '0px 0px -48px 0px' });
  processObserver.observe(homepageProcess);
}
