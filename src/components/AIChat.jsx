// ─────────────────────────────────────────────────────────────
// components/AIChat.jsx
// 实时 AI 对话窗口 — 调用 Claude API，方案上下文感知
// 注意：本地开发时需要后端代理（避免暴露API密钥）
// ─────────────────────────────────────────────────────────────
import { useState, useRef, useEffect } from "react";
import { C } from "../theme";
import { Pulse } from "./UI";

// 构建系统提示——包含用户的完整训练上下文
function buildSystemPrompt(context) {
  const { goal, metrics, conditions, currentWeek, todayPlan, selfDescription } = context;
  return `你是 NeuroFit 的 AI 训练顾问，专注于运动科学与康复运动学。
  
用户信息：
- 训练目标：${goal?.cn || "未指定"}
- 年龄：${metrics?.age || "未知"}岁，性别：${metrics?.gender || "未知"}
- 身高/体重：${metrics?.height || "—"}cm / ${metrics?.weight || "—"}kg
- 既往病史：${conditions?.length ? conditions.join("、") : "无"}
- 用户自述：${selfDescription || "无"}
- 当前训练周次：第${currentWeek || 1}周
- 今日训练计划：${todayPlan?.focus || "休息日"}

你的角色：
1. 用温暖、专业、鼓励的语气回答问题
2. 根据用户的训练目标和健康状况给出个性化建议
3. 在讨论疼痛或伤病时，明确建议何时需要就医
4. 强调正确动作模式优先于重量和强度
5. 用脑科学和运动科学原理解释建议，让用户理解"为什么"
6. 主动关注用户的心理状态，提供鼓励

回复格式：简洁、直接，3-5句话为宜。不要用过多的标题和列表，保持对话感。
遇到医疗紧急情况，立即建议就医，不要尝试诊断。`;
}

export default function AIChat({ context }) {
  const [messages, setMessages] = useState([
    {
      role:"assistant",
      content: `你好！我是你的 NeuroFit AI 顾问。我已经了解了你的训练方案——有任何关于动作、疼痛、饮食补剂或训练感受的问题，随时问我。今天感觉怎么样？`
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // 自动滚动到最新消息
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior:"smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    setError(null);

    // 追加用户消息
    const newMessages = [...messages, { role:"user", content:userMsg }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method:"POST",
        headers: { "Content-Type":"application/json" },
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514",
          max_tokens:1000,
          system: buildSystemPrompt(context),
          // 只传最近10条消息，避免超出上下文窗口
          messages: newMessages.slice(-10).map(m => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) throw new Error(`API错误: ${response.status}`);
      const data = await response.json();
      const reply = data.choices?.[0]?.message?.content || "抱歉，我没有理解你的问题。";

      setMessages(prev => [...prev, { role:"assistant", content:reply }]);
    } catch (err) {
      setError("连接失败，请稍后重试。如在本地开发，请确保配置了API代理。");
      console.error("Claude API error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // 快速问题建议
  const quickQuestions = [
    "今天训练结束后腰部有点酸，正常吗？",
    "我的动作总是发力不对，怎么改善？",
    "最近睡眠不好，需要调整训练吗？",
    "有什么适合我现在状态的拉伸推荐吗？",
  ];

  return (
    <div style={{ background:C.surface, border:`1px solid ${C.border}`,
      borderRadius:16, overflow:"hidden" }}>

      {/* 标题栏 */}
      <div style={{ padding:"14px 18px", borderBottom:`1px solid ${C.border}`,
        display:"flex", alignItems:"center", gap:9 }}>
        <Pulse size={7} color={C.teal} />
        <span style={{ fontSize:13, fontWeight:600, fontFamily:"'Syne',sans-serif", color:C.text }}>
          NeuroFit AI 顾问
        </span>
        <span style={{ fontSize:11, color:C.textMuted, marginLeft:4 }}>
          · 实时解答，方案感知
        </span>
      </div>

      {/* 消息列表 */}
      <div style={{ height:320, overflowY:"auto", padding:"16px 18px",
        display:"flex", flexDirection:"column", gap:12 }}>
        {messages.map((msg, i) => (
          <div key={i} className="slide-in"
            style={{ display:"flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{
              maxWidth:"82%",
              background: msg.role === "user" ? C.teal : C.surfaceHi,
              borderRadius: msg.role === "user" ? "14px 14px 4px 14px" : "14px 14px 14px 4px",
              padding:"10px 14px",
              border: msg.role === "user" ? "none" : `1px solid ${C.border}`,
            }}>
              {/* AI头像 */}
              {msg.role === "assistant" && (
                <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:6 }}>
                  <div style={{ width:16, height:16, borderRadius:5, background:C.teal,
                    display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <svg width="9" height="9" viewBox="0 0 18 18" fill="none">
                      <path d="M9 2L3 7v9h4v-5h4v5h4V7L9 2z" stroke="#fff" strokeWidth="1.8"
                        strokeLinejoin="round" fill="none"/>
                    </svg>
                  </div>
                  <span style={{ fontSize:10.5, color:C.teal, fontWeight:600,
                    fontFamily:"'Syne',sans-serif" }}>AI 顾问</span>
                </div>
              )}
              <p style={{ fontSize:13, lineHeight:1.65,
                color: msg.role === "user" ? "#fff" : C.textSec }}>
                {msg.content}
              </p>
            </div>
          </div>
        ))}

        {/* 加载中 */}
        {loading && (
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ display:"flex", gap:4 }}>
              {[0,1,2].map(i => (
                <div key={i} style={{ width:6, height:6, borderRadius:"50%",
                  background:C.teal, opacity:0.6,
                  animation:`pulseRing 1.2s ease-in-out ${i*0.15}s infinite` }} />
              ))}
            </div>
            <span style={{ fontSize:11.5, color:C.textSec }}>正在思考中...</span>
          </div>
        )}

        {/* 错误提示 */}
        {error && (
          <div style={{ background:C.dangerGlow, border:`1px solid ${C.danger}44`,
            borderRadius:10, padding:"10px 14px" }}>
            <p style={{ fontSize:12, color:C.danger }}>{error}</p>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 快速问题 */}
      {messages.length <= 2 && (
        <div style={{ padding:"0 18px 10px", display:"flex", flexWrap:"wrap", gap:6 }}>
          {quickQuestions.map(q => (
            <button key={q}
              style={{ background:"transparent", border:`1px solid ${C.border}`,
                borderRadius:99, padding:"5px 12px", fontSize:11.5, color:C.textSec,
                cursor:"pointer", transition:"all 0.18s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = C.teal; e.currentTarget.style.color = C.teal; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.textSec; }}
              onClick={() => { setInput(q); inputRef.current?.focus(); }}>
              {q}
            </button>
          ))}
        </div>
      )}

      {/* 输入区 */}
      <div style={{ padding:"12px 18px", borderTop:`1px solid ${C.border}`,
        display:"flex", gap:10, alignItems:"flex-end" }}>
        <textarea
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="有任何问题都可以问我，例如：今天练完膝盖有点不舒服..."
          style={{ minHeight:44, maxHeight:120, resize:"none", borderRadius:10,
            fontSize:13, lineHeight:1.6, flex:1 }}
          rows={1}
        />
        <button className="btn-p"
          disabled={!input.trim() || loading}
          onClick={sendMessage}
          style={{ padding:"11px 16px", flexShrink:0 }}>
          发送
        </button>
      </div>
    </div>
  );
}
