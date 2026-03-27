// Auto-refresh prices every 30 seconds on the home page
(function () {
  const isHome = document.querySelector(".cards-grid");
  if (!isHome) return;

  let countdown = 15;
  const badge = document.createElement("div");
  badge.style.cssText = `
    position: fixed; bottom: 1.5rem; right: 1.5rem;
    background: rgba(255, 255, 255, 0.95); border: 1px solid rgba(107, 142, 35, 0.3);
    color: #7A7A7A; font-family: 'Inter', sans-serif; font-size: 0.75rem;
    padding: 0.65rem 1.25rem; border-radius: 6px; letter-spacing: 0.1em;
    font-weight: 600;
    backdrop-filter: blur(8px); z-index: 999;
    transition: all 0.3s;
    box-shadow: 0 4px 12px rgba(107, 142, 35, 0.15);
  `;
  document.body.appendChild(badge);

  function updateBadge() {
    badge.textContent = `REFRESH IN ${countdown}s`;
    if (countdown <= 5) {
      badge.style.color = "#6B8E23";
    } else {
      badge.style.color = "#7A7A7A";
    }
  }

  updateBadge();
  const interval = setInterval(() => {
    countdown--;
    updateBadge();
    if (countdown <= 0) {
      window.location.reload();
    }
  }, 1000);
})();

// Uppercase search input as user types
const searchInput = document.querySelector('.nav-search input');
if (searchInput) {
  searchInput.addEventListener('input', function () {
    const pos = this.selectionStart;
    this.value = this.value.toUpperCase();
    this.setSelectionRange(pos, pos);
  });
}
