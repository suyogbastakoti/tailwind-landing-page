// Get elements
const btn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');

// Track state
let menuOpen = false;

btn.addEventListener('click', () => {
  menuOpen = !menuOpen;

  // Toggle hamburger animation
  btn.classList.toggle('open', menuOpen);

  // Toggle menu visibility
  menu.classList.toggle('hidden', !menuOpen);
  menu.classList.toggle('flex', menuOpen);

  // Lock/unlock scroll when menu is open
  document.body.style.overflow = menuOpen ? 'hidden' : '';
});
