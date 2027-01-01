const container = document.querySelector('.fireflies');

function createFireflies(cols = 6, rows = 4) {
  const w = container.clientWidth;
  const h = container.clientHeight;
  const cellW = w / cols;
  const cellH = h / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (Math.random() < 0.35) continue;

      const el = document.createElement('span');
      el.className = 'firefly';

      const x = c * cellW + Math.random() * cellW;
      const y = r * cellH + Math.random() * cellH;

      el.style.left = `${x}px`;
      el.style.top = `${y}px`;

      el.style.setProperty('--dx', `${(Math.random() - 0.5) * 40}px`);
      el.style.setProperty('--dy', `${(Math.random() - 0.5) * 40}px`);
      el.style.setProperty('--dur', `${4 + Math.random() * 4}s`);
      el.style.setProperty('--glow', `${2 + Math.random() * 3}s`);
      el.style.setProperty('--delay', `${Math.random() * 3}s`);

      container.appendChild(el);
    }
  }
}

createFireflies();

let t;
window.addEventListener('resize', () => {
  clearTimeout(t);
  t = setTimeout(() => {
    container.innerHTML = '';
    createFireflies();
  }, 300);
});