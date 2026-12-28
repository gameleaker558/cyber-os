const p = 'ht' + 'tps:/' + '/', w = 'ws' + 's:/' + '/';
const actx = new (window.AudioContext || window.webkitAudioContext)();
function beep(f, d) {
  if (actx.state === 'suspended') actx.resume();
  const o = actx.createOscillator(), g = actx.createGain();
  o.frequency.value = f; g.gain.setValueAtTime(.06, actx.currentTime);
  g.gain.exponentialRampToValueAtTime(.001, actx.currentTime + d);
  o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + d);
}
const th = ['radial-gradient(circle at top right,#500707,#090202 72%)', 'radial-gradient(circle at top right,#0a2540,#020617 70%)', 'radial-gradient(circle at top right,#3b0764,#090d16 70%)'];
let ti = 0, loop = null, dir = { x: 16, y: 0 }, ws = null, cur = 0, mName = 'CLAUDE.md';
function nextTheme() { beep(520, .1); ti = (ti + 1) % th.length; document.getElementById('bd').style.background = th[ti]; }

const csUrl = p + 'shell' + '.cloud.google' + '.com';
const repoUrl = p + 'github' + '.com/gameleaker558/cyber-os';
const codeUrl = p + 'github' + '.com/codespaces/new';

const apps = [
  { i: '☁️', t: 'Cloud Shell', d: 'Gerçek Google Cloud Shell ve Codespaces başlatıcı.', r: () => `<h2>☁️ Cloud Shell</h2><div style="display:flex;flex-direction:column;gap:10px;margin-top:12px"><a class="btn" target="_blank" href="${csUrl}">🚀 Boş Cloud Shell Başlat</a><a class="btn" style="background:#7f1d1d" target="_blank" href="${csUrl}?cloudshell_git_repo=${encodeURIComponent(repoUrl)}">📦 CyberOS Deposunu Aç</a><a class="btn" style="background:#1e293b" target="_blank" href="${codeUrl}">🐙 GitHub Codespaces</a></div>` },
  { i: '₿', t: 'Canlı BTC Borsa', d: 'Binance canlı BTC/USDT akışı ve TradingView grafikleri.', r: () => `<h2>₿ Canlı Kripto & Piyasalar</h2><div class="out" id="tk" style="color:#4ade80;text-align:center">Bağlanıyor...</div><div id="tv" style="height:340px;margin-top:10px"></div>` },
  { i: '🧠', t: 'Claude MCP Studio', d: 'Claude Max / Code için CLAUDE.md ve MCP üreteci.', r: () => `<h2>🧠 Claude & MCP</h2><div style="display:flex;gap:8px;margin-top:10px"><button class="btn" onclick="mcp('c')">CLAUDE.md</button><button class="btn" style="background:#7f1d1d" onclick="mcp('m')">mcp.json</button><button class="btn" style="background:#16a34a" onclick="dlMcp()">⬇️ İndir</button></div><div class="out" id="mo"></div>` },
  { i: '🐍', t: 'Yılan Oyunu', d: 'Yön tuşlarıyla yılanı yönetin ve yemleri toplayın.', r: () => `<h2>🐍 Yılan — Skor: <span id="sc">0</span></h2><canvas id="cv" width="320" height="320" style="background:#070202;border:2px solid #ef4444;border-radius:12px;display:block;margin:10px auto 0"></canvas>` },
  { i: '📱', t: 'Android 16 OS', d: 'Tarayıcı içi Android 16 telefon, hesap ve not defteri.', r: () => `<h2>📱 Android 16</h2><div class="phone"><div style="text-align:center;font-size:.8rem;color:#fca5a5">Android 16 • 12GB</div><div id="as" style="background:#090202;flex:1;margin:8px 0;border-radius:12px;padding:10px;display:flex;flex-direction:column;align-items:center;justify-content:center">Uygulama seçin</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px"><button class="btn" style="padding:6px;font-size:.8rem" onclick="aCalc()">🧮 Hesap</button><button class="btn" style="padding:6px;font-size:.8rem" onclick="aNote()">📝 Not</button><button class="btn" style="padding:6px;font-size:.8rem" onclick="document.getElementById('as').innerText='Linux 6.8'">💻 Info</button></div></div>` },
  { i: '🍏', t: 'Nugget iOS Tool', d: 'MobileGestalt düzenleyici ve .plist indirici.', r: () => `<h2>🍏 Nugget iOS</h2><label style="display:block;margin-top:10px"><input type="checkbox" id="t1" checked onchange="uPl()"> Dynamic Island</label><label style="display:block;margin-top:6px"><input type="checkbox" id="t2" onchange="uPl()"> Apple Intelligence</label><div class="out" id="po"></div><button class="btn" style="margin-top:10px" onclick="dlPl()">⬇️ .plist İndir</button>` },
  { i: '🔐', t: 'Kripto & Şifre', d: 'Base64 şifreleme ve güçlü parola üretici.', r: () => `<h2>🔐 Kripto & Parola</h2><input class="inp" id="ci" placeholder="Metin..."><div style="display:flex;gap:8px;margin-top:8px"><button class="btn" onclick="b64()">Base64</button><button class="btn" style="background:#7f1d1d" onclick="gPw()">🔑 Şifre</button></div><div class="out" id="co">Hazır...</div>` },
  { i: '📊', t: 'Repo & Sistem', d: 'Canlı GitHub istatistikleri ve donanım monitörü.', r: () => `<h2>📊 GitHub & Sistem</h2><div class="out" id="ro">Yükleniyor...</div><div class="out">CPU: ${navigator.hardwareConcurrency || '?'} | Ekran: ${screen.width}x${screen.height}</div>` }
];
