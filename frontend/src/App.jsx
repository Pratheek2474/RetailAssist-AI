import { useState, useEffect, useRef } from "react";

const API = "http://localhost:8000";

const GREEN = "#2bff95ff";
const BUBBLE_USER = "#dad5d5ff";

function Avatar({ initials, color }) {
  return (
    <div style={{
      width: 36, height: 36, borderRadius: "50%",
      background: color || "#ccc",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 13, fontWeight: 500, color: "#fff",
      flexShrink: 0,
    }}>{initials}</div>
  );
}

function renderMarkdown(text) {
  if (!text) return null;
  return text
    .split(/\n+/)
    .filter(l => l.trim())
    .map((line, i) => {
      const isBold = /^\*\*(.+)\*\*$/.test(line.trim());
      const cleaned = line.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
      return (
        <p
          key={i}
          dangerouslySetInnerHTML={{ __html: cleaned }}
          style={{
            margin: isBold ? "0 0 4px" : "0 0 6px",
            lineHeight: 1.55,
            fontSize: 14,
          }}
        />
      );
    });
}

function formatTime(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function TypingDots() {
  return (
    <div style={{ display: "flex", gap: 5, alignItems: "center", padding: "4px 2px" }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          width: 8, height: 8, borderRadius: "50%",
          background: GREEN,
          animation: `bounce 1s ease-in-out ${i * 0.2}s infinite`,
        }} />
      ))}
    </div>
  );
}

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const bottomRef = useRef(null);

  useEffect(() => {
    fetch(`${API}/history`)
      .then(r => r.json())
      .then(data => { setMessages(data); setFetching(false); })
      .catch(() => setFetching(false));
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async () => {
    const prompt = input.trim();
    if (!prompt || loading) return;
    setInput("");
    setLoading(true);

    const optimistic = { id: Date.now(), prompt, response: null, timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, optimistic]);

    try {
      const res = await fetch(`${API}/query`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      setMessages(prev => prev.map(m => m.id === optimistic.id ? { ...m, response: data.response } : m));
    } catch {
      setMessages(prev => prev.map(m => m.id === optimistic.id ? { ...m, response: "Error: could not reach server." } : m));
    } finally {
      setLoading(false);
    }
  };

  const clearHistory = async () => {
    await fetch(`${API}/history`, { method: "DELETE" });
    setMessages([]);
  };

  const onKeyDown = e => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  };

  return (
    <div style={{ display: "flex",position: "sticky", flexDirection: "column", height: "100vh",width: "100vw", background: "#eef0f3", fontFamily: "system-ui, sans-serif" }}>
      <style>{`
        @keyframes bounce { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-6px)} }
        * { box-sizing: border-box; }
        textarea:focus { outline: none; }
      `}</style>

      {/* Header */}
      <div style={{
        background: "#fff", padding: "14px 20px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: "1px solid #e8e8e8",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: GREEN }} />
          <span style={{ fontSize: 15, fontWeight: 500, color: "#1a1a1a" }}>RAG Chat</span>
        </div>
        <button
          onClick={clearHistory}
          style={{ fontSize: 12, color: "#999", background: "none", border: "1px solid #e0e0e0", borderRadius: 6, padding: "4px 10px", cursor: "pointer" }}
        >clear</button>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "20px 16px", display: "flex", flexDirection: "column", gap: 20 }}>

        {fetching && (
          <div style={{ textAlign: "center", color: "#aaa", fontSize: 13, marginTop: 40 }}>loading history...</div>
        )}
        {!fetching && messages.length === 0 && (
          <div style={{ textAlign: "center", color: "#bbb", fontSize: 13, marginTop: 60 }}>ask something to get started</div>
        )}

        {messages.map(msg => (
          <div key={msg.id} style={{ display: "flex", flexDirection: "column", gap: 10 }}>

            {/* User bubble — right aligned */}
            <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "flex-end", gap: 8 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 3 }}>
                <div style={{
                  background: BUBBLE_USER,
                  color: "#1a1a1a",
                  padding: "10px 14px",
                  borderRadius: "18px 18px 4px 18px",
                  maxWidth: 350,
                  fontSize: 14,
                  lineHeight: 1.5,
                  textAlign: "left",
                }}>{msg.prompt}</div>
                <span style={{ fontSize: 11, color: "#000000ff" }}>{formatTime(msg.timestamp)}</span>
              </div>
              <Avatar initials="U" color="#b0b0b0" />
            </div>

            {/* AI bubble — left aligned */}
            <div style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
              <Avatar initials="AI" color={GREEN} />
              <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                <div style={{
                  background: GREEN,
                  color: "black",
                  padding: "10px 14px",
                  borderRadius: "18px 18px 18px 4px",
                  maxWidth: 400,
                  lineHeight: 1.55,
                  textAlign: "left",
                }}>
                  {msg.response === null
                    ? <TypingDots />
                    : renderMarkdown(msg.response)
                  }
                </div>
                {msg.response !== null && (
                  <span style={{ fontSize: 11, color: "#000000ff", paddingLeft: 4,textAlign: "left" }}>{formatTime(msg.timestamp)}</span>
                )}
              </div>
            </div>

          </div>
        ))}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ background: "#fff", position: "sticky", bottom: 0, padding: "12px 16px", borderTop: "1px solid #e8e8e8" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#f5f5f5", borderRadius: 28, padding: "8px 8px 8px 16px" }}>
          <textarea
            rows={1}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Type something"
            style={{
              flex: 1, background: "none", border: "none", resize: "none",
              fontSize: 14, color: "#1a1a1a", lineHeight: 1.5,
              fontFamily: "inherit", maxHeight: 120, overflowY: "auto",
            }}
          />
          <button
            onClick={send}
            disabled={loading || !input.trim()}
            style={{
              width: 36, height: 36, borderRadius: "50%",
              background: loading || !input.trim() ? "#ccc" : GREEN,
              border: "none", cursor: loading || !input.trim() ? "default" : "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "background 0.2s", flexShrink: 0,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}