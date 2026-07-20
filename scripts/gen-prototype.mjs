// Filename: scripts/gen-prototype.mjs
// Generates a high-fidelity, data-driven interactive prototype (prototype/prototype.html)
// using REAL router data from public/data/routers.json, styled to the RouterSpec design system.
//
// v0.13.0: Lucide SVG icon system (no emoji), :focus-visible rings, prefers-reduced-motion,
//          AA-compliant muted text contrast, a11y roles/aria-labels, 404 moved out of primary nav.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const VERSION = 'v0.13.0';
const routers = JSON.parse(
  readFileSync(join(root, 'public/data/routers.json'), 'utf-8')
);

// Pick a representative set across brands for the featured grid.
const featured = routers.slice(0, 8).map((r) => ({
  id: r.id,
  brand: r.brand,
  model: r.model,
  wifi_standard: r.wifi_standard,
  cpu: (r.cpu || '').split('(')[0],
  ram: r.ram,
  wireless_speed: r.wireless_speed,
  price_range: r.price_range,
  features: (r.features || []).slice(0, 6),
}));

const brandGradient = {
  'ASUS': 'linear-gradient(135deg,#eff6ff,#e0e7ff)',
  'TP-Link': 'linear-gradient(135deg,#ecfdf5,#d1fae5)',
  '小米': 'linear-gradient(135deg,#fff7ed,#fef3c7)',
  'Xiaomi': 'linear-gradient(135deg,#fff7ed,#fef3c7)',
  '华为': 'linear-gradient(135deg,#fef2f2,#ffe4e6)',
  'Huawei': 'linear-gradient(135deg,#fef2f2,#ffe4e6)',
  'Netgear': 'linear-gradient(135deg,#f8fafc,#f1f5f9)',
  'Linksys': 'linear-gradient(135deg,#ecfeff,#ccfbf1)',
};
const brandBadge = {
  'ASUS': 'color:#2563eb;background:#dbeafe',
  'TP-Link': 'color:#059669;background:#d1fae5',
  '小米': 'color:#ea580c;background:#ffedd5',
  'Xiaomi': 'color:#ea580c;background:#ffedd5',
  '华为': 'color:#dc2626;background:#fee2e2',
  'Huawei': 'color:#dc2626;background:#fee2e2',
  'Netgear': 'color:#475569;background:#f1f5f9',
  'Linksys': 'color:#0891b2;background:#cffafe',
};
const fallbackGradient = 'linear-gradient(135deg,#f4f4f5,#e5e7eb)';
const fallbackBadge = 'color:#52525b;background:#f4f4f5';

const dataJs = JSON.stringify({ featured, brandGradient, brandBadge, fallbackGradient, fallbackBadge });

