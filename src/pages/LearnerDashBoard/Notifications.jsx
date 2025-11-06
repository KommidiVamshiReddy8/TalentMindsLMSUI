import React, { useState } from "react";

const initial = [
  { id: "n1", text: "Assignment 1 graded", time: "2h ago", read: false },
  { id: "n2", text: "New course: UI/UX Fundamentals", time: "1d ago", read: false },
];

export default function Notifications() {
  const [notes, setNotes] = useState(initial);

  function markRead(id) {
    setNotes((n) => n.map((x) => (x.id === id ? { ...x, read: true } : x)));
  }

  return (
    <div>
      <h1 className="page-title">Notifications</h1>
      <div className="list">
        {notes.map((n) => (
          <div key={n.id} className={`note ${n.read ? "read" : "unread"}`}>
            <div>
              <div className="txt">{n.text}</div>
              <div className="time">{n.time}</div>
            </div>
            {!n.read && <button className="btn" onClick={() => markRead(n.id)}>Mark read</button>}
          </div>
        ))}
      </div>

      <style>{`
        .page-title{ font-size:1.5rem; margin-bottom:12px; color:#0f172a; }
        .list{ display:flex; flex-direction:column; gap:10px; }
        .note{ display:flex; justify-content:space-between; align-items:center; padding:12px; border-radius:10px; background:#fff; box-shadow:0 8px 30px rgba(2,6,23,0.05); }
        .note.unread .txt{ font-weight:800; }
        .time{ color:#6b7280; font-size:0.85rem; margin-top:6px; }
        .btn{ padding:8px 10px; background:#2563eb; color:#fff; border-radius:8px; border:none; cursor:pointer; }
      `}</style>
    </div>
  );
}