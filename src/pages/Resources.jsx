import React from "react";
import { useNavigate } from "react-router-dom";

export default function Resources() {
  const navigate = useNavigate();

  return (
    <section className="resources">
      <div className="container">
        <h1>Learning Resources & Insights</h1>
        <p className="subtitle">
          Access curated articles, guides, and tools to help you stay ahead in your learning journey.  
          Everything you need to learn, grow, and succeed — all in one place.
        </p>

        <div className="grid">
          <div className="card">
            <h3>📘 Career Guides</h3>
            <p>Get expert insights on building a successful career in tech, management, and data-driven industries.</p>
            <button onClick={() => window.open("#", "_blank")} className="read-btn">
              Read Articles →
            </button>
          </div>

          <div className="card">
            <h3>🎥 Webinars & Workshops</h3>
            <p>Join live or recorded sessions with mentors, industry leaders, and recruiters shaping the tech landscape.</p>
            <button onClick={() => window.open("#", "_blank")} className="read-btn">
              Watch Now →
            </button>
          </div>

          <div className="card">
            <h3>🧠 Learning Tools</h3>
            <p>Explore productivity and skill-building tools designed to help learners practice effectively.</p>
            <button onClick={() => window.open("#", "_blank")} className="read-btn">
              Try Tools →
            </button>
          </div>

          <div className="card">
            <h3>📰 Industry News</h3>
            <p>Stay up to date with the latest trends and technologies transforming the global workforce.</p>
            <button onClick={() => window.open("#", "_blank")} className="read-btn">
              Explore Updates →
            </button>
          </div>
        </div>

        <button
          className="back-btn"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "instant" });
            navigate("/");
          }}
        >
          ← Back to Home
        </button>
      </div>

      <style>{`
        .resources {
          min-height: 100vh;
          background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
          font-family: 'Inter', sans-serif;
          padding: 80px 20px;
          text-align: center;
        }

        h1 {
          color: #0c4a6e;
          font-size: 2.8rem;
          font-weight: 800;
          margin-bottom: 16px;
        }

        .subtitle {
          color: #334155;
          font-size: 1.15rem;
          max-width: 800px;
          margin: 0 auto 50px;
          line-height: 1.7;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 30px;
          margin-bottom: 60px;
        }

        .card {
          background: #fff;
          border-radius: 16px;
          padding: 26px 20px;
          box-shadow: 0 6px 18px rgba(0,0,0,0.08);
          transition: all 0.3s ease;
          text-align: left;
        }

        .card:hover {
          transform: translateY(-6px);
          box-shadow: 0 10px 28px rgba(37,99,235,0.15);
        }

        .card h3 {
          color: #0369a1;
          font-size: 1.2rem;
          margin-bottom: 10px;
        }

        .card p {
          color: #475569;
          font-size: 0.95rem;
          margin-bottom: 15px;
          line-height: 1.6;
        }

        .read-btn {
          background: #0284c7;
          color: #fff;
          border: none;
          padding: 10px 18px;
          border-radius: 8px;
          font-weight: 600;
          font-size: 0.95rem;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .read-btn:hover {
          background: #0369a1;
        }

        .back-btn {
          background: #0284c7;
          color: white;
          border: none;
          padding: 12px 26px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .back-btn:hover {
          background: #0369a1;
        }

        @media (max-width: 600px) {
          h1 { font-size: 2rem; }
          .subtitle { font-size: 1rem; }
        }
      `}</style>
    </section>
  );
}