const css = `
:root{
  --brand-50:#ecfdf5;--brand-100:#d1fae5;--brand-200:#a7f3d0;--brand-300:#6ee7b7;--brand-400:#34d399;
  --brand-500:#10b981;--brand-600:#059669;--brand-700:#047857;--brand-800:#065f46;--brand-900:#064e3b;
  --bg:#fafafa;--card:#ffffff;--text:#18181b;--muted:#52525b;--border:#e4e4e7;
  --header-bg:rgba(255,255,255,.8);--chip:#f4f4f5;
}
.dark{--bg:#09090b;--card:#18181b;--text:#fafafa;--muted:#a1a1aa;--border:#27272a;--header-bg:rgba(9,9,11,.8);--chip:#27272a;}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans",sans-serif;-webkit-font-smoothing:antialiased;background:var(--bg);color:var(--text);min-height:100vh}
a{color:inherit;text-decoration:none}
.gradient-text{background:linear-gradient(135deg,#059669 0%,#10b981 50%,#34d399 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.container{max-width:1280px;margin:0 auto;padding:0 16px}
/* Focus visibility (a11y) */
a:focus-visible,button:focus-visible,input:focus-visible,.btn:focus-visible,.icon-btn:focus-visible,.op-btn:focus-visible,.nav a:focus-visible,.mnav a:focus-visible,.ptool button:focus-visible,.modal .mclose:focus-visible{outline:2px solid var(--brand-600);outline-offset:2px}
.dark a:focus-visible,.dark button:focus-visible,.dark input:focus-visible{outline-color:var(--brand-400)}
/* Header */
header{position:sticky;top:0;z-index:50;background:var(--header-bg);backdrop-filter:blur(24px);border-bottom:1px solid color-mix(in srgb,var(--border) 60%,transparent)}
.h-inner{display:flex;align-items:center;justify-content:space-between;height:56px}
.logo{display:flex;align-items:center;gap:10px;font-weight:800;font-size:18px;letter-spacing:-.02em}
.logo-mark{width:32px;height:32px;border-radius:8px;background:linear-gradient(135deg,var(--brand-500),var(--brand-600));box-shadow:0 1px 2px rgba(5,150,105,.25);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800}
.nav{display:flex;gap:4px}
.nav a{padding:8px 12px;border-radius:8px;font-size:14px;font-weight:500;color:var(--muted);transition:color .2s}
.nav a:hover{color:var(--text)}
.nav a.active{color:var(--brand-600)}
.dark .nav a.active{color:var(--brand-400)}
.actions{display:flex;align-items:center;gap:8px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:9999px;font-weight:600;font-size:14px;padding:10px 20px;cursor:pointer;border:none;transition:all .2s}
.btn svg{width:18px;height:18px;flex-shrink:0}
.btn-primary{background:var(--brand-600);color:#fff;box-shadow:0 1px 2px rgba(5,150,105,.2)}
.btn-primary:hover{background:var(--brand-500);box-shadow:0 10px 25px -5px rgba(5,150,105,.25)}
.btn-secondary{background:var(--card);color:var(--text);border:1px solid var(--border)}
.btn-secondary:hover{background:color-mix(in srgb,var(--card) 80%,#000 5%)}
.btn:active{transform:scale(.98)}
.icon-btn{width:36px;height:36px;border-radius:9999px;display:flex;align-items:center;justify-content:center;background:var(--card);border:1px solid var(--border);cursor:pointer;color:var(--muted)}
.icon-btn svg{width:18px;height:18px}
.icon-btn:hover{color:var(--text)}
/* Hero */
.hero{position:relative;overflow:hidden}
.hero-bg{position:absolute;inset:0;background:linear-gradient(135deg,var(--brand-50),#fff 40%,color-mix(in srgb,var(--brand-50) 30%,transparent))}
.dark .hero-bg{background:linear-gradient(135deg,#0c1a14,#09090b 40%,rgba(16,185,129,.06))}
.dots{position:absolute;inset:0;opacity:.04;background-image:radial-gradient(circle,#059669 1px,transparent 1px);background-size:24px 24px}
.ring{position:absolute;border-radius:9999px;border:6px solid color-mix(in srgb,var(--brand-400) 20%,transparent)}
.hero-inner{position:relative;text-align:center;padding:64px 16px 80px}
.badge-pill{display:inline-flex;align-items:center;gap:8px;padding:8px 16px;border-radius:9999px;background:var(--brand-100);color:var(--brand-700);font-size:14px;font-weight:600;margin-bottom:24px}
.badge-pill svg{width:16px;height:16px;flex-shrink:0}
.dark .badge-pill{color:var(--brand-300)}
.hero h1{font-size:clamp(36px,6vw,64px);line-height:1.05;font-weight:800;letter-spacing:-.03em}
.hero p.sub{margin:20px auto 0;max-width:640px;color:var(--muted);font-size:clamp(15px,2vw,20px);line-height:1.6}
.hero-cta{margin-top:32px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.trust{margin-top:24px;display:flex;gap:16px;justify-content:center;color:var(--muted);font-size:13px;flex-wrap:wrap}
.trust-item{display:inline-flex;align-items:center;gap:6px}
.trust-item svg{width:14px;height:14px;flex-shrink:0}
/* Sections */
section.block{padding:64px 0}
.section-head{text-align:center;margin-bottom:40px}
.section-head h2{font-size:clamp(24px,3vw,36px);font-weight:800;letter-spacing:-.02em}
.section-head p{margin-top:12px;color:var(--muted)}
/* Stats */
.stats{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
@media(min-width:768px){.stats{grid-template-columns:repeat(4,1fr)}}
.stat{border:1px solid var(--border);background:var(--card);border-radius:16px;padding:24px;text-align:center;transition:all .3s}
.stat:hover{border-color:rgba(5,150,105,.4);box-shadow:0 4px 20px rgba(5,150,105,.1);transform:translateY(-2px)}
.stat .v{font-size:clamp(28px,4vw,44px);font-weight:800}
.stat .l{color:var(--muted);font-size:13px;margin-top:6px}
/* Features */
.features{display:grid;grid-template-columns:1fr;gap:24px}
@media(min-width:768px){.features{grid-template-columns:repeat(3,1fr)}}
.feature{border:1px solid var(--border);background:var(--card);border-radius:16px;padding:32px;text-align:center;transition:all .3s}
.feature:hover{border-color:rgba(5,150,105,.3);box-shadow:0 10px 30px -12px rgba(0,0,0,.15)}
.feature .ic{width:56px;height:56px;border-radius:16px;display:flex;align-items:center;justify-content:center;margin:0 auto 20px}
.feature .ic svg{width:28px;height:28px;flex-shrink:0}
.feature h3{font-size:18px;font-weight:700;margin-bottom:8px}
.feature p{color:var(--muted);font-size:14px;line-height:1.6}
/* Grid */
.grid{display:grid;grid-template-columns:1fr;gap:16px}
@media(min-width:640px){.grid{grid-template-columns:repeat(2,1fr)}}
@media(min-width:1024px){.grid{grid-template-columns:repeat(3,1fr)}}
@media(min-width:1280px){.grid{grid-template-columns:repeat(4,1fr)}}
.card{position:relative;border:1px solid var(--border);background:var(--card);border-radius:24px;overflow:hidden;transition:all .3s}
.card:hover{transform:translateY(-2px);box-shadow:0 10px 25px -5px rgba(0,0,0,.1)}
.card .img{position:relative;aspect-ratio:4/3;overflow:hidden}
.card .img .ph{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:20px;opacity:.85}
.card .wifi{position:absolute;left:12px;bottom:12px;background:rgba(5,150,105,.9);color:#fff;font-size:11px;font-weight:700;padding:4px 10px;border-radius:9999px;backdrop-filter:blur(4px)}
.card .ops{position:absolute;top:12px;right:12px;display:flex;flex-direction:column;gap:6px}
.op-btn{width:32px;height:32px;border-radius:9999px;background:rgba(255,255,255,.9);display:flex;align-items:center;justify-content:center;cursor:pointer;border:none;color:#52525b;backdrop-filter:blur(4px)}
.op-btn svg{width:16px;height:16px}
.op-btn:hover{background:var(--brand-600);color:#fff}
.op-btn.on{background:var(--brand-600);color:#fff}
.card .body{padding:16px 20px}
.brand-badge{display:inline-block;font-size:12px;font-weight:600;padding:2px 8px;border-radius:6px;margin-bottom:8px}
.card h3{font-size:16px;font-weight:700;margin-bottom:12px}
.spec-row{display:flex;justify-content:space-between;font-size:13px;color:var(--muted);margin:4px 0}
.spec-row .mono{font-family:ui-monospace,monospace;color:var(--text)}
/* Compare empty */
.empty{text-align:center;padding:64px 16px}
.empty .ico{width:128px;height:128px;border-radius:9999px;background:linear-gradient(135deg,#f4f4f5,#e5e7eb);display:flex;align-items:center;justify-content:center;margin:0 auto 24px;color:#a1a1aa}
.empty .ico svg{width:48px;height:48px}
.dark .empty .ico{background:linear-gradient(135deg,#27272a,#3f3f46)}
.empty h2{font-size:24px;font-weight:800}
.empty p{color:var(--muted);margin:12px auto 24px;max-width:420px}
/* 404 */
.e404{text-align:center;padding:80px 16px}
.e404 .big{font-size:120px;font-weight:900;color:rgba(24,24,27,.08);line-height:1}
.dark .e404 .big{color:rgba(250,250,250,.08)}
/* Footer */
footer{border-top:1px solid var(--border);background:var(--card);padding:40px 0;margin-top:40px}
.foot-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:32px}
@media(min-width:768px){.foot-grid{grid-template-columns:repeat(4,1fr)}}
.foot-grid h4{font-size:14px;font-weight:700;margin-bottom:16px}
.foot-grid a{display:flex;align-items:center;gap:6px;color:var(--muted);font-size:14px;margin-bottom:8px}
.foot-grid a:hover{color:var(--text)}
.foot-bottom{display:flex;justify-content:space-between;align-items:center;margin-top:32px;padding-top:32px;border-top:1px solid var(--border);color:var(--muted);font-size:13px;flex-wrap:wrap;gap:12px}
.ver{background:var(--chip);padding:4px 8px;border-radius:6px;font-family:ui-monospace,monospace;font-size:12px}
/* Mobile nav */
.mnav{position:fixed;bottom:0;left:0;right:0;z-index:40;background:var(--header-bg);backdrop-filter:blur(24px);border-top:1px solid var(--border);display:flex;justify-content:space-around;padding:8px 0;padding-bottom:calc(8px + env(safe-area-inset-bottom))}
@media(min-width:768px){.mnav{display:none}}
.mnav a{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:10px;color:var(--muted);padding:8px 12px;border-radius:8px}
.mnav a svg{width:20px;height:20px;flex-shrink:0}
.mnav a.active{color:var(--brand-600)}
.mnav a span{font-size:10px;font-weight:500}
/* Prototype toolbar */
.ptool{position:fixed;top:64px;right:12px;z-index:60;display:flex;flex-direction:column;gap:4px;background:var(--card);border:1px solid var(--border);border-radius:12px;padding:6px;box-shadow:0 10px 30px -12px rgba(0,0,0,.2)}
.ptool button{font-size:12px;padding:6px 10px;border-radius:8px;border:none;background:transparent;color:var(--muted);cursor:pointer;text-align:left;display:flex;align-items:center;gap:6px}
.ptool button:hover{background:var(--chip);color:var(--text)}
/* Modal */
.modal-backdrop{position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.5);backdrop-filter:blur(4px);display:none;align-items:center;justify-content:center;padding:16px}
.modal-backdrop.show{display:flex}
.modal{width:100%;max-width:640px;max-height:90vh;overflow-y:auto;background:var(--card);border-radius:24px;position:relative;animation:scaleIn .3s cubic-bezier(.16,1,.3,1)}
@keyframes scaleIn{from{opacity:0;transform:scale(.95) translateY(10px)}to{opacity:1;transform:scale(1) translateY(0)}}
.modal .mimg{position:relative;aspect-ratio:4/3}
.modal .mimg .ph{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:24px}
.modal .mbody{padding:24px 32px}
.modal .mclose{position:absolute;top:12px;right:12px;width:40px;height:40px;border-radius:9999px;background:rgba(255,255,255,.9);border:none;cursor:pointer;color:var(--text);display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,.15)}
.modal .mclose svg{width:18px;height:18px}
.mspecs{display:grid;grid-template-columns:1fr;gap:12px;margin:20px 0}
@media(min-width:640px){.mspecs{grid-template-columns:1fr 1fr}}
.mspec{border:1px solid var(--border);border-radius:12px;padding:12px;display:flex;align-items:center;gap:12px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}
.chip{background:var(--chip);color:var(--muted);font-size:12px;padding:4px 12px;border-radius:9999px}
.page{display:none}
.page.active{display:block}
.anim{opacity:0;transform:translateY(20px);animation:slideUp .5s ease-out forwards}
@keyframes slideUp{to{opacity:1;transform:translateY(0)}}
/* Respect reduced-motion preference */
@media (prefers-reduced-motion: reduce){
  *{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important;scroll-behavior:auto!important}
  .anim{animation:none;opacity:1;transform:none}
}
`;

