/* Tema de Natal: liga junto com o tema que já existe (classe .natal no <html>, botão #natb no rodapé). */
(function () {
  // 1. Segue o tema do site: o botão de Natal do rodapé já salva a escolha e recarrega a página
  const html = document.documentElement;
  const sync = () => document.body.classList.toggle('christmas-active', html.classList.contains('natal'));
  sync();
  new MutationObserver(sync).observe(html, { attributes: true, attributeFilter: ['class'] });

  // 2. Efeito leve de flocos de neve caindo em Canvas
  const canvas = document.getElementById('christmas-snow-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const flakes = Array.from({ length: 65 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.5 + 1,
    speedY: Math.random() * 0.8 + 0.35,
    speedX: Math.random() * 0.4 - 0.2,
    opacity: Math.random() * 0.6 + 0.3
  }));

  function animateSnow() {
    ctx.clearRect(0, 0, width, height);

    if (document.body.classList.contains('christmas-active')) {
      for (const f of flakes) {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
        ctx.fill();

        f.y += f.speedY;
        f.x += f.speedX;

        if (f.y > height) {
          f.y = -5;
          f.x = Math.random() * width;
        }
        if (f.x > width) f.x = 0;
        if (f.x < 0) f.x = width;
      }
    }

    requestAnimationFrame(animateSnow);
  }

  animateSnow();
})();
