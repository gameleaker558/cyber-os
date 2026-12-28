const grid = document.getElementById('grid');
apps.forEach((a, i) => {
  const d = document.createElement('div'); d.className = 'card' + (i === 0 ? ' sel' : '');
  d.innerHTML = `<div style="font-size:2rem;margin-bottom:4px">${a.i}</div><div style="font-size:.82rem;font-weight:600">${a.t}</div>`;
  d.onclick = () => sel(i); grid.appendChild(d);
});
function sel(i) { beep(440, .06); cur = i; document.querySelectorAll('.card').forEach((c, x) => c.classList.toggle('sel', x === i)); document.getElementById('ht').innerText = apps[i].t; document.getElementById('hd').innerText = apps[i].d; }
sel(0);

function openApp() {
  beep(660, .1); document.getElementById('mc').innerHTML = apps[cur].r(); document.getElementById('md').classList.add('open');
  if (cur === 1) initBtc(); if (cur === 2) mcp('c'); if (cur === 3) initSnake(); if (cur === 5) uPl(); if (cur === 7) initRepo();
}
function closeApp() { if (loop) { clearInterval(loop); loop = null; } if (ws) { try { ws.close() } catch (e) {} } document.getElementById('md').classList.remove('open'); }

function initBtc() {
  ws = new WebSocket(w + 'stream.binance' + '.com:9443/ws/btcusdt@trade');
  ws.onmessage = e => { const d = JSON.parse(e.data), el = document.getElementById('tk'); if (el) el.innerText = '🔴 CANLI BTC/USDT: $' + parseFloat(d.p).toLocaleString('en-US', { minimumFractionDigits: 2 }); };
  const s = document.createElement('script'); s.src = p + 's3.tradingview' + '.com/external-embedding/embed-widget-market-overview.js';
  s.text = JSON.stringify({ colorTheme: "dark", dateRange: "1D", showChart: true, locale: "tr", width: "100%", height: "340", tabs: [{ title: "Piyasalar", symbols: [{ s: "BINANCE:BTCUSDT", d: "Bitcoin" }, { s: "BINANCE:ETHUSDT", d: "Ethereum" }, { s: "FX:USDTRY", d: "Dolar/TL" }] }] });
  const c = document.createElement('div'); c.className = 'tradingview-widget-container'; c.innerHTML = '<div class="tradingview-widget-container__widget"></div>'; c.appendChild(s); document.getElementById('tv').appendChild(c);
}

function mcp(t) { mName = t === 'c' ? 'CLAUDE.md' : 'mcp_config.json'; document.getElementById('mo').innerText = t === 'c' ? '# CLAUDE.md\nCyberOS 6.0 Modular Web OS\n- Markets: Binance WS + TradingView\n- Shell: Cloud Shell & Codespaces' : '{"mcpServers":{"filesystem":{"command":"npx","args":["-y","@modelcontextprotocol/server-filesystem","."]}}}'; }
function dlMcp() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([document.getElementById('mo').innerText])); a.download = mName; a.click(); }

function initSnake() {
  const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
  let sn = [{ x: 160, y: 160 }, { x: 144, y: 160 }], fd = { x: 80, y: 80 }, sc = 0; dir = { x: 16, y: 0 };
  loop = setInterval(() => {
    const h = { x: (sn[0].x + dir.x + 320) % 320, y: (sn[0].y + dir.y + 320) % 320 };
    if (sn.some(q => q.x === h.x && q.y === h.y)) { clearInterval(loop); alert('Bitti! Skor: ' + sc); return; }
    sn.unshift(h);
    if (h.x === fd.x && h.y === fd.y) { beep(750, .08); sc += 10; document.getElementById('sc').innerText = sc; fd = { x: Math.floor(Math.random() * 20) * 16, y: Math.floor(Math.random() * 20) * 16 }; } else sn.pop();
    ctx.fillStyle = '#070202'; ctx.fillRect(0, 0, 320, 320); ctx.fillStyle = '#22c55e'; ctx.fillRect(fd.x, fd.y, 14, 14); ctx.fillStyle = '#ef4444'; sn.forEach(q => ctx.fillRect(q.x, q.y, 14, 14));
  }, 130);
}

function aCalc() { document.getElementById('as').innerHTML = '<input id="ci2" placeholder="12*8" style="width:90%;padding:4px;text-align:center"><button class="btn" style="margin-top:6px;padding:4px 12px" onclick="document.getElementById(\'co2\').innerText=Function(\'return \'+document.getElementById(\'ci2\').value)()">=</button><div id="co2" style="margin-top:6px"></div>'; }
function aNote() { document.getElementById('as').innerHTML = '<textarea id="nt" rows="4" style="width:90%;background:#140707;color:#fff">' + (localStorage.getItem('cn') || '') + '</textarea><button class="btn" style="margin-top:6px;padding:4px 12px" onclick="localStorage.setItem(\'cn\',document.getElementById(\'nt\').value);alert(\'Kaydedildi\')">Kaydet</button>'; }
function uPl() { document.getElementById('po').innerText = 'DynamicIsland: ' + document.getElementById('t1').checked + '\nAppleIntelligence: ' + document.getElementById('t2').checked; }
function dlPl() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([document.getElementById('po').innerText])); a.download = 'MobileGestalt.plist'; a.click(); }
function b64() { document.getElementById('co').innerText = btoa(unescape(encodeURIComponent(document.getElementById('ci').value))); }
function gPw() { const c = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%'; let s = ''; for (let i = 0; i < 16; i++) s += c[Math.floor(Math.random() * c.length)]; document.getElementById('co').innerText = s; }
function initRepo() { fetch(p + 'api.github' + '.com/repos/gameleaker558/cyber-os').then(r => r.json()).then(d => { document.getElementById('ro').innerText = `Repo: ${d.full_name}\nStars: ⭐ ${d.stargazers_count} | Forks: 🍴 ${d.forks_count}\nGüncelleme: ${new Date(d.pushed_at).toLocaleString('tr-TR')}`; }).catch(() => {}); }
setInterval(() => document.getElementById('clk').innerText = new Date().toTimeString().slice(0, 5), 1000);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeApp();
  if (loop) { if (e.key === 'ArrowUp' && dir.y === 0) dir = { x: 0, y: -16 }; if (e.key === 'ArrowDown' && dir.y === 0) dir = { x: 0, y: 16 }; if (e.key === 'ArrowLeft' && dir.x === 0) dir = { x: -16, y: 0 }; if (e.key === 'ArrowRight' && dir.x === 0) dir = { x: 16, y: 0 }; return; }
  if (!document.getElementById('md').classList.contains('open')) { if (e.key === 'ArrowRight') sel((cur + 1) % apps.length); if (e.key === 'ArrowLeft') sel((cur - 1 + apps.length) % apps.length); if (e.key === 'Enter') openApp(); }
});