const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>RouterSpec · 高保真可交互原型 (${VERSION})</title>
<style>${css}</style>
</head>
<body>
<header>
  <div class="container h-inner">
    <a class="logo" href="#"><span class="logo-mark">@</span>Router<span class="gradient-text">Spec</span></a>
    <nav class="nav" id="topnav" aria-label="主导航">
      <a href="#" data-page="home" class="active">首页</a>
      <a href="#" data-page="list">路由器</a>
      <a href="#" data-page="compare">对比</a>
    </nav>
    <div class="actions">
      <button class="icon-btn" id="themeBtn" aria-label="切换主题" title="切换主题"></button>
      <a class="btn btn-primary" href="#" data-page="compare" style="padding:8px 16px;font-size:13px">对比栏</a>
    </div>
  </div>
</header>

<div class="ptool" id="ptool" aria-label="原型状态导航">
  <button data-page="home">▸ 首页 Hero</button>
  <button data-page="list">▸ 列表 / 筛选</button>
  <button data-page="compare">▸ 对比空状态</button>
  <button data-page="404">▸ 404 页面</button>
</div>

<!-- HOME -->
<div class="page active" id="page-home">
  <section class="hero">
    <div class="hero-bg"></div><div class="dots"></div>
    <div class="ring" style="top:48px;right:48px;width:256px;height:256px"></div>
    <div class="hero-inner container">
      <div class="badge-pill anim" id="bpill"></div>
      <h1 class="anim" style="animation-delay:.05s">专业路由器硬件参数<br><span class="gradient-text">查询与对比平台</span></h1>
      <p class="sub anim" style="animation-delay:.1s">涵盖 CPU、内存、闪存、无线芯片、端口配置等 50+ 项详细参数，轻松找到最适合您的路由器。</p>
      <div class="hero-cta anim" style="animation-delay:.15s">
        <a class="btn btn-primary" href="#" data-page="list" id="ctaPrimary">浏览全部路由器</a>
        <a class="btn btn-secondary" href="#" data-page="compare">开始对比</a>
      </div>
      <div class="trust anim" id="trust" style="animation-delay:.2s"></div>
    </div>
  </section>

  <section class="block container">
    <div class="stats" id="stats"></div>
  </section>

  <section class="block container" style="background:var(--bg)">
    <div class="section-head"><h2>为什么选择 RouterSpec？</h2><p>我们提供最全面的路由器参数数据，帮助您做出明智的购买决策。</p></div>
    <div class="features" id="features"></div>
  </section>

  <section class="block container">
    <div class="section-head" style="text-align:left;display:flex;justify-content:space-between;align-items:end">
      <div><h2>热门推荐</h2><p>最受欢迎的路由器型号</p></div>
      <a class="btn btn-secondary" href="#" data-page="list" id="viewAll" style="padding:8px 16px;font-size:13px">查看全部</a>
    </div>
    <div class="grid" id="home-grid"></div>
  </section>
