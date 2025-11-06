import React from "react";

export default function DashboardHome() {
  const raw = localStorage.getItem("learner");
  const learner = raw ? JSON.parse(raw) : null;

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ marginBottom: 8 }}>
        Welcome{learner ? `, ${learner.firstName}` : ""}
      </h1>
      <p style={{ color: "#6b7280", marginBottom: 20 }}>
        Overview of your learning progress
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16 }}>
        <div style={{ background: "#fff", padding: 16, borderRadius: 8, boxShadow: "0 6px 18px rgba(0,0,0,0.04)" }}>
          <h3>Active Courses</h3>
          <div style={{ fontSize: 24, fontWeight: 700 }}>3</div>
        </div>
        <div style={{ background: "#fff", padding: 16, borderRadius: 8, boxShadow: "0 6px 18px rgba(0,0,0,0.04)" }}>
          <h3>Assignments</h3>
          <div style={{ fontSize: 24, fontWeight: 700 }}>2 pending</div>
        </div>
        <div style={{ background: "#fff", padding: 16, borderRadius: 8, boxShadow: "0 6px 18px rgba(0,0,0,0.04)" }}>
          <h3>Certificates</h3>
          <div style={{ fontSize: 24, fontWeight: 700 }}>1</div>
        </div>
      </div>
    </div>
  );
}
