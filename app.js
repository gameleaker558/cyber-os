const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playTone(f, d) {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.frequency.setValueAtTime(f, audioCtx.currentTime);
  g.gain.setValueAtTime(0.07, audioCtx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + d);
  o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + d);
}

const themes = ['radial-gradient(circle at top right, #500707, #090202 72%)', 'radial-gradient(circle at top right, #7f1d1d, #000 75%)', 'radial-gradient(circle at top right, #0a2540, #020617 70%)'];
let themeIdx = 0;
function cycleTheme() { playTone(520, 0.1); themeIdx = (themeIdx + 1) % themes.length; document.getElementById('main-body').style.background = themes[themeIdx]; }

const apps = [
  { title: "Cloud Shell VM", desc: "Google Cloud Shell sanal makinesi (Debian 12 • 2 vCPU • 4GB RAM). Python3, git clone, apt ve curl komutlarını çalıştırın.", render: () => '<div style="background:#1e293b;padding:8px 14px;border-radius:10px 10px 0 0;display:flex;justify-content:space-between;font-size:0.82rem;color:#93c5fd;margin-top:8px;"><span>☁️ Google Cloud Shell • cs-9481204-default (europe-west1)</span><span>🟢 VM Aktif</span></div><div class="term-box" id="term-out" style="margin-top:0;border-radius:0 0 12px 12px;height:260px;">Connecting to your Cloud Shell instance...\nProvisioning machine (e2-medium)... Connected!\ngameleaker558@cloudshell:~ (cyber-os-vm)$ Komutlar için "help" yazın.\n</div><input class="term-input" id="term-in" placeholder="gameleaker558@cloudshell:~$ komut girin..." onkeydown="runCmd(event)">' },
  { title: "Canlı BTC Borsa", desc: "TradingView destekli limitsiz canlı Bitcoin (BTC), Ethereum (ETH), Solana (SOL), Dolar/TL ve Altın grafikleri.", render: () => '<h2>₿ TradingView Canlı Piyasalar</h2><div id="btc-box" style="margin-top:12px;min-height:360px;"></div>' },
  { title: "Yılan Oyunu", desc: "Yön tuşlarıyla (↑ ↓ ← →) yılanı yönlendirin ve yemleri toplayın.", render: () => '<h2>🐍 Siber Yılan — Skor: <span id="snake-score">0</span></h2><canvas id="snake-cv" width="320" height="320" style="background:#070202;border:2px solid #ef4444;border-radius:12px;display:block;margin:10px auto 0;"></canvas>' },
  { title: "AI Agent Studio", desc: "AI kodlama ajanları için hazır sistem komutları ve prompt üreteci.", render: () => '<h2>🤖 AI Agent Stüdyosu</h2><select id="agent-role" onchange="genPrompt()" style="width:100%;padding:8px;margin-top:10px;border-radius:8px;background:#260a0a;color:#fff;border:1px solid #ef4444;"><option value="code">Kodlama Ajanı</option><option value="sec">Güvenlik Denetçisi</option></select><div class="plist-output" id="prompt-out"></div><button onclick="copyPrompt()" style="margin-top:10px;background:#ef4444;color:#fff;border:none;padding:8px 16px;border-radius:8px;cursor:pointer;">📋 Kopyala</button>' },
  { title: "Android 16 OS", desc: "Tarayıcı içinde çalışan etkileşimli Android 16 ortamı.", render: () => '<h2>📱 Android 16 OS</h2><div class="phone-frame"><div style="text-align:center;font-size:0.8rem;color:#fca5a5;">Android 16 • 12GB RAM</div><div id="android-screen" style="background:#090202;flex:1;margin:8px 0;border-radius:12px;padding:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;">Uygulama seçin</div><div class="android-apps"><div class="app-icon" onclick="openCalc()">🧮<br>Hesap</div><div class="app-icon" onclick="openNotes()">📝<br>Notlar</div><div class="app-icon" onclick="runAndroid(\'Linux 6.8\')">💻<br>Sistem</div></div></div>' },
  { title: "Nugget iOS Tool", desc: "MobileGestalt yapılandırma düzenleyicisi ve .plist indirici.", render: () => '<h2>🍏 Nugget iOS Tool</h2><div class="tweak-item"><span>Dynamic Island</span><input type="checkbox" id="t1" onchange="updatePlist()" checked></div><div class="tweak-item"><span>Apple Intelligence</span><input type="checkbox" id="t2" onchange="updatePlist()"></div><div class="plist-output" id="plist-box"></div><button onclick="downloadPlist()" style="margin-top:10px;background:#ef4444;color:#fff;border:none;padding:8px 16px;border-radius:8px;cursor:pointer;">⬇️ .plist İndir</button>' },
  { title: "Kripto & Kod", desc: "Base64 şifreleme ve güçlü parola üretici.", render: () => '<h2>🔐 Kripto & Parola</h2><input id="crypto-in" placeholder="Metin..." style="width:100%;padding:8px;border-radius:8px;background:#260a0a;color:#fff;border:1px solid #ef4444;margin-top:10px;"><div style="display:flex;gap:8px;margin-top:8px;"><button onclick="doBase64(true)" style="background:#ef4444;color:#fff;border:none;padding:6px 12px;border-radius:8px;">Şifrele</button><button onclick="genPass()" style="background:#7f1d1d;color:#fff;border:none;padding:6px 12px;border-radius:8px;">🔑 Şifre</button></div><div class="plist-output" id="crypto-out">Hazır...</div>' },
  { title: "Sistem Monitörü", desc: "Cihazınızın donanım bilgilerini canlı izleyin.", render: () => '<h2>📊 Sistem Monitörü</h2><div class="plist-output">Kullanıcı : gameleaker558\nÇekirdek  : ' + (navigator.hardwareConcurrency || '?') + '\nEkran     : ' + screen.width + 'x' + screen.height + '</div>' },
  { title: "Refleks Oyunu", desc: "Kırmızı hedeflere en hızlı şekilde tıklayarak puan toplayın.", render: () => '<h2>🎯 Refleks — Skor: <span id="score">0</span></h2><div id="game-area"><div id="target" onclick="hitTarget()"></div></div>' }
];

