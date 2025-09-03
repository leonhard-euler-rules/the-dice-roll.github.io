// Pixel Dice Roller – MIT License
(function(){
  const sidesEl = document.getElementById('sides');
  const resultEl = document.getElementById('result');
  const rollBtn = document.getElementById('roll');
  const quickBtns = document.querySelectorAll('.ghost[data-sides]');

  function clamp(val, min, max){ return Math.max(min, Math.min(max, val)); }
  function roll(){
    const n = clamp(Number(sidesEl.value) || 20, 2, 999);
    const v = Math.floor(Math.random() * n) + 1;
    resultEl.textContent = v;
    // accessibility announce
    resultEl.setAttribute('aria-label', `Result ${v}`);
  }

  rollBtn.addEventListener('click', roll);
  sidesEl.addEventListener('keydown', (e)=>{ if(e.key === 'Enter') roll(); });
  quickBtns.forEach(btn => btn.addEventListener('click', () => {
    const n = Number(btn.dataset.sides);
    sidesEl.value = n;
    roll();
  }));

  // Auto-roll on load for fun
  setTimeout(roll, 200);
})();