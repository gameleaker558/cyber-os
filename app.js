const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playTone(freq, dur) {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + dur);
}

const themes = [
  'radial-gradient(circle at top right, #0a2540, #020617 70%)',
  'radial-gradient(circle at top right, #3b0764, #090d16 70%)',
  'radial-gradient(circle at top right, #450a0a, #020617 70%)'
];
let themeIdx = 0;
function cycleTheme() {
  playTone(520, 0.12);
  themeIdx = (themeIdx + 1) % themes.length;
  document.getElementById('main-body').style.background = themes[themeIdx];
}

const apps = [
  {
    title: "Android 16 OS",
    desc: "Tarayıcı içinde çalışan etkileşimli Android 16 ortamı. Hesap makinesi, not defteri ve sistem araçlarını kullanın.",
    render: function() {
      return '<h2>📱 Android 16 Web Emülatörü</h2>' +
        '<div class="phone-frame">' +
        '<div style="text-align:center;font-size:0.8rem;color:#94a3b8;">Android 16 • 12GB RAM • Aktif</div>' +
        '<div id="android-screen" style="background:#0f172a;flex:1;margin:10px 0;border-radius:16px;padding:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;overflow:auto;">Bir uygulama seçin</div>' +
        '<div class="android-apps">' +
        '<div class="app-icon" onclick="openCalc()">🧮<br>Hesap</div>' +
        '<div class="app-icon" onclick="openNotes()">📝<br>Notlar</div>' +
        '<div class="app-icon" onclick="runAndroid(\'root@android:/# Linux 6.6.0-web\')">💻<br>Terminal</div>' +
        '</div></div>';
    }
  },
  {
    title: "Nugget iOS Tool",
    desc: "MobileGestalt yapılandırma düzenleyicisi. Cihaz modeli seçip özellikleri ayarlayın ve gerçek .plist dosyasını indirin.",
    render: function() {
      return '<h2>🍏 Nugget iOS MobileGestalt</h2>' +
        '<div class="tweak-item"><span>Cihaz Modeli</span><select id="dev-model" onchange="updatePlist()" style="background:#1e293b;color:#fff;padding:6px;border-radius:8px;border:1px solid #334155;"><option>iPhone17,1 (16 Pro)</option><option>iPad11,6 (iPad 8)</option><option>iPhone14,5 (iPhone 13)</option></select></div>' +
        '<div class="tweak-item"><span>Dynamic Island</span><input type="checkbox" id="t1" onchange="updatePlist()" checked></div>' +
        '<div class="tweak-item"><span>Apple Intelligence</span><input type="checkbox" id="t2" onchange="updatePlist()"></div>' +
        '<div class="tweak-item"><span>Always-On Display</span><input type="checkbox" id="t3" onchange="updatePlist()"></div>' +
        '<div class="tweak-item"><span>Stage Manager</span><input type="checkbox" id="t4" onchange="updatePlist()"></div>' +
        '<div class="plist-output" id="plist-box"></div>' +
        '<button onclick="downloadPlist()" style="margin-top:12px;background:#22c55e;color:#000;border:none;padding:10px 20px;border-radius:12px;font-weight:bold;cursor:pointer;">⬇️ MobileGestalt.plist İndir</button>';
    }
  },
  {
    title: "Refleks Oyunu",
    desc: "Konsol hız testini başlatın! Ekranda beliren mavi hedeflere en hızlı şekilde tıklayarak puan toplayın.",
    render: function() {
      return '<h2>🎮 Siber Refleks — Skor: <span id="score">0</span></h2>' +
        '<div id="game-area"><div id="target" onclick="hitTarget()"></div></div>';
    }
  },
  {
    title: "Portfolyo • gameleaker558",
    desc: "Geliştirici profili, teknoloji yetenekleri ve GitHub üzerinde yayınlanan açık kaynak projeler.",
    render: function() {
      return '<h2>👨‍💻 Geliştirici: gameleaker558</h2>' +
        '<p style="margin-top:15px;line-height:1.6;color:#cbd5e1;">CyberOS 2.0; PS5 arayüz tasarımını, sanal Android 16 ortamını ve iOS yapılandırma araçlarını tek çatı altında birleştiren açık kaynak bir web projesidir.</p>';
    }
  }
];

