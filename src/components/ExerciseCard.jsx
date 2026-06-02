// ─────────────────────────────────────────────────────────────
// components/ExerciseCard.jsx
// 动作详情卡片：包含描述、视频链接、激活提示、常见错误、疼痛警告
// ─────────────────────────────────────────────────────────────
import { useState } from "react";
import { C } from "../theme";
import { AlertBox, DifficultyStars, Tag } from "./UI";
import { EXERCISES } from "../data";

// 单个动作卡片（可展开）
export function ExerciseCard({ exerciseId, weekMultiplier = 1 }) {
  const [expanded, setExpanded] = useState(false);
  const ex = EXERCISES[exerciseId];

  // 某些动作没有定义详情时的降级处理
  if (!ex) {
    return (
      <div style={{ background:C.surfaceHi, borderRadius:10, padding:"12px 16px",
        display:"flex", alignItems:"center", gap:10, border:`1px solid ${C.border}` }}>
        <div style={{ width:6, height:6, borderRadius:"50%", background:C.teal, flexShrink:0 }} />
        <span style={{ fontSize:13, color:C.text }}>{exerciseId}</span>
      </div>
    );
  }

  // 根据周次调整组数/次数文字（渐进超负荷提示）
  const setsDisplay = weekMultiplier > 1
    ? `${Math.min(ex.sets + Math.floor(weekMultiplier / 4), ex.sets + 2)}组`
    : `${ex.sets}组`;

  const youtubeUrl = `https://search.bilibili.com/all?keyword=${encodeURIComponent(ex.videoQuery)}`;

  return (
    <div style={{ border:`1px solid ${expanded ? C.teal+"44" : C.border}`,
      borderRadius:13, overflow:"hidden",
      background: expanded ? `${C.tealGlow}` : C.surface,
      transition:"all 0.2s", marginBottom:8 }}>

      {/* ── 标题行（点击展开） ─────────────────────────────── */}
      <div onClick={() => setExpanded(!expanded)}
        style={{ padding:"14px 18px", cursor:"pointer",
          display:"flex", alignItems:"center", gap:12 }}>

        {/* 展开箭头 */}
        <div style={{ width:20, height:20, borderRadius:"50%",
          background: expanded ? C.teal : C.border,
          display:"flex", alignItems:"center", justifyContent:"center",
          flexShrink:0, transition:"all 0.2s" }}>
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
            <path d={expanded ? "M2 5l2-2 2 2" : "M2 3l2 2 2-2"}
              stroke={expanded ? "#fff" : C.textSec}
              strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        {/* 动作名 */}
        <div style={{ flex:1 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:2 }}>
            <span style={{ fontSize:13.5, fontWeight:500, color:C.text }}>{ex.name}</span>
            <span style={{ fontSize:11, color:C.textSec }}>{ex.nameEn}</span>
          </div>
          <DifficultyStars level={ex.difficulty} />
        </div>

        {/* 组次 */}
        <div style={{ textAlign:"right", flexShrink:0 }}>
          <span style={{ fontSize:13, color:C.teal, fontFamily:"'Syne',sans-serif", fontWeight:600 }}>
            {setsDisplay} × {ex.reps}
          </span>
        </div>
      </div>

      {/* ── 展开详情 ────────────────────────────────────────── */}
      {expanded && (
        <div className="fade-up" style={{ padding:"0 18px 18px" }}>
          <div style={{ height:1, background:C.border, marginBottom:16 }} />

          {/* 目标肌群 */}
          <div style={{ marginBottom:16 }}>
            <p style={{ fontSize:11, color:C.textMuted, letterSpacing:"0.07em",
              fontFamily:"'Syne',sans-serif", fontWeight:600, marginBottom:7 }}>目标肌群</p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
              {ex.targetMuscles.map(m => (
                <Tag key={m} label={m} color={C.teal} bg={C.tealGlow} small />
              ))}
            </div>
          </div>

          {/* 动作描述 */}
          <div style={{ marginBottom:14 }}>
            <p style={{ fontSize:11, color:C.textMuted, letterSpacing:"0.07em",
              fontFamily:"'Syne',sans-serif", fontWeight:600, marginBottom:7 }}>动作描述</p>
            <p style={{ fontSize:13, color:C.textSec, lineHeight:1.7 }}>{ex.description}</p>
          </div>

          {/* 正确激活感受 */}
          <AlertBox type="success" title="✓ 正确激活时你应该感受到">
            <p style={{ color:C.textSec }}>{ex.activationCue}</p>
          </AlertBox>

          {/* 常见错误 */}
          <AlertBox type="warning" title="⚠ 常见错误（需要纠正）">
            <ul style={{ paddingLeft:16, color:C.textSec }}>
              {ex.commonMistakes.map((m, i) => (
                <li key={i} style={{ marginBottom:3, lineHeight:1.6 }}>{m}</li>
              ))}
            </ul>
          </AlertBox>

          {/* 疼痛警告 */}
          <AlertBox type="danger" title="🛑 如果出现以下情况，立即停止">
            <p style={{ color:"#e08888" }}>{ex.painWarning}</p>
          </AlertBox>

          {/* 训练目的 */}
          <AlertBox type="neuro" title="🧠 这个动作的目的">
            <p style={{ color:"#b0a0d0" }}>{ex.purpose}</p>
          </AlertBox>

          {/* 视频按钮 */}
          <a href={youtubeUrl} target="_blank" rel="noopener noreferrer"
            style={{ textDecoration:"none" }}>
            <button style={{ marginTop:16, width:"100%", padding:"11px 16px",
              background:"transparent", border:`1px solid ${C.border}`,
              borderRadius:10, cursor:"pointer", color:C.textSec,
              fontFamily:"'DM Sans',sans-serif", fontSize:13.5,
              display:"flex", alignItems:"center", justifyContent:"center", gap:8,
              transition:"all 0.18s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = C.coral; e.currentTarget.style.color = C.coral; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.textSec; }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 1.5A6.5 6.5 0 108 14.5 6.5 6.5 0 008 1.5z" stroke="currentColor" strokeWidth="1.2"/>
                <path d="M6.5 5.5l4 2.5-4 2.5V5.5z" fill="currentColor"/>
              </svg>
              在 Bilibili 搜索「{ex.name}」教学视频
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                <path d="M2 9L9 2M9 2H4M9 2v5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
            </button>
          </a>
        </div>
      )}
    </div>
  );
}

// 一天的动作列表
export function ExerciseList({ exerciseIds, weekNumber = 1 }) {
  if (!exerciseIds || exerciseIds.length === 0) {
    return (
      <div style={{ textAlign:"center", padding:"32px 0", color:C.textMuted, fontSize:13 }}>
        今日为休息日——好好睡觉、放松筋膜，这本身就是训练的一部分。
      </div>
    );
  }

  return (
    <div>
      <p style={{ fontSize:11, color:C.textMuted, letterSpacing:"0.07em",
        fontFamily:"'Syne',sans-serif", fontWeight:600, marginBottom:12 }}>
        今日动作安排 · 点击展开详情
      </p>
      {exerciseIds.map(id => (
        <ExerciseCard key={id} exerciseId={id} weekMultiplier={weekNumber} />
      ))}
    </div>
  );
}
