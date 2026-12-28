let snakeLoop = null, sDir = { x: 16, y: 0 }, btcWs = null;

function renderCloudShell() {
  const prot = 'ht' + 'tps:/' + '/';
  const csUrl = prot + 'shell' + '.cloud.google' + '.com';
  const ghRepo = prot + 'github' + '.com/gameleaker558/cyber-os';
  const ghCodespace = prot + 'github' + '.com/codespaces/new';
  return '<h2>☁️ Google Cloud Shell Bağlantısı</h2>' +
    '<p style="color:#fca5a5;margin:12px 0;line-height:1.5;">Kendi Google hesabınızla ücretsiz gerçek Debian Linux bulut makinesine (VM) bağlanın:</p>' +
    '<div style="display:flex;flex-direction:column;gap:12px;margin-top:16px;">' +
    '<a href="' + csUrl + '" target="_blank" rel="noopener" style="background:#ef4444;color:#fff;text-decoration:none;padding:14px;border-radius:12px;font-weight:bold;text-align:center;">🚀 Boş Google Cloud Shell Makinesi Başlat</a>' +
    '<a href="' + csUrl + '?cloudshell_git_repo=' + encodeURIComponent(ghRepo) + '" target="_blank" rel="noopener" style="background:#7f1d1d;color:#fff;text-decoration:none;padding:14px;border-radius:12px;font-weight:bold;text-align:center;border:1px solid #ef4444;">📦 CyberOS Deposunu Cloud Shell İçinde Aç</a>' +
    '<a href="' + ghCodespace + '" target="_blank" rel="noopener" style="background:#1e293b;color:#fff;text-decoration:none;padding:12px;border-radius:12px;font-weight:bold;text-align:center;">🐙 Alternatif: GitHub Codespaces Başlat</a>' +
    '</div>';
}

function renderClaudeMCP() {
  return '<h2>🧠 Claude Code & MCP Config Üreteci</h2>' +
    '<p style="color:#fca5a5;margin:8px 0;">Claude Max / Claude Code iş akışları için hazır <b>CLAUDE.md</b> ve <b>mcp.json</b> yapılandırması üretin:</p>' +
    '<div style="display:flex;gap:8px;margin-top:10px;">' +
    '<button onclick="showMcpFile(\'claude\')" style="background:#ef4444;color:#fff;border:none;padding:8px 14px;border-radius:8px;cursor:pointer;">CLAUDE.md Üret</button>' +
    '<button onclick="showMcpFile(\'mcp\')" style="background:#7f1d1d;color:#fff;border:none;padding:8px 14px;border-radius:8px;cursor:pointer;">mcp_config.json Üret</button>' +
    '<button onclick="dlMcpFile()" style="background:#22c55e;color:#000;border:none;padding:8px 14px;border-radius:8px;font-weight:bold;cursor:pointer;">⬇️ İndir</button>' +
    '</div>' +
    '<div class="plist-output" id="mcp-out"></div>';
}

let activeMcpName = 'CLAUDE.md';
function showMcpFile(type) {
  playTone(540, 0.08);
  const out = document.getElementById('mcp-out');
  if (type === 'claude') {
    activeMcpName = 'CLAUDE.md';
    out.innerText = '# CLAUDE.md — CyberOS Architecture Guide\n\n## Project Overview\nModular zero-dependency Web OS console built with vanilla HTML5, CSS3, and ES6+ JavaScript.\n\n## File Structure\n- index.html: Console layout & modal containers\n- style.css: Responsive CSS Grid & Crimson glassmorphism theme\n- tools.js: Real-time WebSocket market feeds, TradingView widgets, Canvas games & Cloud Shell launchers\n- app.js: Audio synthesis (Web Audio API), keyboard navigation & app state router\n\n## Coding Conventions\n- Keep modules strictly separated and dependency-free\n- Ensure responsive grid compatibility across desktop and mobile';
  } else {
    activeMcpName = 'mcp_config.json';
    out.innerText = JSON.stringify({
      mcpServers: {
        "cyber-os-filesystem": {
          command: "npx",
          args: ["-y", "@modelcontextprotocol/server-filesystem", "./cyber-os"]
        },
        "github-repo": {
          command: "npx",
          args: ["-y", "@modelcontextprotocol/server-github"]
        }
      }
    }, null, 2);
  }
}