let currentIndex = 0, score = 0;
function selectApp(i) {
  playTone(440, 0.06); currentIndex = i;
  document.querySelectorAll('.card').forEach((c, idx) => c.classList.toggle('selected', idx === i));
  document.getElementById('hero-title').innerText = apps[i].title;
  document.getElementById('hero-desc').innerText = apps[i].desc;
}
function openCurrentApp() {
  playTone(660, 0.12);
  document.getElementById('modal-content').innerHTML = apps[currentIndex].render();
  document.getElementById('modal').classList.add('open');
  if (currentIndex === 0) setTimeout(() => document.getElementById('term-in').focus(), 50);
  if (currentIndex === 1) loadTradingView();
  if (currentIndex === 2) startSnake();
  if (currentIndex === 3) genPrompt();
  if (currentIndex === 5) updatePlist();
  if (currentIndex === 8) { score = 0; moveTarget(); }
}
function closeModal() { if (snakeLoop) { clearInterval(snakeLoop); snakeLoop = null; } document.getElementById('modal').classList.remove('open'); }
function genPrompt() { const m = { code: "Temiz, modüler web kodu yaz.", sec: "Koddaki güvenlik açıklarını tespit et." }; document.getElementById('prompt-out').innerText = m[document.getElementById('agent-role').value]; }
function copyPrompt() { navigator.clipboard.writeText(document.getElementById('prompt-out').innerText); alert('Kopyalandı!'); }
function doBase64(enc) { const v = document.getElementById('crypto-in').value; document.getElementById('crypto-out').innerText = enc ? btoa(unescape(encodeURIComponent(v))) : v; }
function genPass() { const c = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%'; let p = ''; for (let i = 0; i < 16; i++) p += c[Math.floor(Math.random() * c.length)]; document.getElementById('crypto-out').innerText = p; }
function runAndroid(t) { document.getElementById('android-screen').innerText = t; }
function openCalc() { document.getElementById('android-screen').innerHTML = '<input id="calc-in" placeholder="25*4" style="width:100%;padding:5px;text-align:center;"><button onclick="calcRes()" style="margin-top:5px;background:#ef4444;color:#fff;border:none;padding:4px 10px;">=</button><div id="calc-out" style="margin-top:6px;"></div>'; }
function calcRes() { try { document.getElementById('calc-out').innerText = Function('"use strict";return (' + document.getElementById('calc-in').value + ')')(); } catch (e) {} }
function openNotes() { document.getElementById('android-screen').innerHTML = '<textarea id="note-txt" rows="4" style="width:100%;background:#1c1010;color:#fff;">' + (localStorage.getItem('cyber_note') || '') + '</textarea><button onclick="localStorage.setItem(\'cyber_note\',document.getElementById(\'note-txt\').value)" style="margin-top:5px;background:#ef4444;color:#fff;border:none;padding:4px 10px;">Kaydet</button>'; }
function updatePlist() { document.getElementById('plist-box').innerText = 'DynamicIsland: ' + document.getElementById('t1').checked + '\nAppleIntelligence: ' + document.getElementById('t2').checked; }
function downloadPlist() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([document.getElementById('plist-box').innerText])); a.download = 'MobileGestalt.plist'; a.click(); }
function moveTarget() { const t = document.getElementById('target'); if (t) { t.style.left = Math.random() * 85 + '%'; t.style.top = Math.random() * 75 + '%'; } }
function hitTarget() { playTone(800, 0.08); score++; document.getElementById('score').innerText = score; moveTarget(); }
setInterval(() => { document.getElementById('clock').innerText = new Date().toTimeString().slice(0, 5); }, 1000);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
  if (snakeLoop) {
    if (e.key === 'ArrowUp' && sDir.y === 0) sDir = { x: 0, y: -16 };
    if (e.key === 'ArrowDown' && sDir.y === 0) sDir = { x: 0, y: 16 };
    if (e.key === 'ArrowLeft' && sDir.x === 0) sDir = { x: -16, y: 0 };
    if (e.key === 'ArrowRight' && sDir.x === 0) sDir = { x: 16, y: 0 };
    return;
  }
  if (!document.getElementById('modal').classList.contains('open')) {
    if (e.key === 'ArrowRight') selectApp((currentIndex + 1) % apps.length);
    if (e.key === 'ArrowLeft') selectApp((currentIndex - 1 + apps.length) % apps.length);
    if (e.key === 'Enter') openCurrentApp();
  }
});
