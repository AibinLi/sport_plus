// server.js
import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, "dist");
const indexFile = path.join(distDir, "index.html");

app.set("trust proxy", true);

app.use(express.json({ limit: "10kb" }));
app.use(cors({
  origin: process.env.ALLOWED_ORIGIN || "*",
  methods: ["POST", "GET"],
}));

// 限流
const rateLimitMap = new Map();
const LIMIT_PER_DAY = 20;

function rateLimit(req, res, next) {
  const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;
  const todayKey = `${ip}_${new Date().toDateString()}`;
  const record = rateLimitMap.get(todayKey) || { count: 0 };
  record.count++;
  rateLimitMap.set(todayKey, record);
  if (record.count > LIMIT_PER_DAY) {
    return res.status(429).json({ error: "今日提问次数已达上限（20次），明天再来吧～" });
  }
  next();
}

setInterval(() => {
  const today = new Date().toDateString();
  for (const [key] of rateLimitMap) {
    if (!key.includes(today)) rateLimitMap.delete(key);
  }
}, 60 * 60 * 1000);

// 主接口
app.post("/api/chat", rateLimit, async (req, res) => {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) return res.status(500).json({ error: "服务器未配置 API Key" });

  const { messages, system, max_tokens } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "请求格式错误" });
  }

  try {
    const response = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type":  "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: system
          ? [{ role: "system", content: system }, ...messages]
          : messages,
        max_tokens: max_tokens || 1000,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("DeepSeek API 错误:", errText);
      return res.status(response.status).json({ error: "AI 服务暂时不可用" });
    }

    const data = await response.json();
    res.json(data);

  } catch (err) {
    console.error("服务器错误:", err);
    res.status(500).json({ error: "服务器内部错误" });
  }
});

// 健康检查
app.get("/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

app.use(express.static(distDir));

app.use((req, res, next) => {
  if (req.method !== "GET" || req.path.startsWith("/api/") || req.path === "/health") {
    return next();
  }

  if (!fs.existsSync(indexFile)) {
    return next();
  }

  res.sendFile(indexFile);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`? 后端服务器运行在 http://localhost:${PORT}`);
  console.log(`? API Key 状态: ${process.env.DEEPSEEK_API_KEY ? "已配置" : "?? 未配置"}`);
});
