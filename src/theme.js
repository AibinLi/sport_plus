// ─────────────────────────────────────────────────────────────
// theme.js — 所有颜色、字体、全局CSS都在这里
// 修改颜色只需改这一个文件
// ─────────────────────────────────────────────────────────────

export const C = {
  bg:         "#060d0a",
  surface:    "#0b1610",
  surfaceHi:  "#0f1f17",
  border:     "#14261b",
  borderHi:   "#1e3829",
  teal:       "#1D9E75",
  tealGlow:   "rgba(29,158,117,0.10)",
  coral:      "#D85A30",
  coralGlow:  "rgba(216,90,48,0.10)",
  blue:       "#4d9de0",
  blueGlow:   "rgba(77,157,224,0.10)",
  amber:      "#dfa830",
  amberGlow:  "rgba(223,168,48,0.10)",
  purple:     "#a07ee0",
  purpleGlow: "rgba(160,126,224,0.10)",
  green:      "#22c590",
  greenGlow:  "rgba(34,197,144,0.10)",
  text:       "#d6ece3",
  textSec:    "#6b9c85",
  textMuted:  "#2a4035",
  danger:     "#e05555",
  dangerGlow: "rgba(224,85,85,0.10)",
};

export const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500&display=swap');`;

// 注入到每个页面组件的全局样式
export const BASE_CSS = `
  ${FONTS}
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  ::-webkit-scrollbar { width: 3px; }
  ::-webkit-scrollbar-thumb { background: #14261b; border-radius: 2px; }
  @keyframes pulseRing { 0%,100%{transform:scale(1);opacity:0.6} 50%{transform:scale(2.4);opacity:0} }
  @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
  @keyframes spin { to{transform:rotate(360deg)} }
  @keyframes slideIn { from{opacity:0;transform:translateX(12px)} to{opacity:1;transform:translateX(0)} }
  .fade-up { animation: fadeUp 0.4s ease both; }
  .slide-in { animation: slideIn 0.3s ease both; }
  /* Buttons */
  .btn-p { border:none; border-radius:10px; font-family:'DM Sans',sans-serif; font-size:14.5px;
    font-weight:500; cursor:pointer; transition:all 0.18s; padding:12px 26px;
    background:#1D9E75; color:#fff; }
  .btn-p:hover { background:#21b884; transform:translateY(-1px); }
  .btn-p:disabled { opacity:0.35; cursor:not-allowed; transform:none!important; }
  .btn-g { border:1px solid #14261b; border-radius:10px; font-family:'DM Sans',sans-serif;
    font-size:13.5px; cursor:pointer; transition:all 0.18s; padding:10px 18px;
    background:transparent; color:#6b9c85; }
  .btn-g:hover { border-color:#1e3829; color:#d6ece3; }
  .btn-danger { border:1px solid rgba(224,85,85,0.4); border-radius:10px; font-family:'DM Sans',sans-serif;
    font-size:13px; cursor:pointer; padding:9px 16px; background:rgba(224,85,85,0.08); color:#e05555; }
  /* Form elements */
  input, select, textarea {
    background:#0b1610; border:1px solid #14261b; color:#d6ece3;
    padding:11px 14px; border-radius:9px; font-family:'DM Sans',sans-serif;
    font-size:14px; width:100%; outline:none; transition:border 0.18s;
  }
  input:focus, select:focus, textarea:focus { border-color:#1D9E75; }
  textarea { resize:vertical; min-height:110px; line-height:1.65; }
  select option { background:#0d1a14; }
  input::placeholder, textarea::placeholder { color:#2a4035; }
  /* Hover lift */
  .lift { transition:transform 0.2s,border-color 0.2s; cursor:pointer; }
  .lift:hover { transform:translateY(-2px); }
`;
