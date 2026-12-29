let radioLoop = null, step = 0;
const notes = [110, 110, 130.8, 146.8, 164.8, 146.8, 130.8, 98];

function toggleRadio(play) {
  if (radioLoop) { clearInterval(radioLoop); radioLoop = null; }
  const st = document.getElementById('rad-st');
  if (!play) { if (st) st.innerText = '⏹️ Radyo Durduruldu'; return; }
  if (st) st.innerText = '🎵 Synthwave Bass Çalıyor (120 BPM)...';
  radioLoop = setInterval(() => {
    if (actx.state === 'suspended') actx.resume();
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = step % 2 === 0 ? 'sawtooth' : 'triangle';
    o.frequency.value = notes[step % notes.length];
    g.gain.setValueAtTime(0.04, actx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + 0.22);
    o.connect(g); g.connect(actx.destination);
    o.start(); o.stop(actx.currentTime + 0.22);
    step++;
  }, 250);
}

function calcTokens() {
  const txt = document.getElementById('tk-in').value;
  const chars = txt.length;
  const tokens = Math.ceil(chars / 3.8);
  const haiku = ((tokens / 1000000) * 0.80).toFixed(5);
  const sonnet = ((tokens / 1000000) * 3.00).toFixed(5);
  const opus = ((tokens / 1000000) * 15.00).toFixed(5);
  document.getElementById('tk-out').innerText =
    `Karakter Sayısı : ${chars}\nTahmini Token   : ~${tokens.toLocaleString()} tokens\n\n` +
    `Claude Haiku    : $${haiku}\nClaude Sonnet   : $${sonnet}\nClaude Opus     : $${opus}`;
}

async function runPing() {
  const out = document.getElementById('pg-out');
  out.innerText = 'Sunuculara ping atılıyor...';
  const targets = [
    { name: 'GitHub API', url: p + 'api.github' + '.com' },
    { name: 'Binance Stream', url: p + 'api.binance' + '.com/api/v3/ping' },
    { name: 'Cloudflare DNS', url: p + '1.1.1.1' }
  ];
  let res = '';
  for (let t of targets) {
    const t0 = performance.now();
    try {
      await fetch(t.url, { mode: 'no-cors', cache: 'no-store' });
      const ms = Math.round(performance.now() - t0);
      res += `🟢 ${t.name.padEnd(16)} : ${ms} ms\n`;
    } catch (e) {
      res += `🔴 ${t.name.padEnd(16)} : Zaman aşımı\n`;
    }
  }
  out.innerText = res + '\nTest Tamamlandı (' + new Date().toTimeString().slice(0, 8) + ')';
}

const extraApps = [
  {
    i: '📻', t: 'Synthwave Radyo', d: 'Kod yazarken arka planda çalan Web Audio API siber synthwave ritim üreteci.',
    r: () => `<h2>📻 CyberOS Synthwave Radyo</h2><div class="out" id="rad-st">${radioLoop ? '🎵 Synthwave Çalıyor...' : '⏹️ Hazır'}</div><div style="display:flex;gap:10px;margin-top:12px"><button class="btn" onclick="toggleRadio(true)">▶️ Başlat</button><button class="btn" style="background:#7f1d1d" onclick="toggleRadio(false)">⏹️ Durdur</button></div>`
  },
  {
    i: '🧮', t: 'Claude Token', d: 'Metin ve kodlarınız için Claude Opus, Sonnet ve Haiku token/maliyet hesaplayıcı.',
    r: () => `<h2>🧮 Claude Token & Maliyet Hesaplayıcı</h2><textarea class="inp" id="tk-in" rows="5" placeholder="Metni veya kodu buraya yapıştırın..." oninput="calcTokens()"></textarea><div class="out" id="tk-out">Metin girdikçe otomatik hesaplanır...</div>`
  },
  {
    i: '📡', t: 'Ağ Ping Testi', d: 'GitHub, Binance ve Cloudflare sunucularına gerçek anlık gecikme (ms) ölçümü.',
    r: () => `<h2>📡 Canlı Ağ & Sunucu Ping Testi</h2><div class="out" id="pg-out">Test başlatılıyor...</div><button class="btn" style="margin-top:12px" onclick="runPing()">🔄 Tekrar Ölç</button>`
  }
];

extraApps.forEach(a => {
  const idx = apps.length;
  apps.push(a);
  const d = document.createElement('div');
  d.className = 'card';
  d.innerHTML = `<div style="font-size:2rem;margin-bottom:4px">${a.i}</div><div style="font-size:.82rem;font-weight:600">${a.t}</div>`;
  d.onclick = () => sel(idx);
  grid.appendChild(d);
});

const origOpen = openApp;
openApp = function() {
  origOpen();
  if (cur === apps.length - 1) runPing();
};
