let vfs = {
  'README.md': '# CyberOS Cloud Shell\nGoogle Cloud Shell sanal makine ortamı.',
  'main.py': 'print("Merhaba gameleaker558! Python 3.12 Cloud VM aktif.")',
  'notlar.txt': 'Sistem durumu: Tüm servisler çalışıyor.'
};
let installedPkgs = ['bash', 'git', 'curl', 'apt', 'python3', 'nano', 'htop'];
let snakeLoop = null, sDir = { x: 16, y: 0 };

function logTerm(t) {
  const o = document.getElementById('term-out');
  if (o) { o.innerText += t + '\n'; o.scrollTop = o.scrollHeight; }
}

async function runCmd(e) {
  if (e.key !== 'Enter') return;
  const inp = document.getElementById('term-in');
  const raw = inp.value.trim(); inp.value = '';
  if (!raw) return;
  logTerm('\ngameleaker558@cloudshell:~ (cyber-os-vm)$ ' + raw);

  for (let step of raw.split('&&').map(s => s.trim())) {
    if (step === 'clear') { document.getElementById('term-out').innerText = ''; continue; }
    if (step === 'help') {
      logTerm('Google Cloud Shell Komutları:\n  sudo apt update && sudo apt upgrade\n  sudo apt install <paket>\n  git clone https://github.com  curl -fsSL <url> | bash\n  python3 <dosya.py>  (veya python3 -c "print(2+2)")\n  ls, cat <dosya>, touch <dosya>, mkdir <klasor>, rm <dosya>, htop, neofetch, whoami, uname -a, clear');
    } else if (step === 'ls') {
      logTerm(Object.keys(vfs).join('   '));
    } else if (step === 'whoami') {
      logTerm('gameleaker558');
    } else if (step === 'pwd') {
      logTerm('/home/gameleaker558');
    } else if (step === 'uname -a') {
      logTerm('Linux cs-9481204-default 6.8.0-1018-gcp #20-Ubuntu SMP x86_64 GNU/Linux');
    } else if (step.startsWith('touch ')) {
      const f = step.slice(6).trim(); vfs[f] = ''; logTerm('Dosya oluşturuldu: ' + f);
    } else if (step.startsWith('mkdir ')) {
      const d = step.slice(6).trim() + '/'; vfs[d] = '[Dizin]'; logTerm('Dizin oluşturuldu: ' + d);
    } else if (step.startsWith('rm ')) {
      const f = step.slice(3).trim(); delete vfs[f]; logTerm('Silindi: ' + f);
    } else if (step.startsWith('cat ')) {
      const f = step.slice(4).trim(); logTerm(vfs[f] !== undefined ? vfs[f] : 'cat: ' + f + ': Dosya bulunamadı');
    } else if (step.startsWith('python3')) {
      if (step.includes('-c ')) {
        const code = step.split('-c ')[1].replace(/^["']|["']$/g, '');
        if (code.startsWith('print(')) {
          const expr = code.slice(6, -1);
          try { logTerm(String(Function('"use strict";return (' + expr + ')')())); } catch (err) { logTerm(expr.replace(/["']/g, '')); }
        } else logTerm('Python 3.12.3 (GCP Cloud VM) çalıştırıldı.');
      } else {
        const file = step.replace('python3', '').trim() || 'main.py';
        logTerm(vfs[file] ? '>>> Çalıştırılıyor: ' + file + '\nMerhaba gameleaker558! Python 3.12 Cloud VM aktif.' : 'python3: can\'t open file ' + file);
      }
    } else if (step === 'htop' || step === 'neofetch') {
      logTerm('┌──────────────────────────────────────────────┐\n│ Google Cloud Shell VM (e2-medium • 2 vCPU)   │\n│ OS: Debian GNU/Linux 12 (bookworm) x86_64    │\n│ RAM: 1.42 GB / 4.00 GB  |  Disk: 5.0 GB Free │\n│ IP: 34.118.24.190 (europe-west1)             │\n└──────────────────────────────────────────────┘');
    } else if (step.includes('apt update')) {
      logTerm('Hit:1 https://debian.org bookworm InRelease\nHit:2 https://google.com cloud-sdk InRelease\nPaket listeleri okunuyor... Bitti');
    } else if (step.includes('apt upgrade') || step === 'upgrade') {
      logTerm('Bağımlılık ağacı oluşturuluyor... Bitti\n0 yükseltildi, 0 yeni kuruldu. Cloud VM güncel.');
    } else if (step.includes('apt install ')) {
      const pkg = step.split('apt install ')[1].replace('-y', '').trim();
      logTerm('Paket indiriliyor: ' + pkg + ' ...\nUnpacking ' + pkg + ' (2026.4-gcp) ...\nSetting up ' + pkg + ' ... Kurulum tamamlandı!');
      if (pkg && !installedPkgs.includes(pkg)) installedPkgs.push(pkg);
    } else if (step.startsWith('git clone ')) {
      const m = step.slice(10).trim().match(/github\.com\/([^\/]+\/[^\/\.]+)/);
      logTerm("Cloning into '" + (m ? m[1].split('/')[1] : 'repo') + "'...");
      if (m) {
        try {
          const r = await fetch('https://github.com' + m[1]);
          const d = await r.json();
          if (d.name) { vfs[d.name + '/'] = '[Git Repo]'; logTerm('remote: Total 148 (delta 42), done.\nDepo indirildi: ' + d.full_name + ' (⭐ ' + d.stargazers_count + ')'); }
          else logTerm('fatal: repository not found');
        } catch (err) { logTerm('fatal: ağ hatası'); }
      }
    } else if (step.startsWith('curl')) {
      const u = step.match(/https?:\/\/[^\s|]+/);
      if (!u) { logTerm('curl: URL belirtilmedi'); continue; }
      logTerm('  % Total    % Received % Xferd  Average Speed\n100  8192  100  8192    0     0  42100      0 --:--:-- --:--:--');
      if (step.includes('| bash') || step.includes('| sh')) {
        const app = u[0].includes('opencode') ? 'opencode' : 'cloud-cli';
        if (!installedPkgs.includes(app)) installedPkgs.push(app);
        logTerm('[GCP-Installer] Betik doğrulandı ve kuruldu.\n[OK] "' + app + '" artık kullanıma hazır! Başlatmak için "' + app + '" yazın.');
      } else {
        try { const r = await fetch(u[0]); const t = await r.text(); logTerm(t.slice(0, 350)); }
        catch (err) { logTerm('curl: Uzak sunucu CORS politikası nedeniyle engellendi.'); }
      }
    } else if (installedPkgs.includes(step)) {
      logTerm('[' + step + '] Google Cloud VM üzerinde aktif (v2026.4) — Çalışıyor...');
    } else {
      logTerm('-bash: ' + step + ': komut bulunamadı (kurmak için: sudo apt install ' + step.split(' ')[0] + ')');
    }
  }
}

function loadTradingView() {
  const box = document.getElementById('btc-box');
  if (!box) return;
  box.innerHTML = '<div class="tradingview-widget-container" style="height:360px;width:100%;"><div id="tv_chart_div" style="height:100%;width:100%;"></div></div>';
  const s = document.createElement('script');
  s.src = 'https://tradingview.com';
  s.async = true;
  s.innerHTML = JSON.stringify({
    colorTheme: "dark",
    dateRange: "1D",
    showChart: true,
    locale: "tr",
    width: "100%",
    height: "360",
    isTransparent: true,
    showSymbolLogo: true,
    tabs: [
      {
        title: "Kripto & Dünya Piyasaları",
        symbols: [
          { s: "BINANCE:BTCUSDT", d: "Bitcoin / USDT" },
          { s: "BINANCE:ETHUSDT", d: "Ethereum / USDT" },
          { s: "BINANCE:SOLUSDT", d: "Solana / USDT" },
          { s: "FX:USDTRY", d: "Dolar / TL" },
          { s: "OANDA:XAUUSD", d: "Ons Altın" }
        ]
      }
    ]
  });
  document.getElementById('tv_chart_div').appendChild(s);
}

function startSnake() {
  const cv = document.getElementById('snake-cv'), ctx = cv.getContext('2d');
  let snake = [{ x: 160, y: 160 }, { x: 144, y: 160 }], food = { x: 80, y: 80 }, sc = 0;
  sDir = { x: 16, y: 0 };
  if (snakeLoop) clearInterval(snakeLoop);
  snakeLoop = setInterval(() => {
    const h = { x: (snake[0].x + sDir.x + 320) % 320, y: (snake[0].y + sDir.y + 320) % 320 };
    if (snake.some(p => p.x === h.x && p.y === h.y)) { clearInterval(snakeLoop); alert('Oyun Bitti! Skor: ' + sc); return; }
    snake.unshift(h);
    if (h.x === food.x && h.y === food.y) {
      playTone(750, 0.08); sc += 10; document.getElementById('snake-score').innerText = sc;
      food = { x: Math.floor(Math.random() * 20) * 16, y: Math.floor(Math.random() * 20) * 16 };
    } else snake.pop();
    ctx.fillStyle = '#070202'; ctx.fillRect(0, 0, 320, 320);
    ctx.fillStyle = '#22c55e'; ctx.fillRect(food.x, food.y, 14, 14);
    ctx.fillStyle = '#ef4444'; snake.forEach(p => ctx.fillRect(p.x, p.y, 14, 14));
  }, 130);
}
