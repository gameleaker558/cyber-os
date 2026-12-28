let snakeLoop = null, sDir = { x: 16, y: 0 };

function renderCloudShell() {
  return '<h2>☁️ Google Cloud Shell Bağlantısı</h2>' +
    '<p style="color:#fca5a5;margin:12px 0;">Kendi Google hesabınızla gerçek Linux sanal makinesine (VM) bağlanın:</p>' +
    '<div style="display:flex;flex-direction:column;gap:12px;margin-top:16px;">' +
    '<a href="https://google.com" target="_blank" style="background:#ef4444;color:#fff;text-decoration:none;padding:14px;border-radius:12px;font-weight:bold;text-align:center;">🚀 Google Cloud Shell Başlat</a>' +
    '<a href="https://google.com" target="_blank" style="background:#7f1d1d;color:#fff;text-decoration:none;padding:14px;border-radius:12px;font-weight:bold;text-align:center;border:1px solid #ef4444;">📦 CyberOS Deposunu Cloud Shell İçinde Aç</a>' +
    '<a href="https://github.com" target="_blank" style="background:#1e293b;color:#fff;text-decoration:none;padding:12px;border-radius:12px;font-weight:bold;text-align:center;">🐙 Alternatif: GitHub Codespaces Aç</a>' +
    '</div>';
}

function loadTradingView() {
  const box = document.getElementById('btc-box');
  if (!box) return;
  box.innerHTML = '<div class="tradingview-widget-container" style="height:360px;width:100%;"><div class="tradingview-widget-container__widget" style="height:100%;width:100%;"></div></div>';
  const s = document.createElement('script');
  s.type = 'text/javascript';
  s.src = 'https://tradingview.com';
  s.async = true;
  s.text = JSON.stringify({
    colorTheme: "dark", dateRange: "1D", showChart: true, locale: "tr",
    width: "100%", height: "360", isTransparent: false, showSymbolLogo: true,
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
  box.querySelector('.tradingview-widget-container').appendChild(s);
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