let currentIndex = 0;
let score = 0;

function selectApp(index) {
  playTone(440, 0.08);
  currentIndex = index;
  document.querySelectorAll('.card').forEach(function(c, i) {
    c.classList.toggle('selected', i === index);
  });
  document.getElementById('hero-title').innerText = apps[index].title;
  document.getElementById('hero-desc').innerText = apps[index].desc;
}

function openCurrentApp() {
  playTone(660, 0.15);
  document.getElementById('modal-content').innerHTML = apps[currentIndex].render();
  document.getElementById('modal').classList.add('open');
  if (currentIndex === 1) updatePlist();
  if (currentIndex === 2) { score = 0; moveTarget(); }
}

function closeModal() {
  playTone(300, 0.1);
  document.getElementById('modal').classList.remove('open');
}

function runAndroid(text) {
  playTone(500, 0.06);
  document.getElementById('android-screen').innerText = text;
}

function openCalc() {
  playTone(500, 0.06);
  document.getElementById('android-screen').innerHTML =
    '<input id="calc-in" placeholder="Örn: 12*8+5" style="width:100%;padding:8px;border-radius:8px;border:none;margin-bottom:8px;text-align:center;">' +
    '<button onclick="calcRes()" style="background:#38bdf8;border:none;padding:6px 14px;border-radius:8px;font-weight:bold;cursor:pointer;">Hesapla</button>' +
    '<div id="calc-out" style="margin-top:10px;font-weight:bold;color:#22c55e;"></div>';
}
function calcRes() {
  try {
    const val = Function('"use strict";return (' + document.getElementById('calc-in').value + ')')();
    document.getElementById('calc-out').innerText = 'Sonuç: ' + val;
  } catch (e) {
    document.getElementById('calc-out').innerText = 'Geçersiz işlem';
  }
}

function openNotes() {
  playTone(500, 0.06);
  const saved = localStorage.getItem('cyber_note') || '';
  document.getElementById('android-screen').innerHTML =
    '<textarea id="note-txt" rows="6" style="width:100%;border-radius:8px;padding:8px;background:#1e293b;color:#fff;border:1px solid #334155;" placeholder="Notunuzu yazın...">' + saved + '</textarea>' +
    '<button onclick="saveNote()" style="margin-top:8px;background:#22c55e;border:none;padding:6px 14px;border-radius:8px;font-weight:bold;cursor:pointer;">Kaydet</button>';
}
function saveNote() {
  localStorage.setItem('cyber_note', document.getElementById('note-txt').value);
  alert('Not tarayıcıya kaydedildi!');
}

function updatePlist() {
  const model = document.getElementById('dev-model').value;
  const xml = '<dict>\n' +
    '  <key>DeviceModel</key><string>' + model + '</string>\n' +
    '  <key>DynamicIsland</key><' + document.getElementById('t1').checked + '/>\n' +
    '  <key>AppleIntelligence</key><' + document.getElementById('t2').checked + '/>\n' +
    '  <key>AlwaysOnDisplay</key><' + document.getElementById('t3').checked + '/>\n' +
    '  <key>StageManager</key><' + document.getElementById('t4').checked + '/>\n' +
    '</dict>';
  document.getElementById('plist-box').innerText = xml;
}

function downloadPlist() {
  playTone(700, 0.15);
  const text = document.getElementById('plist-box').innerText;
  const blob = new Blob([text], { type: 'application/xml' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'MobileGestalt.plist';
  a.click();
}

function moveTarget() {
  const t = document.getElementById('target');
  if (!t) return;
  t.style.left = Math.floor(Math.random() * 85) + '%';
  t.style.top = Math.floor(Math.random() * 75) + '%';
}

function hitTarget() {
  playTone(800, 0.08);
  score++;
  document.getElementById('score').innerText = score;
  moveTarget();
}

setInterval(function() {
  const now = new Date();
  document.getElementById('clock').innerText = now.toTimeString().slice(0, 5);
}, 1000);

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeModal();
  if (!document.getElementById('modal').classList.contains('open')) {
    if (e.key === 'ArrowRight') selectApp((currentIndex + 1) % apps.length);
    if (e.key === 'ArrowLeft') selectApp((currentIndex - 1 + apps.length) % apps.length);
    if (e.key === 'Enter') openCurrentApp();
  }
});