</div>

<!-- LIST -->
<div class="page" id="page-list">
  <section class="block container">
    <div class="section-head"><h2>全部路由器</h2><p>支持搜索、品牌 / WiFi 标准筛选与排序。</p></div>
    <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:24px;align-items:center">
      <input id="search" placeholder="搜索型号或品牌…" aria-label="搜索路由器" style="flex:1;min-width:200px;border:1px solid var(--border);background:var(--card);border-radius:12px;padding:12px 16px;color:var(--text);font-size:14px">
      <button class="btn btn-secondary" style="padding:10px 16px">品牌 ▾</button>
      <button class="btn btn-secondary" style="padding:10px 16px">WiFi 标准 ▾</button>
      <button class="btn btn-secondary" style="padding:10px 16px">排序 ▾</button>
    </div>
    <div class="grid" id="list-grid"></div>
    <div style="display:flex;justify-content:center;gap:6px;margin-top:32px" aria-hidden="true">
      <span style="width:16px;height:6px;border-radius:9999px;background:var(--brand-500)"></span>
      <span style="width:6px;height:6px;border-radius:9999px;background:#d4d4d8"></span>
      <span style="width:6px;height:6px;border-radius:9999px;background:#d4d4d8"></span>
    </div>
  </section>
</div>

<!-- COMPARE EMPTY -->
<div class="page" id="page-compare">
  <section class="block container"><div class="empty">
    <div class="ico" id="emptyIco"></div>
    <h2>还没有选择路由器</h2>
    <p>选择最多 4 款路由器进行参数对比，快速找到最强路由。</p>
    <a class="btn btn-primary" href="#" data-page="list">浏览路由器</a>
  </div></section>
