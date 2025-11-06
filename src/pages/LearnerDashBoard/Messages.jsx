import React from "react";
import { useAppState } from "../../state/AppState.jsx";

export default function Messages() {
  const { messages, markMessageRead } = useAppState();

  return (
    <div className="page-wrap">
      <header className="page-head"><h1>Messages</h1><p className="muted">Inbox</p></header>

      <div className="list">
        {messages.length === 0 && <div className="empty">No messages</div>}
        {messages.map(m => (
          <div className="msg" key={m.id}>
            <div>
              <strong>{m.from}</strong>
              <div className="muted">{m.text}</div>
            </div>
            <div style={{display:'flex', gap:8}}>
              <button className="btn" onClick={()=> markMessageRead(m.id)}>{m.unread ? "Mark read" : "Open"}</button>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .page-wrap{ max-width:900px; margin:18px auto; padding:12px; }
        .msg{ background:#fff; padding:12px; border-radius:10px; margin-bottom:8px; display:flex; justify-content:space-between; align-items:center; box-shadow:0 8px 20px rgba(2,6,23,0.04); }
        .btn{ background:#2563eb; color:#fff; padding:8px 10px; border-radius:8px; border:none; cursor:pointer; }
      `}</style>
    </div>
  );
}