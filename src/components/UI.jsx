// ─────────────────────────────────────────────────────────────
// components/UI.jsx — 可复用的基础 UI 组件
// 所有页面都从这里引入，保持视觉统一
// ─────────────────────────────────────────────────────────────
import { C } from "../theme";

// ── 动态圆点（在线状态指示器）─────────────────────────────────
export function Pulse({ color = C.teal, size = 8 }) {
  return (
    <span style={{ position:"relative", display:"inline-block", width:size, height:size, flexShrink:0 }}>
      <span style={{ position:"absolute", inset:0, borderRadius:"50%", background:color,
        animation:"pulseRing 2s ease-in-out infinite", opacity:0.5 }} />
      <span style={{ position:"absolute", inset:1.5, borderRadius:"50%", background:color }} />
    </span>
  );
}

// ── 标签徽章 ──────────────────────────────────────────────────
export function Tag({ label, color, bg, small }) {
  return (
    <span style={{
      fontSize: small ? 9.5 : 10.5,
      letterSpacing:"0.08em", fontWeight:600,
      padding: small ? "2px 7px" : "3px 9px",
      borderRadius:5,
      background: bg || `${color}1a`,
      color: color,
      fontFamily:"'Syne',sans-serif",
      whiteSpace:"nowrap",
    }}>{label}</span>
  );
}

// ── 强度条 ──────────────────────────────────────────────────
export function IntensityBar({ value, color }) {
  const auto = value > 75 ? C.coral : value > 45 ? C.teal : C.blue;
  return (
    <div style={{ display:"flex", alignItems:"center", gap:6 }}>
      <div style={{ flex:1, height:2.5, background:C.border, borderRadius:99, overflow:"hidden" }}>
        <div style={{ width:`${value}%`, height:"100%", background: color || auto,
          borderRadius:99, transition:"width 0.5s ease" }} />
      </div>
      <span style={{ fontSize:10, color:C.textSec, minWidth:24,
        fontFamily:"'Syne',sans-serif", fontWeight:600 }}>{value}%</span>
    </div>
  );
}

// ── 完成状态圆圈 ─────────────────────────────────────────────
export function CheckCircle({ done, color = C.teal }) {
  return (
    <div style={{ width:18, height:18, borderRadius:"50%",
      background: done ? color : "transparent",
      border: `1px solid ${done ? color : C.borderHi}`,
      display:"flex", alignItems:"center", justifyContent:"center",
      transition:"all 0.3s", flexShrink:0 }}>
      {done && (
        <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
          <path d="M1 3l2 2 4-4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
    </div>
  );
}

// ── 星级难度 ─────────────────────────────────────────────────
export function DifficultyStars({ level, max = 5 }) {
  return (
    <div style={{ display:"flex", gap:2, alignItems:"center" }}>
      {Array.from({ length: max }, (_, i) => (
        <div key={i} style={{ width:6, height:6, borderRadius:"50%",
          background: i < level ? C.amber : C.border,
          transition:"background 0.2s" }} />
      ))}
    </div>
  );
}

// ── 顶部导航栏 ───────────────────────────────────────────────
export function NavBar({ stepNum, onHome }) {
  return (
    <nav style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
      padding:"18px 40px", borderBottom:`1px solid ${C.border}`,
      position:"sticky", top:0, background:C.bg, zIndex:20 }}>
      {/* Logo */}
      <div style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer" }}
        onClick={onHome}>
        <div style={{ width:32, height:32, borderRadius:8, background:C.teal,
          display:"flex", alignItems:"center", justifyContent:"center" }}>
          <svg width="17" height="17" viewBox="0 0 18 18" fill="none">
            <path d="M9 2L3 7v9h4v-5h4v5h4V7L9 2z" stroke="#fff" strokeWidth="1.4"
              strokeLinejoin="round" fill="none"/>
            <circle cx="9" cy="10" r="1.8" fill="#fff"/>
          </svg>
        </div>
        <span style={{ fontFamily:"'Syne',sans-serif", fontSize:17, fontWeight:800,
          letterSpacing:"-0.03em", color:C.text }}>
          Neuro<span style={{ color:C.teal }}>Fit</span>
        </span>
      </div>

      {/* Step indicator */}
      {stepNum && (
        <div style={{ display:"flex", gap:5, alignItems:"center" }}>
          {[1,2,3].map(i => (
            <div key={i} style={{ width: i <= stepNum ? 22 : 8, height:3.5, borderRadius:99,
              background: i <= stepNum ? C.teal : C.border, transition:"all 0.3s" }} />
          ))}
          <span style={{ fontSize:11.5, color:C.textSec, marginLeft:8,
            fontFamily:"'Syne',sans-serif" }}>步骤 {stepNum}/3</span>
        </div>
      )}

      {/* Status */}
      <div style={{ display:"flex", alignItems:"center", gap:7 }}>
        <Pulse size={7} />
        <span style={{ fontSize:12, color:C.teal, fontFamily:"'Syne',sans-serif", fontWeight:500 }}>
          AI 就绪
        </span>
      </div>
    </nav>
  );
}

// ── 卡片容器 ─────────────────────────────────────────────────
export function Card({ children, style = {} }) {
  return (
    <div style={{
      background: C.surface,
      border: `1px solid ${C.border}`,
      borderRadius: 14,
      ...style,
    }}>{children}</div>
  );
}

// ── 信息提示框 ───────────────────────────────────────────────
// type: 'info' | 'warning' | 'danger' | 'success' | 'neuro'
export function AlertBox({ type = "info", title, children }) {
  const map = {
    info:    { border:C.blue,   bg:C.blueGlow,   titleColor:C.blue },
    warning: { border:C.amber,  bg:C.amberGlow,  titleColor:C.amber },
    danger:  { border:C.danger, bg:C.dangerGlow, titleColor:C.danger },
    success: { border:C.teal,   bg:C.tealGlow,   titleColor:C.teal },
    neuro:   { border:C.purple, bg:C.purpleGlow, titleColor:C.purple },
  };
  const s = map[type];
  return (
    <div style={{ background:s.bg, borderLeft:`3px solid ${s.border}`,
      borderRadius:"0 10px 10px 0", padding:"12px 16px", marginTop:12 }}>
      {title && <p style={{ fontSize:11, color:s.titleColor, fontWeight:600, marginBottom:5,
        letterSpacing:"0.06em", fontFamily:"'Syne',sans-serif" }}>{title}</p>}
      <div style={{ fontSize:12.5, color:"inherit", lineHeight:1.65, opacity:0.85 }}>
        {children}
      </div>
    </div>
  );
}
