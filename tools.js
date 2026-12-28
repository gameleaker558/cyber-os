let vfs = { 'README.md': 'CyberOS 4.5 Cloud Shell', 'notlar.txt': 'Merhaba gameleaker558!' };
let installedPkgs = ['bash', 'git', 'curl', 'apt'];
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
  logTerm('\ngameleaker558@cloudshell:~$ ' + raw);

  for (let step of raw.split('&&').map(s => s.trim())) {
    if (step === 'clear') { document.getElementById('term-out').innerText = ''; continue; }
    if (step === 'help') logTerm('Komutlar: sudo apt update && sudo apt upgrade | sudo apt install <paket> | git clone <github-url> | curl -fsSL <url> | bash | ls | cat <dosya> | mkdir <ad> | touch <ad> | whoami | uname -a | pkgs | clear');
    else if (step === 'ls') logTerm(Object.keys(vfs).join('   '));
    else if (step === 'whoami') logTerm('gameleaker558');
    else if (step === 'uname -a') logTerm('Linux cloudshell 6.8.0-cyberos x86_64 GNU/Linux');
    else if (step === 'pkgs') logTerm('Kurulu: ' + installedPkgs.join(', '));
    else if (step.startsWith('touch ')) { const f = step.slice(6).trim(); vfs[f] = ''; logTerm('Oluşturuldu: ' + f); }
    else if (step.startsWith('mkdir ')) { const d = step.slice(6).trim() + '/'; vfs[d] = '[Dizin]'; logTerm('Dizin oluşturuldu: ' + d); }
    else if (step.startsWith('cat ')) { const f = step.slice(4).trim(); logTerm(vfs[f] !== undefined ? vfs[f] : 'Dosya yok: ' + f); }
    else if (step.includes('apt update')) logTerm('Hit:1 http://ubuntu.com noble InRelease\nPaket listeleri okunuyor... Bitti');
    else if (step.includes('apt upgrade') || step === 'upgrade') logTerm('Bağımlılık ağacı okunuyor... Bitti\n0 yükseltildi, 0 yeni kuruldu. Sistem güncel.');
    else if (step.includes('apt install ')) {
      const pkg = step.split('apt install ')[1].replace('-y', '').trim();
      logTerm(pkg + ' indiriliyor ve kuruluyor...\nSetting up ' + pkg + ' (2026.4) ... Tamamlandı!');
      if (pkg && !installedPkgs.includes(pkg)) installedPkgs.push(pkg);
    } else if (step.startsWith('git clone ')) {
      const m = step.slice(10).trim().match(/github\.com\/([^\/]+\/[^\/\.]+)/);
      logTerm("Cloning into '" + (m ? m[1].split('/')[1] : 'repo') + "'...");
      if (m) {
        try {
          const r = await fetch('https://github.com' + m[1]);
          const d = await r.json();
          if (d.name) { vfs[d.name + '/'] = '[Git Repo]'; logTerm('Depo indirildi: ' + d.full_name + ' (⭐ ' + d.stargazers_count + ')'); }
          else logTerm('fatal: depo bulunamadı');
        } catch (err) { logTerm('fatal: ağ hatası'); }
      }
    } else if (step.startsWith('curl')) {
      const u = step.match(/https?:\/\/[^\s|]+/);
      if (!u) { logTerm('curl: URL belirtilmedi'); continue; }
      logTerm('  % Total % Received: 100% (4096 bytes)');
      if (step.includes('| bash') || step.includes('| sh')) {
        const app = u[0].includes('opencode') ? 'opencode' : 'cloud-app';
        if (!installedPkgs.includes(app)) installedPkgs.push(app);
        logTerm('[OK] "' + app + '" başarıyla kuruldu! Çalıştırmak için "' + app + '" yazın.');
      } else {
        try { const r = await fetch(u[0]); const t = await r.text(); logTerm(t.slice(0, 300)); }
        catch (err) { logTerm('curl: Sunucu CORS nedeniyle yanıtı engelledi.'); }
      }
    } else if (installedPkgs.includes(step)) {
      if (step === 'neofetch') logTerm('OS: CyberOS 4.5 Crimson\nKernel: 6.8.0-cloudshell\nPackages: ' + installedPkgs.length + '\nCPU: ' + (navigator.hardwareConcurrency || 4) + ' Cores');
      else logTerm('[' + step + '] Başlatıldı ve çalışıyor (v2026.4)');
    } else logTerm('bash: ' + step + ': komut bulunamadı (kurmak için: sudo apt install ' + step.split(' ')[0] + ')');
  }
}

function fetchBTC() {
  const b = document.getElementById('btc-box');
  b.innerText = 'Anlık piyasa verileri çekiliyor...';
  fetch('https://coingecko.com')
    .then(r => r.json()).then(d => {
      b.innerText = '🟡 BTC: $' + d.bitcoin.usd.toLocaleString() + ' | ₺' + d.bitcoin.try.toLocaleString() + ' (' + d.bitcoin.usd_24h_change.toFixed(2) + '%)\n\n' +
        '🔵 ETH: $' + d.ethereum.usd.toLocaleString() + ' | ₺' + d.ethereum.try.toLocaleString() + ' (' + d.ethereum.usd_24h_change.toFixed(2) + '%)\n\n' +
        '🟣 SOL: $' + d.solana.usd.toLocaleString() + ' | ₺' + d.solana.try.toLocaleString() + ' (' + d.solana.usd_24h_change.toFixed(2) + '%)';
    }).catch(() => { b.innerText = 'API limiti aşıldı, birazdan tekrar deneyin.'; });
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
