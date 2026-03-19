const themeToggle = document.getElementById('themeToggle');
const billingToggle = document.getElementById('billingToggle');

// Theme toggle
const applyTheme = () => {
  const dark = localStorage.getItem('codex-theme') === 'dark';
  document.body.classList.toggle('dark', dark);
  themeToggle.textContent = dark ? '☀️' : '🌙';
};

applyTheme();

themeToggle.addEventListener('click', () => {
  const next = document.body.classList.contains('dark') ? 'light' : 'dark';
  localStorage.setItem('codex-theme', next);
  applyTheme();
});

// Pricing toggle
const prices = document.querySelectorAll('.price');

const updatePricing = () => {
  const annual = billingToggle.checked;
  prices.forEach((price) => {
    const value = annual ? price.dataset.annual : price.dataset.monthly;
    price.innerHTML = `$${value}<span>/mo</span>`;
  });
};

billingToggle.addEventListener('change', updatePricing);
updatePricing();

// FAQ accordion
const questions = document.querySelectorAll('.faq-q');
questions.forEach((q) => {
  q.addEventListener('click', () => {
    const item = q.parentElement;
    item.classList.toggle('open');
  });
});

// Animated stats
const stats = document.querySelectorAll('.stat');
const animateStat = (el) => {
  const target = Number(el.dataset.target);
  let current = 0;
  const increment = Math.max(1, Math.ceil(target / 40));

  const tick = () => {
    current = Math.min(target, current + increment);
    el.textContent = current;
    if (current < target) requestAnimationFrame(tick);
  };

  tick();
};

const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateStat(entry.target);
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.45 }
);

stats.forEach((stat) => observer.observe(stat));
