// ─────────────────────────────────────────────────────────────
// pages/Onboarding.jsx — 引导流程（步骤 1-4）
// Step 1: 选择训练目标
// Step 2: 填写身体数据
// Step 3: 上传资料 + 自述描述（新增）
// Step 4: AI 分析动画
// ─────────────────────────────────────────────────────────────
import { useState, useRef } from "react";
import { C } from "../theme";
import { NavBar, Pulse, Tag, CheckCircle } from "../components/UI";
import { GOALS, REHAB_AREAS, CONDITIONS } from "../data";

export default function Onboarding({ initialGoal = null, onComplete, onBack }) {
  const [step, setStep]               = useState(1);
  const [goal, setGoal]               = useState(initialGoal);
  const [rehabArea, setRehabArea]     = useState("");
  const [metrics, setMetrics]         = useState({ age:"", gender:"", height:"", weight:"", activity:"" });
  const [conditions, setConditions]   = useState([]);
  const [files, setFiles]             = useState([]);
  const [selfDesc, setSelfDesc]       = useState(""); // 新增：自述描述
  const [progress, setProgress]       = useState(0);
  const fileRef = useRef();

  const goalObj = GOALS.find(g => g.id === goal);
  const bmi = metrics.height && metrics.weight
    ? (parseFloat(metrics.weight) / (parseFloat(metrics.height) / 100) ** 2).toFixed(1)
    : null;

  const toggleCondition = c =>
    setConditions(p => p.includes(c) ? p.filter(x => x !== c) : [...p, c]);

  // 开始分析动画，完成后调用 onComplete
  const startAnalysis = () => {
    setStep(4);
    setProgress(0);
    let p = 0;
    const iv = setInterval(() => {
      p += Math.random() * 14 + 5;
      if (p >= 100) {
        p = 100;
        clearInterval(iv);
        setTimeout(() => onComplete({ goal, rehabArea, metrics, conditions, files, selfDesc }), 700);
      }
      setProgress(Math.min(Math.round(p), 100));
    }, 280);
  };

  const analysisTasks = [
    { label:"解析基础体测数据",       thresh:15 },
    { label:"神经肌肉风险评估",       thresh:32 },
    { label:"既往伤病历史分析",       thresh:50 },
    ...(selfDesc ? [{ label:"理解用户自述症状描述", thresh:62 }] : []),
    ...(files.length ? [{ label:"医学影像 / 体测报告解读", thresh:70 }] : []),
    { label:"匹配最优训练协议",       thresh:84 },
    { label:"生成动态周期计划",       thresh:96 },
  ];

  // ── Step 1: 目标选择 ──────────────────────────────────────
  if (step === 1) return (
    <div style={{ background:C.bg, minHeight:"100vh", color:C.text, fontFamily:"'DM Sans',sans-serif" }}>
      <NavBar stepNum={1} onHome={onBack} />
      <div className="fade-up" style={{ maxWidth:820, margin:"0 auto", padding:"48px 32px" }}>
        <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:34, fontWeight:800,
          letterSpacing:"-0.035em", marginBottom:8 }}>你的首要目标是？</h2>
        <p style={{ color:C.textSec, fontSize:15, marginBottom:36, fontWeight:300 }}>
          我们会围绕你的目标构建整套评估逻辑与训练体系
        </p>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:12, marginBottom:28 }}>
          {GOALS.map(g => {
            const active = goal === g.id;
            return (
              <div key={g.id}
                onClick={() => setGoal(g.id)}
                style={{ borderRadius:16, padding:"20px", cursor:"pointer",
                  background: active ? g.glow : C.surface,
                  border:`1px solid ${active ? g.color : C.border}`,
                  transition:"all 0.2s",
                  transform: active ? "translateY(-2px)" : "none",
                  display:"flex", gap:14, alignItems:"flex-start" }}>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:5 }}>
                    <span style={{ fontFamily:"'Syne',sans-serif", fontSize:15.5, fontWeight:700,
                      color: active ? g.color : C.text }}>{g.cn}</span>
                    <Tag label={g.tag} color={active ? g.color : C.textMuted}
                      bg={active ? `${g.color}1a` : C.border} />
                  </div>
                  <p style={{ fontSize:12.5, color:C.textSec, lineHeight:1.55 }}>{g.sub}</p>
                </div>
                {active && (
                  <div style={{ width:20, height:20, borderRadius:"50%", background:g.color,
                    flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                      <path d="M1 3.5l2.5 2.5L8 1" stroke="#fff" strokeWidth="1.5"
                        strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 康复部位细选 */}
        {goal === "rehab" && (
          <div className="fade-up" style={{ background:C.blueGlow, border:`1px solid ${C.blue}33`,
            borderRadius:14, padding:"18px 20px", marginBottom:28 }}>
            <p style={{ fontSize:12.5, color:C.blue, marginBottom:12, fontWeight:500 }}>
              请选择康复部位（影响 AI 方案精准度）
            </p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
              {REHAB_AREAS.map(a => (
                <span key={a}
                  onClick={() => setRehabArea(p => p === a ? "" : a)}
                  style={{ padding:"7px 14px", borderRadius:99, fontSize:12, cursor:"pointer",
                    transition:"all 0.18s",
                    background: rehabArea === a ? `${C.blue}22` : C.surface,
                    border:`1px solid ${rehabArea === a ? C.blue : C.border}`,
                    color: rehabArea === a ? C.blue : C.textSec }}>{a}
                </span>
              ))}
            </div>
          </div>
        )}

        <div style={{ display:"flex", justifyContent:"space-between" }}>
          <button className="btn-g" onClick={onBack}>← 返回首页</button>
          <button className="btn-p" disabled={!goal} onClick={() => setStep(2)}>
            下一步：身体数据 →
          </button>
        </div>
      </div>
    </div>
  );

  // ── Step 2: 身体数据 ──────────────────────────────────────
  if (step === 2) return (
    <div style={{ background:C.bg, minHeight:"100vh", color:C.text, fontFamily:"'DM Sans',sans-serif" }}>
      <NavBar stepNum={2} onHome={onBack} />
      <div className="fade-up" style={{ maxWidth:760, margin:"0 auto", padding:"48px 32px" }}>
        <div style={{ display:"inline-block", padding:"4px 10px",
          background:goalObj?.glow, border:`1px solid ${goalObj?.color}44`,
          borderRadius:6, fontSize:11, color:goalObj?.color,
          fontWeight:600, fontFamily:"'Syne',sans-serif", marginBottom:12 }}>
          {goalObj?.cn}
        </div>
        <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:32, fontWeight:800,
          letterSpacing:"-0.035em", marginBottom:8 }}>基础身体数据</h2>
        <p style={{ color:C.textSec, fontSize:14.5, marginBottom:36, fontWeight:300 }}>
          帮助 AI 建立你的基线代谢与运动能力模型
        </p>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:14, marginBottom:20 }}>
          {[
            { key:"age",    label:"年龄",       placeholder:"例：28", type:"number" },
            { key:"gender", label:"性别",       type:"select",
              opts:["请选择","男性","女性","非二元 / 其他"] },
            { key:"height", label:"身高（cm）", placeholder:"例：175", type:"number" },
            { key:"weight", label:"体重（kg）", placeholder:"例：72",  type:"number" },
          ].map(f => (
            <div key={f.key}>
              <label style={{ fontSize:11.5, color:C.textSec, display:"block", marginBottom:7,
                letterSpacing:"0.04em", fontFamily:"'Syne',sans-serif", fontWeight:500 }}>
                {f.label}
              </label>
              {f.type === "select"
                ? <select value={metrics[f.key]}
                    onChange={e => setMetrics({ ...metrics, [f.key]:e.target.value })}>
                    {f.opts.map(o => <option key={o}>{o}</option>)}
                  </select>
                : <input type={f.type} placeholder={f.placeholder}
                    value={metrics[f.key]}
                    onChange={e => setMetrics({ ...metrics, [f.key]:e.target.value })} />
              }
            </div>
          ))}
        </div>

        <div style={{ marginBottom:20 }}>
          <label style={{ fontSize:11.5, color:C.textSec, display:"block", marginBottom:7,
            letterSpacing:"0.04em", fontFamily:"'Syne',sans-serif", fontWeight:500 }}>
            日常活动水平
          </label>
          <select value={metrics.activity}
            onChange={e => setMetrics({ ...metrics, activity:e.target.value })}>
            {["请选择","久坐（几乎不运动）","轻度活动（每周1-2次）",
              "中度活动（每周3-4次）","高强度（每周5次以上）","专业运动员"].map(o =>
              <option key={o}>{o}</option>)}
          </select>
        </div>

        {/* BMI 实时计算 */}
        {bmi && (
          <div className="fade-up" style={{ background:C.surface, border:`1px solid ${C.border}`,
            borderRadius:14, padding:"16px 20px", marginBottom:20,
            display:"flex", alignItems:"center", justifyContent:"space-between" }}>
            <div>
              <div style={{ fontSize:11, color:C.textSec, marginBottom:4 }}>BMI 指数</div>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:30, fontWeight:800,
                color: parseFloat(bmi)<18.5 ? C.blue : parseFloat(bmi)<25 ? C.teal
                  : parseFloat(bmi)<30 ? C.amber : C.coral }}>
                {bmi}
              </div>
              <div style={{ fontSize:11, color:C.textSec }}>
                {parseFloat(bmi)<18.5?"偏轻":parseFloat(bmi)<25?"正常":parseFloat(bmi)<30?"超重":"肥胖"}
              </div>
            </div>
            {metrics.gender && metrics.age && (
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:11, color:C.textSec, marginBottom:4 }}>基础代谢率估算</div>
                <div style={{ fontFamily:"'Syne',sans-serif", fontSize:22, fontWeight:700, color:C.amber }}>
                  ~{metrics.gender === "女性"
                    ? Math.round(10*parseFloat(metrics.weight)+6.25*parseFloat(metrics.height)-5*parseFloat(metrics.age)-161)
                    : Math.round(10*parseFloat(metrics.weight)+6.25*parseFloat(metrics.height)-5*parseFloat(metrics.age)+5)
                  }
                  <span style={{ fontSize:12, fontWeight:400, color:C.textSec }}> kcal/天</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 既往病史 */}
        <div style={{ marginBottom:32 }}>
          <p style={{ fontSize:12, color:C.textSec, marginBottom:12,
            fontFamily:"'Syne',sans-serif", fontWeight:500 }}>
            既往病史 / 特殊情况（可多选，可跳过）
          </p>
          <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
            {CONDITIONS.map(c => (
              <span key={c} onClick={() => toggleCondition(c)}
                style={{ padding:"7px 14px", borderRadius:99, fontSize:12, cursor:"pointer",
                  transition:"all 0.18s",
                  background: conditions.includes(c) ? C.coralGlow : C.surface,
                  border:`1px solid ${conditions.includes(c) ? C.coral : C.border}`,
                  color: conditions.includes(c) ? C.coral : C.textSec }}>{c}
              </span>
            ))}
          </div>
        </div>

        <div style={{ display:"flex", justifyContent:"space-between" }}>
          <button className="btn-g" onClick={() => setStep(1)}>← 返回</button>
          <button className="btn-p" onClick={() => setStep(3)}>下一步：上传资料 →</button>
        </div>
      </div>
    </div>
  );

  // ── Step 3: 上传资料 + 自述描述 ──────────────────────────
  if (step === 3) return (
    <div style={{ background:C.bg, minHeight:"100vh", color:C.text, fontFamily:"'DM Sans',sans-serif" }}>
      <NavBar stepNum={3} onHome={onBack} />
      <div className="fade-up" style={{ maxWidth:720, margin:"0 auto", padding:"48px 32px" }}>
        <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:32, fontWeight:800,
          letterSpacing:"-0.035em", marginBottom:8 }}>上传资料 & 描述你的情况</h2>
        <p style={{ color:C.textSec, fontSize:14.5, marginBottom:32, fontWeight:300 }}>
          两个部分都是可选的——但填写得越详细，AI 方案越精准
        </p>

        {/* ── 自述描述（新增）── */}
        <div style={{ background:`${C.purple}08`, border:`1px solid ${C.purple}33`,
          borderRadius:16, padding:"20px 22px", marginBottom:28 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 2a6 6 0 100 12A6 6 0 008 2z" stroke={C.purple} strokeWidth="1.2"/>
              <path d="M8 7v5M8 5.5v.5" stroke={C.purple} strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <p style={{ fontSize:13, fontWeight:600, color:C.purple }}>用你自己的语言描述你的情况</p>
          </div>
          <p style={{ fontSize:12, color:"#8870b8", marginBottom:14, lineHeight:1.6 }}>
            如果你只和医生聊过、影像报告不在身边，完全没关系——用自己的话描述症状、疼痛位置、什么时候加重、什么情况减轻……越详细越好，AI 能从自然语言中提取关键信息。
          </p>
          <textarea
            value={selfDesc}
            onChange={e => setSelfDesc(e.target.value)}
            placeholder="例如：我右侧腰部会有酸痛，久坐后站起来最明显，向前弯腰会加重，向后仰会稍微好一点。医生说是腰椎间盘轻微膨出，但没有压迫神经。我做过理疗，有一点改善但没完全好。平时工作需要坐8小时以上……"
            style={{ minHeight:130, fontSize:13.5 }}
          />
          {selfDesc.length > 20 && (
            <p style={{ fontSize:11, color:C.purple, marginTop:8, textAlign:"right" }}>
              ✓ 已记录 {selfDesc.length} 字，AI 将优先参考你的描述生成方案
            </p>
          )}
        </div>

        {/* ── 文件上传 ── */}
        <div style={{ marginBottom:20 }}>
          <p style={{ fontSize:13, fontWeight:600, color:C.text, marginBottom:14,
            fontFamily:"'Syne',sans-serif" }}>上传医疗与体测文件（可选）</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:8, marginBottom:16 }}>
            {[
              { icon:"📋", title:"体测表格", sub:"FMS评分、体成分、血检",     color:C.teal },
              { icon:"🔬", title:"影像资料", sub:"X光、CT、MRI",               color:C.blue },
              { icon:"📐", title:"姿势评估", sub:"正面/侧面/背面站立照片",     color:C.amber },
              { icon:"📝", title:"医嘱报告", sub:"手术记录、物理治疗师评估",   color:C.coral },
            ].map(t => (
              <div key={t.title} style={{ background:C.surface, border:`1px solid ${C.border}`,
                borderRadius:12, padding:"14px 16px", display:"flex", gap:10 }}>
                <span style={{ fontSize:22 }}>{t.icon}</span>
                <div>
                  <div style={{ fontSize:12.5, fontWeight:600, color:t.color, marginBottom:2,
                    fontFamily:"'Syne',sans-serif" }}>{t.title}</div>
                  <div style={{ fontSize:11.5, color:C.textSec }}>{t.sub}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Drop zone */}
          <div onClick={() => fileRef.current?.click()}
            onDragOver={e => e.preventDefault()}
            onDrop={e => { e.preventDefault(); setFiles(p => [...p, ...[...e.dataTransfer.files].map(f => f.name)]); }}
            style={{ border:`1.5px dashed ${C.borderHi}`, borderRadius:14,
              padding:"28px 20px", textAlign:"center", cursor:"pointer",
              background:C.surfaceHi, transition:"border-color 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.borderColor = C.teal}
            onMouseLeave={e => e.currentTarget.style.borderColor = C.borderHi}>
            <input ref={fileRef} type="file" multiple
              accept=".pdf,.jpg,.jpeg,.png,.dcm,.xlsx,.csv"
              style={{ display:"none" }}
              onChange={e => setFiles(p => [...p, ...[...e.target.files].map(f => f.name)])} />
            <p style={{ fontSize:14, color:C.textSec, marginBottom:4 }}>拖拽文件到此处，或点击选择</p>
            <p style={{ fontSize:11.5, color:C.textMuted }}>PDF · JPG · PNG · DICOM · Excel</p>
          </div>

          {/* 已上传文件列表 */}
          {files.length > 0 && (
            <div style={{ marginTop:12 }}>
              {files.map((f, i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:10,
                  padding:"9px 14px", background:C.surface, borderRadius:9,
                  marginBottom:6, border:`1px solid ${C.border}` }}>
                  <span style={{ fontSize:12, color:C.teal, flex:1 }}>📄 {f}</span>
                  <span style={{ fontSize:11, color:C.teal, background:C.tealGlow,
                    padding:"2px 8px", borderRadius:4 }}>已上传</span>
                  <span style={{ color:C.textMuted, cursor:"pointer", fontSize:16 }}
                    onClick={() => setFiles(p => p.filter((_, j) => j !== i))}>×</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ display:"flex", justifyContent:"space-between" }}>
          <button className="btn-g" onClick={() => setStep(2)}>← 返回</button>
          <button className="btn-p" onClick={startAnalysis}>
            {files.length > 0 || selfDesc.length > 10
              ? "开始 AI 综合分析 →"
              : "跳过，直接生成方案 →"}
          </button>
        </div>
      </div>
    </div>
  );

  // ── Step 4: 分析动画 ─────────────────────────────────────
  if (step === 4) return (
    <div style={{ background:C.bg, minHeight:"100vh", color:C.text,
      fontFamily:"'DM Sans',sans-serif", display:"flex", alignItems:"center",
      justifyContent:"center" }}>
      <div className="fade-up" style={{ textAlign:"center", maxWidth:480, padding:"0 32px" }}>
        <div style={{ width:72, height:72, borderRadius:"50%",
          border:`2px solid ${C.border}`, borderTop:`2px solid ${C.teal}`,
          margin:"0 auto 32px", animation:"spin 1s linear infinite" }} />
        <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:28, fontWeight:800,
          marginBottom:10, letterSpacing:"-0.03em" }}>AI 正在分析你的数据</h2>
        <p style={{ color:C.textSec, fontSize:14, marginBottom:36, fontWeight:300 }}>
          整合神经运动科学数据库，匹配最优训练协议
        </p>

        <div style={{ background:C.border, borderRadius:99, height:4, marginBottom:10, overflow:"hidden" }}>
          <div style={{ width:`${progress}%`, height:"100%", background:C.teal,
            borderRadius:99, transition:"width 0.28s ease" }} />
        </div>
        <p style={{ fontSize:12, color:C.teal, marginBottom:32,
          fontFamily:"'Syne',sans-serif", fontWeight:600 }}>{progress}%</p>

        <div style={{ textAlign:"left", display:"flex", flexDirection:"column", gap:10 }}>
          {analysisTasks.map((t, i) => {
            const done = progress >= t.thresh;
            return (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:10,
                opacity: done ? 1 : 0.28, transition:"opacity 0.4s" }}>
                <CheckCircle done={done} />
                <span style={{ fontSize:13.5, color: done ? C.text : C.textSec }}>{t.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  return null;
}
