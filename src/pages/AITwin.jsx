import { useState } from "react";
import { MessageCircle, Activity, Brain, ShieldCheck } from "lucide-react";
import AvatarScene from "../components/ai-twin/AvatarScene";
import "../styles/ai-twin.css";

const features = [
  {
    icon: Activity,
    title: "Activities",
    description: "Review activities you choose to record.",
  },
  {
    icon: Brain,
    title: "Memory",
    description: "Manage preferences and saved information.",
  },
  {
    icon: ShieldCheck,
    title: "Action approvals",
    description: "Review tasks before they are executed.",
  },
];

export default function AITwin() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! I'm your AI Twin. You can tell me what you're working on or ask me to help organize your activities.",
    },
  ]);
  const [loading, setLoading] = useState(false);

  async function sendMessage(event) {
    event.preventDefault();

    const text = message.trim();
    if (!text || loading) return;

    setMessages((current) => [
      ...current,
      { role: "user", content: text },
    ]);
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_AI_API_URL}/api/chat`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text }),
        }
      );

      if (!response.ok) {
        throw new Error("The assistant service is unavailable.");
      }

      const data = await response.json();

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: data.reply || "I couldn't generate a response.",
        },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            "I couldn't connect to the AI service. Check that the backend is running.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="ai-twin-page">
      <header className="ai-twin-header">
        <div>
          <span className="ai-twin-eyebrow">PERSONAL AI SYSTEM</span>
          <h1>AI Twin</h1>
          <p>Your personal assistant for activities, memory, and tasks.</p>
        </div>

        <span className="ai-twin-status">
          <span className="ai-twin-status-dot" />
          Assistant workspace
        </span>
      </header>

      <div className="ai-twin-layout">
        <section className="ai-twin-main">
          <div className="ai-twin-avatar-card">
            <AvatarScene />
            <div className="ai-twin-avatar-caption">
              <div>
                <strong>Your Avatar</strong>
                <p>3D assistant · Ready to interact</p>
              </div>
              <MessageCircle size={20} />
            </div>
          </div>

          <section className="ai-twin-chat">
            <div className="ai-twin-section-heading">
              <h2>Conversation</h2>
              <span>{messages.length} messages</span>
            </div>

            <div className="ai-twin-messages" aria-live="polite">
              {messages.map((item, index) => (
                <div
                  key={`${item.role}-${index}`}
                  className={`ai-twin-message ${item.role}`}
                >
                  <span>
                    {item.role === "assistant" ? "AI Twin" : "You"}
                  </span>
                  <p>{item.content}</p>
                </div>
              ))}

              {loading && (
                <p className="ai-twin-loading">Thinking…</p>
              )}
            </div>

            <form className="ai-twin-composer" onSubmit={sendMessage}>
              <input
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Ask your AI Twin something…"
                aria-label="Message your AI Twin"
                maxLength={2000}
              />
              <button type="submit" disabled={loading || !message.trim()}>
                Send
              </button>
            </form>
          </section>
        </section>

        <aside className="ai-twin-sidebar">
          <section className="ai-twin-info-card">
            <h2>Personal workspace</h2>
            <p>
              Activities and memories will be saved only when the relevant
              backend feature is connected and authorized.
            </p>
          </section>

          {features.map(({ icon: Icon, title, description }) => (
            <section className="ai-twin-feature" key={title}>
              <Icon size={22} />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </section>
          ))}
        </aside>
      </div>
    </main>
  );
}