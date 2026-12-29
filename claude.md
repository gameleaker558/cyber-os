# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

## Project Overview
**CyberOS 9.0** is a modular, zero-dependency Web Operating System and developer workspace hosted on GitHub Pages (`https://github.io`).

## Module Architecture
- `index.html` & `style.css`: Responsive CSS Grid console shell with keyboard navigation (`ArrowLeft`, `ArrowRight`, `Enter`, `Escape`) and Web Audio API procedural sound synthesis.
- `app1.js` & `app2.js`: Core router, Google Cloud Shell & Codespaces launchers, Binance WebSocket + TradingView market feeds, Android 16 web simulator, iOS MobileGestalt `.plist` generator, and HTML5 Canvas Snake game.
- `app3.js`: Procedural Synthwave Web Audio synthesizer, Claude token/cost estimator (Haiku/Sonnet/Opus), and live network latency monitor.
- `app4.js`: Instant QR code generator, Pomodoro focus timer, and HTML5 Canvas Space Shooter.
- `app5.js`: Anthropic XML system prompt builder and MCP `input_schema` JSON generator.

## Development Rules
- Maintain strict zero-dependency vanilla JS/CSS architecture.
- Keep new modules decoupled in standalone `appN.js` files that register onto the global `apps` array.
