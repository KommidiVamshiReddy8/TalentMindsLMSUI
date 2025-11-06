import React from "react";
import { Link } from "react-router-dom";

const demo = [
  { id: "c1", title: "React for Beginners", grade: 88, progress: 92 },
  { id: "c2", title: "Advanced JavaScript", grade: 74, progress: 78 },
  { id: "c3", title: "UI/UX Fundamentals", grade: 95, progress: 100 },
  { id: "c4", title: "Data Structures", grade: 68, progress: 64 },
];

export default function Grades() {
  const avg = Math.round(demo.reduce((s, c) => s + c.grade, 0) / demo.length);

  return (
    <div className="grades-page">
      <header className="grades-head">
        <div>
          <h1>Progress & Grades</h1>
          <p className="muted">Overview of course progress and recent grades</p>
        </div>

        <div className="summary">
          <div className="gpa">
            <div className="gpa-num">{avg}</div>
            <div className="gpa-sub">Avg Score</div>
          </div>
          <Link to="/dashboard/my-courses" className="view-courses">My Courses</Link>
        </div>
      </header>

      <section className="cards">
        {demo.map((c) => (
          <article className="card" key={c.id}>
            <div className="card-left">
              <div className="title">{c.title}</div>
              <div className="meta">Grade: <strong>{c.grade}%</strong></div>

              <div className="prog">
                <div className="bar">
                  <div className="fill" style={{ width: `${c.progress}%` }} />
                </div>
                <div className="pct">{c.progress}%</div>
              </div>
            </div>

            <div className="card-right">
              <div className={`badge ${c.grade >= 85 ? "high" : c.grade >= 70 ? "mid" : "low"}`}>
                {c.grade >= 85 ? "Excellent" : c.grade >= 70 ? "Good" : "Needs Work"}
              </div>
            </div>
          </article>
        ))}
      </section>

      <style>{`
        .grades-page { padding:22px; max-width:1100px; margin:0 auto; font-family: Inter, system-ui, Arial; color:#0f172a; }
        .grades-head { display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:18px; }
        .grades-head h1 { margin:0; font-size:1.45rem; }
        .muted { margin:4px 0 0; color:#6b7280; font-size:0.95rem; }

        .summary { display:flex; align-items:center; gap:14px; }
        .gpa { background:linear-gradient(90deg,#06b6d4,#3b82f6); color:#fff; padding:10px 14px; border-radius:10px; display:flex; flex-direction:column; align-items:center; min-width:88px; }
        .gpa-num { font-weight:900; font-size:1.25rem; }
        .gpa-sub { font-size:0.85rem; opacity:0.95; }
        .view-courses { background:#eef2ff; color:#2563eb; padding:8px 10px; border-radius:8px; text-decoration:none; font-weight:700; }

        .cards { display:grid; grid-template-columns:repeat(2,1fr); gap:14px; }
        .card { background:#fff; border-radius:12px; padding:14px; display:flex; justify-content:space-between; align-items:center; box-shadow:0 10px 30px rgba(2,6,23,0.06); }
        .card-left { flex:1; min-width:0; }
        .title { font-weight:800; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
        .meta { color:#64748b; margin-top:6px; font-size:0.92rem; }

        .prog { display:flex; align-items:center; gap:10px; margin-top:12px; }
        .bar { flex:1; height:10px; background:#f1f5f9; border-radius:999px; overflow:hidden; }
        .fill { height:100%; background:linear-gradient(90deg,#34d399,#06b6d4); transition:width .6s cubic-bezier(.2,.9,.2,1); }
        .pct { width:48px; text-align:right; font-weight:800; color:#0f172a; }

        .card-right { display:flex; align-items:center; gap:10px; margin-left:12px; }
        .badge { padding:8px 10px; border-radius:10px; font-weight:800; color:#fff; }
        .badge.high { background: linear-gradient(90deg,#10b981,#06b6d4); }
        .badge.mid { background: linear-gradient(90deg,#f59e0b,#f97316); }
        .badge.low { background: linear-gradient(90deg,#ef4444,#f43f5e); }

        @media(max-width:900px){
          .cards { grid-template-columns:1fr; }
          .grades-head { flex-direction:column; align-items:flex-start; gap:8px; }
        }
      `}</style>
    </div>
  );
}