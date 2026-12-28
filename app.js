const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playTone(f, d) {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.frequency.setValueAtTime(f, audioCtx.currentTime);
  g.gain.setValueAtTime(0.08, audioCtx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + d);
  o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + d);
}

const themes = [
  'radial-gradient(circle at top right, #500707, #090202 72%)',
  'radial-gradient(circle at top right, #7f1d1d, #000000 75%)',
  'radial-gradient(circle at top right, #0a2540, #020617 70%)',
  'radial-gradient(circle at top right, #3b0764, #090d16 70%)'
];
let themeIdx = 0;
function cycleTheme() {
  playTone(520, 0.12);
  themeIdx = (themeIdx + 1) % themes.length;
  document.getElementById('main-body').style.background = themes[themeIdx];
}

const apps = [
  {
    title: "AI Agent Studio",
    desc: "2026 trendi AI kodlama ajanları (Claude Code, Cursor, OpenCode) için hazır sistem komutları ve prompt üreteci.",
    render: () => '<h2>🤖 AI Agent Stüdyosu</h2><select id="agent-role" onchange="genPrompt()" style="width:100%;padding:10px;margin-top:10px;border-radius:10px;background:#260a0a;color:#fff;border:1px solid #ef4444;"><option value="code">Full-Stack Kodlama Ajanı</option><option value="sec">Siber Güvenlik Denetçisi</option><option value="ui">Konsol UI/UX Tasarımcısı</option></select><div class="plist-output" id="prompt-out"></div><button onclick="copyPrompt()" style="margin-top:12px;background:#ef4444;color:#fff;border:none;padding:10px 20px;border-radius:12px;font-weight:bold;cursor:pointer;">📋 Kopyala</button>'
  },
  {
    title: "Android 16 OS",
    desc: "Tarayıcı içinde çalışan etkileşimli Android 16 ortamı. Hesap makinesi, not defteri ve terminal araçlarını kullanın.",
    render: () => '<h2>📱 Android 16 Web OS</h2><div class="phone-frame"><div style="text-align:center;font-size:0.8rem;color:#fca5a5;">Android 16 • 12GB RAM</div><div id="android-screen" style="background:#090202;flex:1;margin:10px 0;border-radius:16px;padding:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">Bir uygulama seçin</div><div class="android-apps"><div class="app-icon" onclick="openCalc()">🧮<br>Hesap</div><div class="app-icon" onclick="openNotes()">📝<br>Notlar</div><div class="app-icon" onclick="runAndroid(\'root@cyberos:/# Linux 6.8\')">💻<br>Terminal</div></div></div>'
  },
  {
    title: "Nugget iOS Tool",
    desc: "MobileGestalt yapılandırma düzenleyicisi. Cihaz modeli seçip özellikleri ayarlayın ve gerçek .plist dosyasını indirin.",
    render: () => '<h2>🍏 Nugget iOS Tool</h2><div class="tweak-item"><span>Cihaz</span><select id="dev-model" onchange="updatePlist()" style="background:#260a0a;color:#fff;padding:6px;border-radius:8px;border:1px solid #ef4444;"><option>iPhone17,1 (16 Pro)</option><option>iPad11,6 (iPad 8)</option></select></div><div class="tweak-item"><span>Dynamic Island</span><input type="checkbox" id="t1" onchange="updatePlist()" checked></div><div class="tweak-item"><span>Apple Intelligence</span><input type="checkbox" id="t2" onchange="updatePlist()"></div><div class="tweak-item"><span>Always-On Display</span><input type="checkbox" id="t3" onchange="updatePlist()"></div><div class="plist-output" id="plist-box"></div><button onclick="downloadPlist()" style="margin-top:12px;background:#ef4444;color:#fff;border:none;padding:10px 20px;border-radius:12px;font-weight:bold;cursor:pointer;">⬇️ MobileGestalt.plist İndir</button>'
  },
  {
    title: "Kripto & Kod Aracı",
    desc: "Tamamen tarayıcıda çalışan Base64 şifreleme, çözme ve güçlü parola üretici.",
    render: () => '<h2>🔐 Kripto & Parola Aracı</h2><input id="crypto-in" placeholder="Metin girin..." style="width:100%;padding:10px;border-radius:10px;background:#260a0a;color:#fff;border:1px solid #ef4444;margin-top:12px;"><div style="display:flex;gap:8px;margin-top:10px;"><button onclick="doBase64(true)" style="background:#ef4444;color:#fff;border:none;padding:8px 12px;border-radius:8px;cursor:pointer;">Şifrele</button><button onclick="doBase64(false)" style="background:#7f1d1d;color:#fff;border:none;padding:8px 12px;border-radius:8px;cursor:pointer;">Çöz</button><button onclick="genPass()" style="background:#b91c1c;color:#fff;border:none;padding:8px 12px;border-radius:8px;cursor:pointer;">🔑 Şifre Üret</button></div><div class="plist-output" id="crypto-out">Hazır...</div>'
  },
  {
    title: "Sistem Monitörü",
    desc: "Cihazınızın işlemci çekirdek sayısını, ekran çözünürlüğünü ve bağlantı durumunu canlı izleyin.",
    render: () => '<h2>📊 Sistem Monitörü</h2><div class="plist-output">Kullanıcı : gameleaker558\nÇekirdek  : ' + (navigator.hardwareConcurrency || '?') + ' Çekirdek\nÇözünürlük: ' + screen.width + 'x' + screen.height + '\nDurum     : ' + (navigator.onLine ? '🟢 Çevrimiçi' : '🔴 Çevrimdışı') + '</div>'
  },
  {
    title: "Refleks Oyunu",
    desc: "Kızıl siber hız testini başlatın! Ekranda beliren hedeflere tıklayarak puan toplayın.",
    render: () => '<h2>🎮 Kızıl Refleks — Skor: <span id="score">0</span></h2><div id="game-area"><div id="target" onclick="hitTarget()"></div></div>'
  }
];