</div>

<!-- 404 -->
<div class="page" id="page-404">
  <section class="e404 container">
    <div class="big">404</div>
    <h2 style="font-size:24px;font-weight:800;margin-top:8px">页面走丢了</h2>
    <p style="color:var(--muted);margin:12px 0 24px">您访问的页面不存在或已被移动。</p>
    <a class="btn btn-primary" href="#" data-page="home">返回首页</a>
  </section>
</div>

<footer>
  <div class="container">
    <div class="foot-grid">
      <div><div class="logo" style="margin-bottom:16px"><span class="logo-mark">@</span>Router<span class="gradient-text">Spec</span></div><p style="color:var(--muted);font-size:14px">专业的路由器硬件参数数据库。</p></div>
      <div><h4>快速链接</h4><a href="#" data-page="home">首页</a><a href="#" data-page="list">全部路由器</a><a href="#" data-page="compare">对比工具</a></div>
      <div><h4>关于</h4><a href="#">免责声明</a><a href="#">使用说明</a></div>
      <div><h4>数据</h4><p style="color:var(--muted);font-size:14px">103 款路由器<br>15 个品牌<br>持续更新</p></div>
    </div>
    <div class="foot-bottom"><span>© 2026 RouterSpec</span><span class="ver">${VERSION}</span></div>
  </div>
