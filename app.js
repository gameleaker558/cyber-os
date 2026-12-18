const apps = [
  {
    title: "Android Sanal OS",
    desc: "Tarayıcı içinde çalışan etkileşimli Android ortamı. Mini uygulamaları test edin ve sistem bilgilerini görüntüleyin.",
    render: function() {
      return '<h2>📱 Android 16 Web Emülatörü</h2>' +
        '<div class="phone-frame">' +
        '<div style="text-align:center;font-size:0.8rem;color:#94a3b8;">Android 16 • 12GB RAM • Aktif</div>' +
        '<div id="android-screen" style="background:#0f172a;flex:1;margin:12px 0;border-radius:16px;padding:15px;display:flex;align-items:center;justify-content:center;text-align:center;">Bir uygulama seçin</div>' +
        '<div class="android-apps">' +
        '<div class="app-icon" onclick="runAndroid(\'Sistem: Android 16 Web Core (ARM64)\')">⚙️<br>Ayarlar</div>' +
        '<div class="app-icon" onclick="runAndroid(\'APK Yükleyici: Paket kurulumu hazır.\')">📦<br>APK Kur</div>' +
        '<div class="app-icon" onclick="runAndroid(\'root@android:/# Linux 6.6.0-web\')">💻<br>Terminal</div>' +
        '</div></div>';
    }
  },
  {
    title: "Nugget iOS Tool",
    desc: "MobileGestalt yapılandırma düzenleyicisi. Cihaz özelliklerini seçerek özel .plist çıktısı oluşturun.",
    render: function() {
      return '<h2>🍏 Nugget iOS MobileGestalt</h2>' +
        '<div class="tweak-item"><span>Dynamic Island</span><input type="checkbox" id="t1" onchange="updatePlist()" checked></div>' +
        '<div class="tweak-item"><span>Apple Intelligence</span><input type="checkbox" id="t2" onchange="updatePlist()"></div>' +
        '<div class="tweak-item"><span>Always-On Display</span><input type="checkbox" id="t3" onchange="updatePlist()"></div>' +
        '<div class="tweak-item"><span>Stage Manager</span><input type="checkbox" id="t4" onchange="updatePlist()"></div>' +
        '<div class="plist-output" id="plist-box"></div>';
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
    title: "Hakkımda & Portfolyo",
    desc: "Geliştirici profili, teknoloji yetenekleri ve GitHub üzerinde yayınlanan açık kaynak projeler.",
    render: function() {
      return '<h2>👨‍💻 Geliştirici Portfolyosu</h2>' +
        '<p style="margin-top:15px;line-height:1.6;color:#cbd5e1;">Bu web konsolu; modern arayüz tasarımı, Android simülasyonu ve iOS yapılandırma araçlarını tek çatı altında birleştirmek için geliştirildi.</p>';
    }
  }
];

let currentIndex = 0;
let score = 0;

function selectApp(index) {
  currentIndex = index;
  document.querySelectorAll('.card').forEach(function(c, i) {
    c.classList.toggle('selected', i === index);
  });
  document.getElementById('hero-title').innerText = apps[index].title;
  document.getElementById('hero-desc').innerText = apps[index].desc;
}

function openCurrentApp() {
  document.getElementById('modal-content').innerHTML = apps[currentIndex].render();
  document.getElementById('modal').classList.add('open');
  if (currentIndex === 1) updatePlist();
  if (currentIndex === 2) { score = 0; moveTarget(); }
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
}

function runAndroid(text) {
  document.getElementById('android-screen').innerText = text;
}

function updatePlist() {
  const xml = '<dict>\n' +
    '  <key>DynamicIsland</key><' + document.getElementById('t1').checked + '/>\n' +
    '  <key>AppleIntelligence</key><' + document.getElementById('t2').checked + '/>\n' +
    '  <key>AlwaysOnDisplay</key><' + document.getElementById('t3').checked + '/>\n' +
    '  <key>StageManager</key><' + document.getElementById('t4').checked + '/>\n' +
    '</dict>';
  document.getElementById('plist-box').innerText = xml;
}

function moveTarget() {
  const t = document.getElementById('target');
  if (!t) return;
  t.style.left = Math.floor(Math.random() * 85) + '%';
  t.style.top = Math.floor(Math.random() * 75) + '%';
}

function hitTarget() {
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
