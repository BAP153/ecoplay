// main.js (place in frontend/main.js)

/* BUBBLES: dynamically create floating bubble elements */
(function generateBubbles(){
  try {
    for (let i = 0; i < 20; i++) {
      const bubble = document.createElement('div');
      bubble.className = 'bubble';
      const size = Math.floor(Math.random() * 40) + 12; // px
      bubble.style.width = size + 'px';
      bubble.style.height = size + 'px';
      bubble.style.left = Math.random() * 100 + 'vw';
      bubble.style.animationDuration = (Math.random() * 14 + 6).toFixed(2) + 's';
      bubble.style.opacity = (Math.random() * 0.5 + 0.35).toFixed(2);
      document.body.appendChild(bubble);
    }
  } catch (e) {
    console.warn('Bubble generation failed', e);
  }
})();

/* small helper: safe redirect (used by any inline scripts if needed) */
function safeNavigate(path) {
  if (!path) return;
  window.location.href = path;
}
