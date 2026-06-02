// ─────────────────────────────────────────────────────────────
// components/FeatureModal.jsx
// 首页特性标签点击后弹出的详情弹窗
// ─────────────────────────────────────────────────────────────
import { C } from "../theme";
import { Tag } from "./UI";

export default function FeatureModal({ feature, onClose, onStartWithGoal }) {
  if (!feature) return null;

  return (
    // 遮罩层
    <div onClick={onClose}
      style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.75)",
        zIndex:100, display:"flex", alignItems:"center", justifyContent:"center",
        padding:24, backdropFilter:"blur(4px)" }}>

      {/* 卡片 — 阻止点击穿透 */}
      <div onClick={e => e.stopPropagation()}
        style={{ background:C.surfaceHi, border:`1px solid ${feature.color}44`,
          borderRadius:20, maxWidth:580, width:"100%", maxHeight:"85vh",
          overflow:"auto", padding:32, position:"relative",
          animation:"fadeUp 0.3s ease both" }}>

        {/* 关闭按钮 */}
        <button onClick={onClose}
          style={{ position:"absolute", top:18, right:18, background:"transparent",
            border:`1px solid ${C.border}`, borderRadius:8, color:C.textSec,
            width:32, height:32, cursor:"pointer", fontSize:16,
            display:"flex", alignItems:"center", justifyContent:"center" }}>×</button>

        {/* 标题 */}
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:8 }}>
          <Tag label={feature.label} color={feature.color} />
        </div>
        <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:24, fontWeight:800,
          letterSpacing:"-0.03em", color:C.text, marginBottom:24,
          lineHeight:1.2 }}>{feature.headline}</h2>

        {/* 内容区块 */}
        {[
          { icon:"🧠", title:"这是什么？", content:feature.what },
          { icon:"❓", title:"为什么重要？", content:feature.why },
          { icon:"⚙️", title:"在 NeuroFit 中如何体现？", content:feature.practice },
          { icon:"👤", title:"适合哪些人？", content:feature.whoFor },
        ].map(block => (
          <div key={block.title} style={{ marginBottom:20 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
              <span style={{ fontSize:16 }}>{block.icon}</span>
              <p style={{ fontSize:12, color:feature.color, fontWeight:600,
                fontFamily:"'Syne',sans-serif", letterSpacing:"0.05em" }}>{block.title}</p>
            </div>
            <p style={{ fontSize:13.5, color:C.textSec, lineHeight:1.7,
              paddingLeft:24 }}>{block.content}</p>
          </div>
        ))}

        {/* 行动按钮 */}
        <div style={{ borderTop:`1px solid ${C.border}`, paddingTop:20, marginTop:8 }}>
          <p style={{ fontSize:12, color:C.textMuted, marginBottom:14 }}>
            {feature.suggestedGoal
              ? `基于以上内容，我们建议你优先选择对应的训练目标开始评估。`
              : `这一特性适用于所有训练目标，建议开始全面评估后进一步了解。`}
          </p>
          <div style={{ display:"flex", gap:10 }}>
            {feature.suggestedGoal && (
              <button className="btn-p"
                style={{ flex:1, background:feature.color }}
                onClick={() => onStartWithGoal(feature.suggestedGoal)}>
                以此目标开始评估 →
              </button>
            )}
            <button className="btn-g" onClick={onClose}>
              返回首页
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
