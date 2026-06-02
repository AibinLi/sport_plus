// ─────────────────────────────────────────────────────────────
// pages/Hero.jsx — 首页
// 功能：展示产品价值、可点击特性标签（打开FeatureModal）
// ─────────────────────────────────────────────────────────────
import { useState } from "react";
import { C } from "../theme";
import { Pulse } from "../components/UI";
import FeatureModal from "../components/FeatureModal";
import { FEATURES } from "../data";

export default function Hero({ onStart, onStartWithGoal }) {
  const [activeFeature, setActiveFeature] = useState(null);

  return (
    <div style={{ background:C.bg, minHeight:"100vh", color:C.text,
      fontFamily:"'DM Sans',sans-serif" }}>

      {/* Nav */}
      <nav style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
        padding:"20px 48px", borderBottom:`1px solid ${C.border}` }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:9, background:C.teal,
            display:"flex", alignItems:"center", justifyContent:"center" }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M9 2L3 7v9h4v-5h4v5h4V7L9 2z" stroke="#fff" strokeWidth="1.4"
                strokeLinejoin="round" fill="none"/>
              <circle cx="9" cy="10" r="1.8" fill="#fff"/>
            </svg>
          </div>
          <span style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:800,
            letterSpacing:"-0.03em" }}>
            Neuro<span style={{ color:C.teal }}>Fit</span>
          </span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:7 }}>
          <Pulse size={7} />
          <span style={{ fontSize:12, color:C.teal, fontFamily:"'Syne',sans-serif", fontWeight:500 }}>
            AI 分析引擎就绪
          </span>
        </div>
      </nav>

      <div style={{ maxWidth:900, margin:"0 auto", padding:"72px 32px 60px" }}>

        {/* Hero headline */}
        <div className="fade-up" style={{ textAlign:"center" }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8,
            background:C.tealGlow, border:`1px solid ${C.teal}44`,
            borderRadius:99, padding:"6px 16px", marginBottom:36 }}>
            <Pulse size={7} />
            <span style={{ fontSize:11.5, color:C.teal, letterSpacing:"0.07em",
              fontWeight:600, fontFamily:"'Syne',sans-serif" }}>
              NEUROSCIENCE × SPORTS REHABILITATION
            </span>
          </div>

          <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:64, fontWeight:800,
            lineHeight:1.07, letterSpacing:"-0.045em", marginBottom:24 }}>
            训练身体，<br/>
            <span style={{ color:C.teal }}>更要读懂</span>身体。
          </h1>

          <p style={{ fontSize:17, color:C.textSec, lineHeight:1.75,
            maxWidth:540, margin:"0 auto 14px", fontWeight:300 }}>
            大多数健身软件只告诉你「练什么」，却忽略了「为什么会受伤」。
            NeuroFit 结合脑科学与康复运动学，为你构建不会让你受伤的训练系统。
          </p>
          <p style={{ fontSize:13, color:C.textMuted, marginBottom:44 }}>
            支持上传 体测表格 · CT影像 · 血液报告 · 姿势评估照片
          </p>

          <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
            <button className="btn-p" style={{ fontSize:16, padding:"14px 38px" }} onClick={onStart}>
              开始免费评估 →
            </button>
            <button className="btn-g" style={{ fontSize:14 }}
              onClick={() => onStartWithGoal("rehab")}>
              查看康复示例方案
            </button>
          </div>
        </div>

        {/* ── 可点击特性标签 ── */}
        <div style={{ marginTop:52, textAlign:"center" }}>
          <p style={{ fontSize:11, color:C.textMuted, letterSpacing:"0.08em",
            fontFamily:"'Syne',sans-serif", fontWeight:600, marginBottom:16 }}>
            点击任意标签，了解这项技术适不适合你
          </p>
          <div style={{ display:"flex", gap:9, justifyContent:"center", flexWrap:"wrap" }}>
            {FEATURES.map(f => (
              <span key={f.id}
                onClick={() => setActiveFeature(f)}
                style={{ background:C.surface, border:`1px solid ${C.border}`,
                  borderRadius:99, padding:"7px 16px", fontSize:12.5,
                  color:C.textSec, cursor:"pointer", transition:"all 0.18s" }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = f.color;
                  e.currentTarget.style.color = f.color;
                  e.currentTarget.style.background = f.glow;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = C.border;
                  e.currentTarget.style.color = C.textSec;
                  e.currentTarget.style.background = C.surface;
                }}>
                {f.label}
              </span>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)",
          gap:14, marginTop:56 }}>
          {[
            { n:"87%", label:"运动损伤可通过正确的训练模式预防", color:C.teal },
            { n:"3×",  label:"康复导向方案的长期效果优于常规训练", color:C.coral },
            { n:"4周", label:"神经肌肉模式重塑的最短有效干预周期", color:C.blue },
          ].map(s => (
            <div key={s.n} style={{ background:C.surface, border:`1px solid ${C.border}`,
              borderRadius:16, padding:"24px 22px" }}>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:40, fontWeight:800,
                color:s.color, marginBottom:10, letterSpacing:"-0.04em" }}>{s.n}</div>
              <div style={{ fontSize:13, color:C.textSec, lineHeight:1.55 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* How it works */}
        <div style={{ marginTop:56, borderTop:`1px solid ${C.border}`, paddingTop:48 }}>
          <p style={{ fontSize:11, color:C.textMuted, letterSpacing:"0.1em",
            fontFamily:"'Syne',sans-serif", fontWeight:600, marginBottom:20,
            textAlign:"center" }}>如何运作</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10 }}>
            {[
              { n:"01", title:"目标与评估", body:"明确训练目标，提交基础体测与医疗资料", color:C.teal },
              { n:"02", title:"AI深度分析", body:"神经肌肉风险评估 + 影像资料解读", color:C.purple },
              { n:"03", title:"专属方案生成", body:"结合脑科学的个性化周期训练计划", color:C.coral },
              { n:"04", title:"动态迭代更新", body:"每4周根据数据与反馈自动优化方案", color:C.amber },
            ].map(s => (
              <div key={s.n} style={{ background:C.surface, border:`1px solid ${C.border}`,
                borderRadius:14, padding:"18px 16px" }}>
                <div style={{ fontFamily:"'Syne',sans-serif", fontSize:28, fontWeight:800,
                  color:s.color, marginBottom:10, opacity:0.7 }}>{s.n}</div>
                <div style={{ fontSize:13, fontWeight:600, color:C.text, marginBottom:6,
                  fontFamily:"'Syne',sans-serif" }}>{s.title}</div>
                <div style={{ fontSize:12, color:C.textSec, lineHeight:1.55 }}>{s.body}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Feature Modal */}
      <FeatureModal
        feature={activeFeature}
        onClose={() => setActiveFeature(null)}
        onStartWithGoal={(goalId) => {
          setActiveFeature(null);
          onStartWithGoal(goalId);
        }}
      />
    </div>
  );
}
