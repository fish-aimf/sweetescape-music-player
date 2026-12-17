fetch('https://kv-visitor-hit-counter-worker.vercel.app/sweetescape-introduction', { mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer' }).catch(() => {});

const visitCount = document.getElementById('visitCount');

if (visitCount) {
  fetch('/api/count?peek=1').then(response => response.ok ? response.json() : null).then(data => {
    const total = Math.floor(Number(data?.count));
    if (!(total > 0)) {
      return;
    }
    const number = visitCount.querySelector('strong');
    const from = matchMedia('(prefers-reduced-motion: reduce)').matches ? total : Math.floor(total * 0.96);
    const start = performance.now();
    const step = now => {
      const progress = Math.min(1, (now - start) / 1200);
      number.textContent = Math.round(from + (total - from) * (1 - (1 - progress) ** 3)).toLocaleString('en');
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    number.textContent = from.toLocaleString('en');
    visitCount.hidden = false;
    requestAnimationFrame(step);
  }).catch(() => {});
}
