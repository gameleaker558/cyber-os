let lang = 'tr';

const enData = [
  { t: 'Cloud Shell', d: 'Connect to a real Debian Linux cloud VM with your Google or GitHub account.' },
  { t: 'Live BTC Market', d: 'Real-time Binance BTC/USDT WebSocket stream and TradingView market charts.' },
  { t: 'Claude MCP Studio', d: 'Generate ready-to-use CLAUDE.md and MCP config files for Claude Code.' },
  { t: 'Snake Game', d: 'Control the cyber snake using arrow keys and collect energy nodes.' },
  { t: 'Android 16 OS', d: 'Browser-native Android 16 environment with calculator and local notepad.' },
  { t: 'Nugget iOS Tool', d: 'MobileGestalt feature toggle editor and downloadable .plist generator.' },
  { t: 'Crypto & Pass', d: 'Client-side Base64 encoder and 16-character strong password generator.' },
  { t: 'Repo & System', d: 'Live GitHub repository telemetry and hardware monitor.' },
  { t: 'Synthwave Radio', d: 'Procedural Web Audio API synthwave beat generator for coding sessions.' },
  { t: 'Claude Token', d: 'Token counter and API cost estimator for Claude Haiku, Sonnet, and Opus.' },
  { t: 'Network Ping', d: 'Real-time latency test (ms) for GitHub, Binance, and Cloudflare servers.' },
  { t: 'QR Generator', d: 'Convert any URL or text into a downloadable QR code instantly.' },
  { t: 'Focus Timer', d: '25-minute Pomodoro productivity timer with procedural audio alert.' },
  { t: 'Space Shooter', d: 'Move with Left/Right arrows and press Spacebar to fire!' },
  { t: 'Claude XML Prompt', d: 'Structured Anthropic XML system prompt builder for high-precision outputs.' },
  { t: 'MCP Tool Builder', d: 'Generate standard JSON input_schema definitions for Claude Tool Use.' }
];

const trData = apps.map(a => ({ t: a.t, d: a.d }));

function toggleLang() {
  beep(600, 0.1);
  lang = lang === 'tr' ? 'en' : 'tr';
  const list = lang === 'en' ? enData : trData;
  const cards = document.querySelectorAll('.card');
  apps.forEach((a, i) => {
    if (list[i]) {
      a.t = list[i].t;
      a.d = list[i].d;
      if (cards[i]) cards[i].children[1].innerText = a.t;
    }
  });
  document.getElementById('launch-btn').innerText = lang === 'en' ? 'Launch' : 'Başlat';
  document.getElementById('close-btn').innerText = lang === 'en' ? 'Close (ESC)' : 'Kapat (ESC)';
  sel(cur);
}
