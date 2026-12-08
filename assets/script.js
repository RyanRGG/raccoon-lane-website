const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.navlinks');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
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
    window.location.href = `mailto:raccoonlanesoftware@gmail.com?subject=${subject}&body=${body}`;
  });
}

const homepageProcess = document.querySelector('.process-section .process');
if (homepageProcess && 'IntersectionObserver' in window) {
  const processObserver = new IntersectionObserver(([entry]) => {
    homepageProcess.classList.toggle('is-in-view', entry.isIntersecting);
  }, { rootMargin: '0px 0px -48px 0px' });
  processObserver.observe(homepageProcess);
}
