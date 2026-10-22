import "dotenv/config";
import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
const port = Number(process.env.PORT || 4000);

const apiKey = process.env.OPENAI_API_KEY;
const model = process.env.OPENAI_MODEL;

if (!apiKey || !model) {
  throw new Error("Set OPENAI_API_KEY and OPENAI_MODEL in services/api/.env");
}

const ai = new OpenAI({ apiKey });

app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173",
  })
);
app.use(express.json({ limit: "20kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/chat", async (req, res) => {
  const message =
    typeof req.body?.message === "string" ? req.body.message.trim() : "";

  if (!message || message.length > 2000) {
    res.status(400).json({
      error: "Message must contain between 1 and 2000 characters.",
    });
    return;
  }

  try {
    const result = await ai.responses.create({
      model,
      instructions: [
        "You are a helpful personal AI avatar assistant.",
        "Be friendly, clear, and practical.",
        "Do not claim to have monitored activity unless the user explicitly provided it.",
        "Do not claim to have performed an action unless the server confirms it.",
        "Never request passwords, secret keys, or authentication codes.",
        "Ask for confirmation before any action that affects files, accounts, or external services.",
      ].join(" "),
      input: message,
    });

    res.json({ reply: result.output_text });
  } catch (error) {
    console.error("AI request failed:", error);
    res.status(502).json({ error: "AI service request failed." });
  }
});

app.listen(port, () => {
  console.log(`AI Twin API listening on http://localhost:${port}`);
});
