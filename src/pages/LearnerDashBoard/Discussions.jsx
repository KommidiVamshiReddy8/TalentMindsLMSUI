import React, { useState } from "react";

const demoThreads = [
  { id: "d1", title: "How to structure components?", replies: 6, author: "Asha" },
  { id: "d2", title: "State vs Props question", replies: 2, author: "Ravi" },
];

export default function Discussions() {
  const [threads, setThreads] = useState(demoThreads);
  const [newTitle, setNewTitle] = useState("");

  function createThread(e) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setThreads((t) => [{ id: `d${Date.now()}`, title: newTitle.trim(), replies: 0, author: "You" }, ...t]);
    setNewTitle("");
  }

  return (
    <div>
      <h1 className="page-title">Discussions</h1>

      <form onSubmit={createThread} className="create">
        <input placeholder="Start a new discussion..." value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
        <button className="btn">Create</button>
      </form>

      <div className="threads">
        {threads.map((th) => (
          <div className="thread" key={th.id}>
            <div>
              <div className="t-title">{th.title}</div>
              <div className="t-meta">By {th.author} • {th.replies} replies</div>
            </div>
            <button className="view">Open</button>
          </div>
        ))}
      </div>

      <style>{`
        .page-title{ font-size:1.5rem; margin-bottom:12px; color:#0f172a; }
        .create{ display:flex; gap:8px; margin-bottom:12px; }
        .create input{ flex:1; padding:10px; border-radius:8px; border:1px solid #e6eefc; }
        .btn{ padding:8px 10px; background:#06b6d4; color:#fff; border-radius:8px; border:none; cursor:pointer; font-weight:700; }
        .threads{ display:flex; flex-direction:column; gap:10px; }
        .thread{ display:flex; justify-content:space-between; align-items:center; padding:12px; background:#fff; border-radius:10px; box-shadow:0 8px 30px rgba(2,6,23,0.05); }
        .t-title{ font-weight:800; }
        .t-meta{ color:#6b7280; font-size:0.9rem; margin-top:6px; }
        .view{ padding:8px 10px; background:#2563eb; color:#fff; border-radius:8px; border:none; cursor:pointer; }
      `}</style>
    </div>
  );
}