</footer>

<nav class="mnav" id="mnav" aria-label="底部导航"></nav>

<div class="modal-backdrop" id="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
  <div class="modal">
    <button class="mclose" id="modalClose" aria-label="关闭预览"></button>
    <div id="modalContent"></div>
  </div>
</div>

<script>
// Lucide-style inline SVG icon set (stroke = currentColor). No emoji icons.
var ICONS = {
  zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  'bar-chart':'<line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/>',
  shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m19.07 19.07 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m17.66 6.34-1.41-1.41"/>',
  moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  grid:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  'arrow-left-right':'<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',
  'help-circle':'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',
  eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  'arrow-right':'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  'check-circle':'<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'
};
function icon(name,size){size=size||20;return '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICONS[name]||'')+'</svg>';}

var DATA = __DATA__;
var R = DATA.featured, BG = DATA.brandGradient, BB = DATA.brandBadge, FBg = DATA.fallbackGradient, FBb = DATA.fallbackBadge;
function grad(b){return BG[b]||FBg;}
function badge(b){return BB[b]||FBb;}
function card(r){
  return '<div class="card">'+
    '<div class="img" style="background:'+grad(r.brand)+'"><div class="ph">'+r.brand.charAt(0)+'</div>'+
    '<div class="wifi">'+r.wifi_standard+'</div>'+
    '<div class="ops"><button class="op-btn" aria-label="加入对比" title="对比">'+icon('plus',16)+'</button><button class="op-btn" data-qv="'+r.id+'" aria-label="快速预览" title="快速预览">'+icon('eye',16)+'</button></div>'+
    '</div>'+
    '<div class="body"><span class="brand-badge" style="'+badge(r.brand)+'">'+r.brand+'</span>'+
    '<h3>'+r.model+'</h3>'+
    '<div class="spec-row"><span>CPU</span><span class="mono">'+r.cpu+'</span></div>'+
    '<div class="spec-row"><span>RAM</span><span class="mono">'+r.ram+'</span></div>'+
    '<div class="spec-row"><span>无线速率</span><span class="mono">'+r.wireless_speed.split(' ')[0]+'</span></div>'+
    '</div></div>';
}
function renderGrid(el){el.innerHTML = R.map(card).join('');}
renderGrid(document.getElementById('home-grid'));
renderGrid(document.getElementById('list-grid'));
document.getElementById('stats').innerHTML =
  [['103','款路由器'],['15','个品牌'],['50+','项参数'],['24/7','在线查询']].map(function(s){
    return '<div class="stat"><div class="v gradient-text">'+s[0]+'</div><div class="l">'+s[1]+'</div></div>';
  }).join('');
document.getElementById('features').innerHTML = [
  ['bar-chart','详细参数对比','支持同时对比最多 4 款路由器，50+ 项参数一目了然','#059669','#d1fae5'],
  ['zap','极速响应','优化的数据架构，毫秒级查询响应，无需等待','#2563eb','#dbeafe'],
  ['shield','数据安全可靠','所有数据本地存储，保护您的隐私安全','#7c3aed','#ede9fe']
].map(function(f){
  return '<div class="feature"><div class="ic" style="background:'+f[4]+';color:'+f[3]+'">'+icon(f[0],28)+'</div><h3>'+f[1]+'</h3><p>'+f[2]+'</p></div>';
}).join('');

// Static icon injection (single source of truth)
document.getElementById('themeBtn').innerHTML = icon('moon',18);
document.getElementById('bpill').innerHTML = icon('check-circle',16)+'<span>支持 103 款路由器 · 15 个品牌</span>';
document.getElementById('trust').innerHTML = ['数据每日校验','完全免费','无需注册'].map(function(t){
  return '<span class="trust-item">'+icon('check',14)+t+'</span>';
}).join('');
document.getElementById('ctaPrimary').innerHTML = '浏览全部路由器 '+icon('arrow-right',18);
document.getElementById('viewAll').innerHTML = '查看全部 '+icon('arrow-right',16);
document.getElementById('emptyIco').innerHTML = icon('arrow-left-right',48);
document.getElementById('modalClose').innerHTML = icon('x',18);
document.getElementById('mnav').innerHTML = [['home','首页',true],['list','路由',false],['compare','对比',false],['404','404',false]].map(function(m){
  return '<a href="#" data-page="'+m[0]+'"'+(m[2]?' class="active"':'')+'>'+icon(m[0]==='404'?'help-circle':m[0],20)+'<span>'+m[1]+'</span></a>';
}).join('');

// Page switching
function showPage(p){
  document.querySelectorAll('.page').forEach(function(x){x.classList.remove('active');});
  document.getElementById('page-'+p).classList.add('active');
  document.querySelectorAll('[data-page]').forEach(function(a){
    a.classList.toggle('active', a.getAttribute('data-page')===p && (a.closest('#topnav')||a.closest('#mnav')||a.closest('#ptool')));
  });
  window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('[data-page]').forEach(function(a){
  a.addEventListener('click',function(e){e.preventDefault();showPage(a.getAttribute('data-page'));});
});

// Theme toggle (swap icon)
document.getElementById('themeBtn').addEventListener('click',function(){
  var isDark = document.documentElement.classList.toggle('dark');
  document.getElementById('themeBtn').innerHTML = icon(isDark?'sun':'moon',18);
});

// Quick view
function openModal(id){
  var r = R.find(function(x){return x.id===id;});
  if(!r) return;
  var chips = (r.features||[]).map(function(f){return '<span class="chip">'+f+'</span>';}).join('');
  document.getElementById('modalContent').innerHTML =
    '<div class="mimg" style="background:'+grad(r.brand)+'"><div class="ph">'+r.brand.charAt(0)+'</div>'+
    '<div class="wifi" style="position:absolute;left:12px;bottom:12px;background:rgba(5,150,105,.9);color:#fff;font-size:11px;font-weight:700;padding:4px 10px;border-radius:9999px">'+r.wifi_standard+'</div></div>'+
    '<div class="mbody"><span class="brand-badge" style="'+badge(r.brand)+'">'+r.brand+'</span>'+
    '<h2 id="modalTitle" style="font-size:24px;font-weight:800;margin:8px 0">'+r.model+'</h2>'+
    '<p style="color:var(--muted);font-size:14px">'+r.price_range+'</p>'+
    '<div class="mspecs">'+
      mspec('无线速率',r.wireless_speed)+mspec('CPU',r.cpu)+mspec('内存',r.ram)+mspec('标准',r.wifi_standard)+
    '</div>'+
    '<div class="chips">'+chips+'</div>'+
    '<div style="display:flex;gap:12px"><a class="btn btn-primary" href="#" style="flex:1">查看详情 '+icon('arrow-right',16)+'</a><a class="btn btn-secondary" href="#" style="flex:1">加入对比</a></div>'+
    '</div>';
  document.getElementById('modal').classList.add('show');
  document.body.style.overflow='hidden';
}
function mspec(k,v){return '<div class="mspec"><div><div style="font-size:12px;color:var(--muted)">'+k+'</div><div style="font-family:ui-monospace,monospace;font-size:14px">'+v+'</div></div></div>';}
document.addEventListener('click',function(e){
  var t = e.target.closest('[data-qv]');
  if(t){openModal(t.getAttribute('data-qv'));}
});
document.getElementById('modalClose').addEventListener('click',closeModal);
document.getElementById('modal').addEventListener('click',function(e){if(e.target===this)closeModal();});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeModal();});
function closeModal(){document.getElementById('modal').classList.remove('show');document.body.style.overflow='';}
</script>
</body>
</html>`;

const out = html.replace('__DATA__', dataJs);
writeFileSync(join(root, 'prototype', 'prototype.html'), out, 'utf-8');
console.log('✅ prototype/prototype.html generated with', featured.length, 'real routers ·', VERSION);