let currentIndex = 0, score = 0;
function selectApp(i) {
  playTone(440, 0.08); currentIndex = i;
  document.querySelectorAll('.card').forEach((c, idx) => c.classList.toggle('selected', idx === i));
  document.getElementById('hero-title').innerText = apps[i].title;
  document.getElementById('hero-desc').innerText = apps[i].desc;
}
function openCurrentApp() {
  playTone(660, 0.15);
  document.getElementById('modal-content').innerHTML = apps[currentIndex].render();
  document.getElementById('modal').classList.add('open');
  if (currentIndex === 0) genPrompt();
  if (currentIndex === 2) updatePlist();
  if (currentIndex === 5) { score = 0; moveTarget(); }
}
function closeModal() { playTone(300, 0.1); document.getElementById('modal').classList.remove('open'); }
function genPrompt() {
  const m = { code: "Temiz, modüler ve sıfır bağımlılıklı web kodu yaz.", sec: "Koddaki güvenlik açıklarını tespit et ve düzelt.", ui: "Neon kırmızı temalı modern konsol arayüzü tasarla." };
  document.getElementById('prompt-out').innerText = m[document.getElementById('agent-role').value];
}
function copyPrompt() { navigator.clipboard.writeText(document.getElementById('prompt-out').innerText); alert('Kopyalandı!'); }
function doBase64(enc) {
  const v = document.getElementById('crypto-in').value;
  try { document.getElementById('crypto-out').innerText = enc ? btoa(unescape(encodeURIComponent(v))) : decodeURIComponent(escape(atob(v))); } catch (e) { document.getElementById('crypto-out').innerText = 'Geçersiz format!'; }
}
function genPass() {
  const c = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*';
  let p = ''; for (let i = 0; i < 16; i++) p += c[Math.floor(Math.random() * c.length)];
  document.getElementById('crypto-out').innerText = p;
}
function runAndroid(t) { playTone(500, 0.06); document.getElementById('android-screen').innerText = t; }
function openCalc() {
  document.getElementById('android-screen').innerHTML = '<input id="calc-in" placeholder="25*4+10" style="width:100%;padding:6px;border-radius:6px;border:none;margin-bottom:6px;text-align:center;"><button onclick="calcRes()" style="background:#ef4444;color:#fff;border:none;padding:5px 12px;border-radius:6px;">Hesapla</button><div id="calc-out" style="margin-top:8px;color:#fca5a5;"></div>';
}
function calcRes() { try { document.getElementById('calc-out').innerText = 'Sonuç: ' + Function('"use strict";return (' + document.getElementById('calc-in').value + ')')(); } catch (e) { document.getElementById('calc-out').innerText = 'Hata'; } }
function openNotes() {
  const s = localStorage.getItem('cyber_note') || '';
  document.getElementById('android-screen').innerHTML = '<textarea id="note-txt" rows="5" style="width:100%;border-radius:6px;padding:6px;background:#1c1010;color:#fff;border:1px solid #ef4444;">' + s + '</textarea><button onclick="saveNote()" style="margin-top:6px;background:#ef4444;color:#fff;border:none;padding:5px 12px;border-radius:6px;">Kaydet</button>';
}
function saveNote() { localStorage.setItem('cyber_note', document.getElementById('note-txt').value); alert('Kaydedildi!'); }
function updatePlist() {
  const m = document.getElementById('dev-model').value;
  document.getElementById('plist-box').innerText = '<dict>\n  <key>Model</key><string>' + m + '</string>\n  <key>DynamicIsland</key><' + document.getElementById('t1').checked + '/>\n  <key>AppleIntelligence</key><' + document.getElementById('t2').checked + '/>\n  <key>AlwaysOnDisplay</key><' + document.getElementById('t3').checked + '/>\n</dict>';
}
function downloadPlist() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([document.getElementById('plist-box').innerText], { type: 'application/xml' }));
  a.download = 'MobileGestalt.plist'; a.click();
}
function moveTarget() { const t = document.getElementById('target'); if (t) { t.style.left = Math.random() * 85 + '%'; t.style.top = Math.random() * 75 + '%'; } }
function hitTarget() { playTone(800, 0.08); score++; document.getElementById('score').innerText = score; moveTarget(); }
setInterval(() => { document.getElementById('clock').innerText = new Date().toTimeString().slice(0, 5); }, 1000);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
  if (!document.getElementById('modal').classList.contains('open')) {
    if (e.key === 'ArrowRight') selectApp((currentIndex + 1) % apps.length);
    if (e.key === 'ArrowLeft') selectApp((currentIndex - 1 + apps.length) % apps.length);
    if (e.key === 'Enter') openCurrentApp();
  }
});
