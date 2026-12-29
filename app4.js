let pomoLoop = null, pomoSec = 1500, spaceLoop = null;

function makeQR() {
  const txt = document.getElementById('qr-in').value.trim();
  const box = document.getElementById('qr-box');
  if (!txt) { box.innerHTML = 'Metin veya link girin...'; return; }
  const qrApi = p + 'api.qrserver' + '.com/v1/create-qr-code/?size=180x180&data=' + encodeURIComponent(txt);
  box.innerHTML = `<img src="${qrApi}" alt="QR" style="border:6px solid #fff;border-radius:12px;margin-top:10px">`;
}

function startPomo(mins) {
  if (pomoLoop) clearInterval(pomoLoop);
  pomoSec = mins * 60;
  updatePomoUI();
  pomoLoop = setInterval(() => {
    pomoSec--;
    updatePomoUI();
    if (pomoSec <= 0) {
      clearInterval(pomoLoop); pomoLoop = null;
      beep(880, 0.4);
      alert('⏰ Süre Doldu!');
    }
  }, 1000);
}
function stopPomo() { if (pomoLoop) { clearInterval(pomoLoop); pomoLoop = null; } }
function updatePomoUI() {
  const el = document.getElementById('pm-tm');
  if (!el) return;
  const m = String(Math.floor(pomoSec / 60)).padStart(2, '0');
  const s = String(pomoSec % 60).padStart(2, '0');
  el.innerText = m + ':' + s;
}

function startSpace() {
  const cv = document.getElementById('sp-cv'), ctx = cv.getContext('2d');
  let ship = 145, bullets = [], enemies = [], spSc = 0;
  if (spaceLoop) clearInterval(spaceLoop);
  const keyFn = e => {
    if (!document.getElementById('sp-cv')) { document.removeEventListener('keydown', keyFn); return; }
    if (e.key === 'ArrowLeft' && ship > 10) ship -= 18;
    if (e.key === 'ArrowRight' && ship < 280) ship += 18;
    if (e.key === ' ') { e.preventDefault(); beep(900, 0.05); bullets.push({ x: ship + 12, y: 270 }); }
  };
  document.addEventListener('keydown', keyFn);
  spaceLoop = setInterval(() => {
    if (Math.random() < 0.06) enemies.push({ x: Math.random() * 280 + 10, y: 0 });
    bullets.forEach(b => b.y -= 8);
    enemies.forEach(en => en.y += 3);
    bullets = bullets.filter(b => b.y > 0);
    enemies.forEach((en, ei) => {
      bullets.forEach((b, bi) => {
        if (Math.abs(b.x - en.x) < 18 && Math.abs(b.y - en.y) < 18) {
          beep(600, 0.06); spSc += 10; document.getElementById('sp-sc').innerText = spSc;
          enemies.splice(ei, 1); bullets.splice(bi, 1);
        }
      });
      if (en.y > 290) { clearInterval(spaceLoop); alert('Oyun Bitti! Skor: ' + spSc); }
    });
    ctx.fillStyle = '#070202'; ctx.fillRect(0, 0, 320, 300);
    ctx.fillStyle = '#38bdf8'; ctx.fillRect(ship, 275, 28, 14);
    ctx.fillStyle = '#facc15'; bullets.forEach(b => ctx.fillRect(b.x, b.y, 4, 10));
    ctx.fillStyle = '#ef4444'; enemies.forEach(en => ctx.fillRect(en.x, en.y, 20, 20));
  }, 40);
}

const v8Apps = [
  { i: '📱', t: 'QR Kod Üretici', d: 'Herhangi bir bağlantıyı veya metni anında QR koda dönüştürün.', r: () => `<h2>📱 Anlık QR Kod Üretici</h2><input class="inp" id="qr-in" placeholder="Link veya metin yazın..." oninput="makeQR()"><div id="qr-box" style="text-align:center;margin-top:10px;color:#fca5a5">Metin veya link girin...</div>` },
  { i: '⏱️', t: 'Odak Zamanlayıcı', d: 'Çalışma ve kodlama seansları için 25 dakikalık Pomodoro sayacı.', r: () => `<h2>⏱️ Focus & Pomodoro Sayacı</h2><div class="out" id="pm-tm" style="font-size:2.4rem;text-align:center;color:#4ade80">25:00</div><div style="display:flex;gap:8px;margin-top:12px;justify-content:center"><button class="btn" onclick="startPomo(25)">▶️ 25 Dk</button><button class="btn" style="background:#7f1d1d" onclick="startPomo(5)">☕ 5 Dk Mola</button><button class="btn" style="background:#1e293b" onclick="stopPomo()">⏹️ Durdur</button></div>` },
  { i: '🚀', t: 'Uzay Savaşı', d: 'Sol/Sağ ok tuşlarıyla hareket edin ve Boşluk (Space) tuşuyla ateş edin!', r: () => `<h2>🚀 Uzay Savaşı — Skor: <span id="sp-sc">0</span></h2><canvas id="sp-cv" width="320" height="300" style="background:#070202;border:2px solid #ef4444;border-radius:12px;display:block;margin:10px auto 0"></canvas>` }
];

v8Apps.forEach(a => {
  const idx = apps.length;
  apps.push(a);
  const d = document.createElement('div'); d.className = 'card';
  d.innerHTML = `<div style="font-size:2rem;margin-bottom:4px">${a.i}</div><div style="font-size:.82rem;font-weight:600">${a.t}</div>`;
  d.onclick = () => sel(idx); grid.appendChild(d);
});

const prevOpen = openApp, prevClose = closeApp;
openApp = function() { prevOpen(); if (apps[cur].t === 'Uzay Savaşı') startSpace(); };
closeApp = function() { if (spaceLoop) { clearInterval(spaceLoop); spaceLoop = null; } prevClose(); };