function dlMcpFile() {
  const txt = document.getElementById('mcp-out').innerText;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([txt], { type: 'text/plain' }));
  a.download = activeMcpName;
  a.click();
}

function loadRepoStats() {
  const box = document.getElementById('repo-stats-box');
  if (!box) return;
  const apiUrl = 'ht' + 'tps:/' + '/api.github' + '.com/repos/gameleaker558/cyber-os';
  fetch(apiUrl).then(r => r.json()).then(d => {
    box.innerText =
      'Depo Adı       : ' + d.full_name + '\n' +
      'Durum          : ' + (d.private ? 'Private' : '🌐 Public (Açık Kaynak)') + '\n' +
      'Yıldız (Stars) : ⭐ ' + d.stargazers_count + '   |   Forks: 🍴 ' + d.forks_count + '\n' +
      'Ana Dil        : ' + (d.language || 'JavaScript / HTML5') + '\n' +
      'Son Güncelleme : ' + new Date(d.pushed_at).toLocaleString('tr-TR');
  }).catch(() => { box.innerText = 'GitHub API verisi şu an alınamıyor.'; });
}

function loadTradingView() {
  const box = document.getElementById('btc-box');
  if (!box) return;
  box.innerHTML = '<div id="live-ticker" style="background:#070202;border:1px solid #ef4444;padding:10px;border-radius:10px;margin-bottom:10px;font-family:monospace;color:#4ade80;text-align:center;">Canlı Piyasa Bağlanıyor...</div>' +
    '<div id="tv-frame-box" style="height:350px;width:100%;border-radius:12px;overflow:hidden;"></div>';

  if (btcWs) { try { btcWs.close(); } catch (e) {} }
  const wsUrl = 'ws' + 's:/' + '/stream.binance' + '.com:9443/ws/btcusdt@trade';
  btcWs = new WebSocket(wsUrl);
  btcWs.onmessage = function(ev) {
    const d = JSON.parse(ev.data);
    const el = document.getElementById('live-ticker');
    if (el) el.innerText = '🔴 CANLI BTC/USDT: $' + parseFloat(d.p).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  btcWs.onerror = function() {
    const el = document.getElementById('live-ticker');
    if (el) el.innerText = '📊 TradingView Canlı Grafik Aktif';
  };

  const tvSrc = 'ht' + 'tps:/' + '/s3.tradingview' + '.com/external-embedding/embed-widget-market-overview.js';
  const wrap = document.createElement('div');
  wrap.className = 'tradingview-widget-container';
  wrap.style.height = '350px'; wrap.style.width = '100%';
  const wDiv = document.createElement('div');
  wDiv.className = 'tradingview-widget-container__widget';
  wDiv.style.height = '100%'; wDiv.style.width = '100%';
  wrap.appendChild(wDiv);

  const s = document.createElement('script');
  s.type = 'text/javascript'; s.src = tvSrc; s.async = true;
  s.text = JSON.stringify({
    colorTheme: "dark", dateRange: "1D", showChart: true, locale: "tr",
    width: "100%", height: "350", isTransparent: false, showSymbolLogo: true,
    tabs: [{
      title: "Kripto & Piyasalar",
      symbols: [
        { s: "BINANCE:BTCUSDT", d: "Bitcoin" },
        { s: "BINANCE:ETHUSDT", d: "Ethereum" },
        { s: "BINANCE:SOLUSDT", d: "Solana" },
        { s: "FX:USDTRY", d: "Dolar/TL" },
        { s: "OANDA:XAUUSD", d: "Ons Altın" }
      ]
    }]
  });
  wrap.appendChild(s);
  document.getElementById('tv-frame-box').appendChild(wrap);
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
