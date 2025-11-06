// import React from "react";

export default function Business() {
  return (
    <section className="business">
      <div className="container">
        <h1>Corporate Learning Solutions</h1>
        <p className="subtitle">
          Upskill your workforce with TalentMinds’ enterprise-grade learning platform designed for measurable impact.
        </p>

        <div className="grid">
          <div className="card">
            <h3>🏢 Custom Learning Paths</h3>
            <p>We tailor programs to your company’s specific needs — from onboarding to advanced tech training.</p>
          </div>
          <div className="card">
            <h3>📊 Performance Analytics</h3>
            <p>Track progress, skill adoption, and ROI through our advanced learning analytics dashboard.</p>
          </div>
          <div className="card">
            <h3>🧑‍💻 Live Mentor Support</h3>
            <p>Offer your employees guidance through live sessions with our expert instructors and mentors.</p>
          </div>
          <div className="card">
            <h3>🌐 Global Enterprise Access</h3>
            <p>Support teams across geographies with cloud-based access and localized content delivery.</p>
          </div>
        </div>

        <button className="cta-btn">Request a Demo →</button>
      </div>

      <style>{`
        .business {
          min-height: 100vh;
          background: linear-gradient(135deg, #dbeafe, #bfdbfe);
          font-family: 'Inter', sans-serif;
          text-align: center;
          padding: 80px 20px;
        }
        h1 {
          color: #0b4da3;
          font-size: 2.6rem;
          font-weight: 800;
          margin-bottom: 16px;
        }
        .subtitle {
          color: #475569;
          max-width: 750px;
          margin: 0 auto 60px;
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
          margin-bottom: 60px;
        }
        .card {
          background: #fff;
          padding: 28px 20px;
          border-radius: 16px;
          box-shadow: 0 6px 20px rgba(11,77,163,0.08);
          text-align: left;
          transition: all 0.3s ease;
        }
        .card:hover {
          transform: translateY(-6px);
          box-shadow: 0 10px 28px rgba(37,99,235,0.15);
        }
        .card h3 {
          color: #0b4da3;
          margin-bottom: 10px;
        }
        .card p {
          color: #334155;
          font-size: 0.95rem;
          line-height: 1.6;
        }
        .cta-btn {
          background: #2563eb;
          color: white;
          border: none;
          padding: 14px 30px;
          border-radius: 8px;
          font-weight: 700;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .cta-btn:hover {
          background: #1d4ed8;
        }
        @media (max-width: 600px) {
          h1 { font-size: 2rem; }
        }
      `}</style>
    </section>
  );
}
