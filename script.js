const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
  });
}

const reveals = document.querySelectorAll('.section-reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

reveals.forEach((section) => revealObserver.observe(section));

const launchDate = new Date('2026-05-20T20:00:00+05:30');
const countdownNode = document.getElementById('countdown');

if (countdownNode) {
  const updateCountdown = () => {
    const now = new Date();
    const diff = launchDate - now;

    if (diff <= 0) {
      countdownNode.textContent = 'Drop is LIVE now';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    countdownNode.textContent = `${days}D ${hours}H ${mins}M ${secs}S`;
  };

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

const categoryFilter = document.getElementById('categoryFilter');
const sizeFilter = document.getElementById('sizeFilter');
const shopItems = document.querySelectorAll('.shop-item');

if (categoryFilter && sizeFilter && shopItems.length) {
  const runFilters = () => {
    const currentCategory = categoryFilter.value;
    const currentSize = sizeFilter.value;

    shopItems.forEach((item) => {
      const category = item.dataset.category;
      const sizes = (item.dataset.sizes || '').split(',');

      const categoryOk = currentCategory === 'all' || category === currentCategory;
      const sizeOk = currentSize === 'all' || sizes.includes(currentSize);

      item.style.display = categoryOk && sizeOk ? 'block' : 'none';
    });
  };

  categoryFilter.addEventListener('change', runFilters);
  sizeFilter.addEventListener('change', runFilters);
}
