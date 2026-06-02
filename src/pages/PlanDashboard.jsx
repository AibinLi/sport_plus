// ─────────────────────────────────────────────────────────────
// pages/PlanDashboard.jsx — 训练方案总览页
// 功能：周次选择（1-12周）、动作详情卡、补剂建议、AI对话、每日日志
// ─────────────────────────────────────────────────────────────
import { useState } from "react";
import { C } from "../theme";
import { NavBar, Pulse, Tag, IntensityBar, AlertBox, Card } from "../components/UI";
import { ExerciseList } from "../components/ExerciseCard";
import AIChat from "../components/AIChat";
import { GOALS, SUPPLEMENTS, DAILY_TIPS, PHASE_LABELS, generateWeekPlan } from "../data";

export default function PlanDashboard({ userData, onReset }) {
  const { goal, metrics, conditions, selfDesc } = userData;
  const [currentWeek, setCurrentWeek]   = useState(1);
  const [activeDay, setActiveDay]       = useState(0);
  const [journalText, setJournalText]   = useState("");
  const [journalEntries, setJournalEntries] = useState([]);
  const [painScore, setPainScore]       = useState(0);
  const [energyScore, setEnergyScore]   = useState(3);
  const [activeTab, setActiveTab]       = useState("plan"); // plan | supplements | journal | chat

  const goalObj    = GOALS.find(g => g.id === goal);
  const weekPlan   = generateWeekPlan(goal, currentWeek);
  const today      = weekPlan[activeDay];
  const supplements = SUPPLEMENTS[goal] || SUPPLEMENTS.rehab;
  const tips       = DAILY_TIPS[goal] || DAILY_TIPS.rehab;
  const tipOfDay   = tips[activeDay % tips.length];

  // 当前周处于哪个阶段
  const phaseKey   = currentWeek <= 4 ? 1 : currentWeek <= 8 ? 5 : 9;
  const phase      = PHASE_LABELS[phaseKey];

  const saveJournal = () => {
    if (!journalText.trim()) return;
    setJournalEntries(prev => [{
      week: currentWeek,
      day: today.day,
      focus: today.focus,
      pain: painScore,
      energy: energyScore,
      note: journalText,
      time: new Date().toLocaleTimeString("zh-CN", { hour:"2-digit", minute:"2-digit" }),
    }, ...prev]);
    setJournalText("");
  };

  // AI chat context，包含所有用户信息
  const chatContext = { goal: goalObj, metrics, conditions, selfDescription: selfDesc,
    currentWeek, todayPlan: today };

  return (
    <div style={{ background:C.bg, minHeight:"100vh", color:C.text,
      fontFamily:"'DM Sans',sans-serif" }}>
      <NavBar onHome={onReset} />

      <div style={{ maxWidth:920, margin:"0 auto", padding:"36px 32px 80px" }}>

        {/* ── 顶部摘要 ─────────────────────────────────────── */}
        <div className="fade-up" style={{ marginBottom:28 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
            <Pulse size={7} />
            <span style={{ fontSize:11.5, color:C.teal, fontFamily:"'Syne',sans-serif",
              fontWeight:600 }}>方案已生成 · 将于4周后自动更新</span>
          </div>
          <div style={{ display:"flex", alignItems:"flex-start",
            justifyContent:"space-between", flexWrap:"wrap", gap:12 }}>
            <div>
              <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:30, fontWeight:800,
                letterSpacing:"-0.035em", marginBottom:4 }}>你的专属训练方案</h2>
              <p style={{ fontSize:13.5, color:C.textSec }}>
                {goalObj?.cn} · 第 {currentWeek} 周 · {phase.phase}
              </p>
            </div>
            <div style={{ display:"flex", gap:9 }}>
              <button className="btn-g" style={{ fontSize:12 }} onClick={onReset}>重新评估</button>
              <button className="btn-p" style={{ fontSize:12, padding:"10px 18px" }}>导出 PDF</button>
            </div>
          </div>
        </div>

        {/* ── 4个核心指标卡 ──────────────────────────────── */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:28 }}>
          {[
            { label:"训练目标",   val: goalObj?.cn || "—",   color: goalObj?.color || C.teal },
            { label:"当前周次",   val:`第 ${currentWeek} 周`, color: C.teal },
            { label:"训练阶段",   val: phase.phase,           color: C.amber },
            { label:"今日强度",   val:`${today.intensity}%`,  color: today.intensity > 75 ? C.coral : C.teal },
          ].map(c => (
            <div key={c.label} style={{ background:C.surface, border:`1px solid ${C.border}`,
              borderRadius:13, padding:"14px" }}>
              <div style={{ fontSize:10.5, color:C.textSec, marginBottom:7,
                fontFamily:"'Syne',sans-serif", letterSpacing:"0.04em" }}>{c.label}</div>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:800,
                color:c.color }}>{c.val}</div>
            </div>
          ))}
        </div>

        {/* ── 12周进度条 ──────────────────────────────────── */}
        <div style={{ background:C.surface, border:`1px solid ${C.border}`,
          borderRadius:14, padding:"18px 20px", marginBottom:20 }}>
          <div style={{ display:"flex", justifyContent:"space-between",
            alignItems:"center", marginBottom:14 }}>
            <p style={{ fontSize:12.5, fontWeight:600, fontFamily:"'Syne',sans-serif" }}>
              12周方案进度
            </p>
            <span style={{ fontSize:11, color:C.textMuted }}>
              {phase.weeks} — {phase.desc}
            </span>
          </div>
          {/* 周次网格 */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(12,1fr)", gap:4 }}>
            {Array.from({ length:12 }, (_, i) => {
              const w = i + 1;
              const isActive = w === currentWeek;
              const isDone   = w < currentWeek;
              const isDeload = w % 4 === 0;
              const pColor   = w <= 4 ? C.blue : w <= 8 ? C.teal : C.coral;
              return (
                <div key={w} onClick={() => setCurrentWeek(w)}
                  style={{ borderRadius:8, padding:"8px 4px", textAlign:"center",
                    cursor:"pointer", transition:"all 0.18s",
                    background: isActive ? pColor : isDone ? `${pColor}22` : C.surfaceHi,
                    border:`1px solid ${isActive ? pColor : C.border}` }}>
                  <div style={{ fontSize:10, fontFamily:"'Syne',sans-serif", fontWeight:700,
                    color: isActive ? "#fff" : isDone ? pColor : C.textMuted }}>W{w}</div>
                  {isDeload && (
                    <div style={{ fontSize:8, color: isActive ? "rgba(255,255,255,0.7)" : C.amber,
                      marginTop:1 }}>减载</div>
                  )}
                </div>
              );
            })}
          </div>
          {/* 阶段标签 */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr",
            gap:4, marginTop:8, paddingLeft:0 }}>
            {[
              { label:"神经适应期", color:C.blue,  weeks:"第1-4周" },
              { label:"力量积累期", color:C.teal,  weeks:"第5-8周" },
              { label:"巅峰转化期", color:C.coral, weeks:"第9-12周" },
            ].map(p => (
              <div key={p.label} style={{ display:"flex", alignItems:"center", gap:6 }}>
                <div style={{ width:8, height:8, borderRadius:2, background:p.color }} />
                <span style={{ fontSize:10.5, color:C.textSec }}>{p.label}</span>
                <span style={{ fontSize:10, color:C.textMuted }}>{p.weeks}</span>
              </div>
            ))}
          </div>
          {/* 减载周提示 */}
          {weekPlan[0]?.isDeload && (
            <div style={{ marginTop:12, padding:"8px 12px", background:C.amberGlow,
              border:`1px solid ${C.amber}44`, borderRadius:9 }}>
              <p style={{ fontSize:12, color:C.amber }}>
                ⚡ 本周为减载周——强度降低35%，让神经系统和结缔组织充分恢复，为下一阶段蓄力。
              </p>
            </div>
          )}
        </div>

        {/* ── 7天星期导航 ────────────────────────────────── */}
        <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:14.5, fontWeight:700,
          marginBottom:12 }}>第 {currentWeek} 周每日计划</h3>
        <div style={{ display:"flex", gap:7, marginBottom:4, overflowX:"auto", paddingBottom:4 }}>
          {weekPlan.map((d, i) => (
            <div key={i} onClick={() => setActiveDay(i)}
              style={{ minWidth:100, flexShrink:0, cursor:"pointer",
                border:`1px solid ${activeDay === i ? d.color : C.border}`,
                borderRadius:12, padding:"13px 10px", textAlign:"center",
                background: activeDay === i ? `${d.color}12` : C.surface,
                transition:"all 0.18s" }}>
              <div style={{ fontSize:9.5, letterSpacing:"0.08em",
                fontFamily:"'Syne',sans-serif", fontWeight:700,
                color: activeDay === i ? d.color : C.textMuted, marginBottom:4 }}>
                {d.day}
              </div>
              <div style={{ fontSize:11, color: activeDay === i ? d.color : C.textSec,
                fontWeight:500, lineHeight:1.4, marginBottom:7 }}>{d.focus}</div>
              <IntensityBar value={d.intensity} color={d.color} />
            </div>
          ))}
        </div>

        {/* ── 今日提示 ────────────────────────────────────── */}
        <div style={{ padding:"10px 16px", background:C.surfaceHi,
          borderRadius:10, marginBottom:20, display:"flex", gap:8 }}>
          <span style={{ fontSize:14 }}>💡</span>
          <p style={{ fontSize:12.5, color:C.textSec, lineHeight:1.6 }}>{tipOfDay}</p>
        </div>

        {/* ── 标签页切换 ──────────────────────────────────── */}
        <div style={{ display:"flex", gap:4, marginBottom:20 }}>
          {[
            { id:"plan",        label:"今日训练" },
            { id:"supplements", label:"补剂建议" },
            { id:"journal",     label:"训练日志" },
            { id:"chat",        label:"AI 顾问" },
          ].map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              style={{ padding:"9px 18px", borderRadius:10, cursor:"pointer",
                fontFamily:"'DM Sans',sans-serif", fontSize:13.5, border:"none",
                transition:"all 0.18s",
                background: activeTab === tab.id ? C.teal : C.surface,
                color: activeTab === tab.id ? "#fff" : C.textSec,
                border: activeTab === tab.id ? "none" : `1px solid ${C.border}` }}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── 今日训练 ─────────────────────────────────────── */}
        {activeTab === "plan" && (
          <div className="fade-up">
            <div style={{ background:C.surface, border:`1px solid ${C.borderHi}`,
              borderRadius:16, padding:22, marginBottom:16 }}>
              <div style={{ display:"flex", justifyContent:"space-between",
                alignItems:"flex-start", marginBottom:20 }}>
                <div>
                  <div style={{ fontSize:10, color:C.textMuted, letterSpacing:"0.08em",
                    fontFamily:"'Syne',sans-serif", fontWeight:600, marginBottom:4 }}>
                    {today.day} · 第 {currentWeek} 周
                  </div>
                  <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:22, fontWeight:800,
                    letterSpacing:"-0.025em", color:today.color }}>{today.focus}</h3>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:10.5, color:C.textSec, marginBottom:3 }}>预计时长</div>
                  <div style={{ fontFamily:"'Syne',sans-serif", fontSize:18,
                    fontWeight:700, color:today.color }}>{today.duration}</div>
                </div>
              </div>
              <ExerciseList exerciseIds={today.exerciseIds} weekNumber={currentWeek} />
            </div>

            {/* 神经科学要点 */}
            <AlertBox type="neuro" title="🧠 今日神经科学要点">
              <p style={{ color:"#b0a0d0" }}>{today.neuro}</p>
            </AlertBox>

            {/* 周次说明 */}
            {today.weekNote && (
              <AlertBox type="info" title="📅 本阶段训练说明">
                <p style={{ color:"#a0c0e0" }}>{today.weekNote}</p>
              </AlertBox>
            )}
          </div>
        )}

        {/* ── 补剂建议 ─────────────────────────────────────── */}
        {activeTab === "supplements" && (
          <div className="fade-up">
            <div style={{ background:C.amberGlow, border:`1px solid ${C.amber}33`,
              borderRadius:12, padding:"12px 16px", marginBottom:18 }}>
              <p style={{ fontSize:12, color:C.amber, lineHeight:1.6 }}>
                ⚠ 以下建议仅供参考，不构成医疗意见。在开始使用任何补剂前，尤其是有慢性疾病或正在服药的用户，请咨询医生或药剂师。
              </p>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {supplements.map((s, i) => (
                <div key={i} style={{ background:C.surface, border:`1px solid ${C.border}`,
                  borderRadius:14, padding:"16px 18px" }}>
                  <div style={{ display:"flex", alignItems:"flex-start",
                    justifyContent:"space-between", gap:12, flexWrap:"wrap" }}>
                    <div style={{ flex:1 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:5 }}>
                        <span style={{ fontSize:14, fontWeight:600, color:C.text,
                          fontFamily:"'Syne',sans-serif" }}>{s.name}</span>
                        <Tag label={s.type === "external" ? "外用" : "口服"}
                          color={s.type === "external" ? C.coral : C.teal} small />
                      </div>
                      <p style={{ fontSize:12.5, color:C.textSec, lineHeight:1.65,
                        marginBottom:8 }}>{s.benefit}</p>
                      {s.note && (
                        <p style={{ fontSize:11.5, color:C.textMuted, lineHeight:1.55,
                          fontStyle:"italic" }}>注：{s.note}</p>
                      )}
                    </div>
                    <div style={{ flexShrink:0, textAlign:"right", minWidth:130 }}>
                      <div style={{ fontSize:11, color:C.textMuted, marginBottom:3 }}>剂量</div>
                      <div style={{ fontSize:12.5, color:C.amber, fontWeight:600 }}>{s.dose}</div>
                      <div style={{ fontSize:11, color:C.textMuted, marginTop:4 }}>服用时间</div>
                      <div style={{ fontSize:12, color:C.textSec }}>{s.timing}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── 训练日志 ─────────────────────────────────────── */}
        {activeTab === "journal" && (
          <div className="fade-up">
            {/* 记录表单 */}
            <div style={{ background:C.surface, border:`1px solid ${C.border}`,
              borderRadius:16, padding:22, marginBottom:16 }}>
              <p style={{ fontSize:13.5, fontWeight:600, fontFamily:"'Syne',sans-serif",
                marginBottom:16 }}>记录今日训练感受</p>

              {/* 评分滑块 */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
                <div>
                  <label style={{ fontSize:11.5, color:C.textSec, display:"flex",
                    justifyContent:"space-between", marginBottom:8 }}>
                    <span>疼痛程度</span>
                    <span style={{ color: painScore >= 6 ? C.coral : painScore >= 3 ? C.amber : C.teal,
                      fontWeight:600 }}>
                      {painScore}/10
                    </span>
                  </label>
                  <input type="range" min="0" max="10" value={painScore}
                    onChange={e => setPainScore(parseInt(e.target.value))}
                    style={{ width:"100%", accentColor: painScore >= 6 ? C.coral : C.teal }} />
                  <div style={{ display:"flex", justifyContent:"space-between",
                    fontSize:10, color:C.textMuted, marginTop:3 }}>
                    <span>无痛</span><span>难以忍受</span>
                  </div>
                </div>
                <div>
                  <label style={{ fontSize:11.5, color:C.textSec, display:"flex",
                    justifyContent:"space-between", marginBottom:8 }}>
                    <span>精力状态</span>
                    <span style={{ color:C.teal, fontWeight:600 }}>{energyScore}/5</span>
                  </label>
                  <div style={{ display:"flex", gap:6 }}>
                    {[1,2,3,4,5].map(v => (
                      <div key={v} onClick={() => setEnergyScore(v)}
                        style={{ flex:1, height:28, borderRadius:6, cursor:"pointer",
                          transition:"all 0.18s",
                          background: v <= energyScore ? C.teal : C.surfaceHi,
                          border:`1px solid ${v <= energyScore ? C.teal : C.border}` }} />
                    ))}
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between",
                    fontSize:10, color:C.textMuted, marginTop:3 }}>
                    <span>疲惫</span><span>精力充沛</span>
                  </div>
                </div>
              </div>

              <textarea value={journalText} onChange={e => setJournalText(e.target.value)}
                placeholder="今天训练感觉怎么样？有没有哪个动作感到不对？疼痛位置、程度、什么时候出现……记录越详细，AI越能帮你调整方案。"
                style={{ marginBottom:12 }} />

              {/* 疼痛警告 */}
              {painScore >= 6 && (
                <div className="fade-up" style={{ background:C.dangerGlow,
                  border:`1px solid ${C.danger}44`, borderRadius:10, padding:"10px 14px",
                  marginBottom:12 }}>
                  <p style={{ fontSize:12.5, color:C.danger, lineHeight:1.6 }}>
                    🛑 疼痛评分较高（{painScore}/10）——建议今天降低训练强度或停止训练，
                    并在 AI 顾问 页面描述具体症状，获取进一步建议。持续高痛分请就医。
                  </p>
                </div>
              )}

              <button className="btn-p" onClick={saveJournal} disabled={!journalText.trim()}>
                保存今日日志
              </button>
            </div>

            {/* 历史日志 */}
            {journalEntries.length > 0 && (
              <div>
                <p style={{ fontSize:12, color:C.textMuted, marginBottom:12 }}>历史记录</p>
                {journalEntries.map((e, i) => (
                  <div key={i} style={{ background:C.surface, border:`1px solid ${C.border}`,
                    borderRadius:13, padding:"14px 18px", marginBottom:8 }}>
                    <div style={{ display:"flex", justifyContent:"space-between",
                      marginBottom:6, alignItems:"center" }}>
                      <span style={{ fontSize:12, color:C.textSec }}>
                        第{e.week}周 {e.day} · {e.focus}
                      </span>
                      <div style={{ display:"flex", gap:10, fontSize:11 }}>
                        <span style={{ color: e.pain >= 6 ? C.coral : C.teal }}>
                          疼痛 {e.pain}/10
                        </span>
                        <span style={{ color:C.teal }}>精力 {e.energy}/5</span>
                        <span style={{ color:C.textMuted }}>{e.time}</span>
                      </div>
                    </div>
                    <p style={{ fontSize:13, color:C.textSec, lineHeight:1.6 }}>{e.note}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── AI 顾问对话 ──────────────────────────────────── */}
        {activeTab === "chat" && (
          <div className="fade-up">
            <AIChat context={chatContext} />
            <div style={{ marginTop:12, padding:"12px 16px", background:C.surfaceHi,
              borderRadius:10, border:`1px solid ${C.border}` }}>
              <p style={{ fontSize:11.5, color:C.textMuted, lineHeight:1.6 }}>
                AI 顾问了解你的完整训练方案、健康状况和目标，可以解答训练、恢复、营养相关问题。
                它不能替代医疗诊断——如有严重疼痛或伤病，请就医。
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
