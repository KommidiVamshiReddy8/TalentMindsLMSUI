import React, { useEffect } from "react";

const outcomes = [
  { metric: "₹9.6 LPA", description: "Average starting salary", icon: "💼" },
  { metric: "92%", description: "Placed within 6 months", icon: "📈" },
  { metric: "200+", description: "Hiring partners", icon: "🏢" },
  { metric: "1.2M+", description: "Careers advanced", icon: "🌎" },
];

export default function CareerOutcomes() {
  useEffect(() => {
    const items = document.querySelectorAll(".co-item");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.2 }
    );
    items.forEach((item) => observer.observe(item));
  }, []);

  return (
    <section className="co-section">
      <div className="co-container">
        <h2 className="co-title">Career Outcomes That Speak for Themselves</h2>
        <p className="co-subtitle">
          Real learners. Real results. Empowering professionals to transition,
          grow, and lead in their dream careers.
        </p>

        <div className="co-grid">
          {outcomes.map((item, i) => (
            <div className="co-item fade-up" key={i}>
              <div className="co-icon">{item.icon}</div>
              <div>
                <h3 className="co-metric">{item.metric}</h3>
                <p className="co-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <button className="co-cta-btn">Download Placement Report →</button>
      </div>

      <style>{`
        .co-section {
          background: linear-gradient(90deg, #0b4da3 0%, #2563eb 100%);
          color: #fff;
          padding: 80px 20px;
          text-align: center;
        }
        .co-container { max-width: 1100px; margin: 0 auto; }
        .co-title { font-size: 2.3rem; font-weight: 800; margin-bottom: 10px; }
        .co-subtitle { color: #dbeafe; font-size: 1.1rem; margin-bottom: 60px; }

        .co-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 40px;
          margin-bottom: 50px;
        }

        .co-item {
          background: rgba(255,255,255,0.08);
          border-radius: 12px;
          padding: 25px 15px;
          display: flex;
          align-items: center;
          gap: 16px;
          text-align: left;
          transition: all 0.6s ease;
          opacity: 0;
          transform: translateY(40px);
        }
        .co-item.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .co-icon {
          font-size: 2.5rem;
          background: #fbbf24;
          color: #0b4da3;
          width: 70px;
          height: 70px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .co-metric { font-size: 1.8rem; font-weight: 700; color: #fbbf24; }
        .co-description { font-size: 1rem; color: #e0f2fe; margin-top: 4px; }

        .co-cta-btn {
          background: #fbbf24;
          color: #0b4da3;
          border: none;
          padding: 14px 36px;
          border-radius: 8px;
          font-size: 1.1rem;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.3s ease;
        }
        .co-cta-btn:hover { background: #facc15; }
      `}</style>
    </section>
  );
}
