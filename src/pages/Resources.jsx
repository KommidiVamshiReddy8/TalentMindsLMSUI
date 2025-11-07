import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// --- Mock Data: Replace this with your API call to fetch resource categories ---
const MOCK_RESOURCE_CATEGORIES = [
  { 
    id: "guides", 
    title: "📘 Career Guides & Articles", 
    description: "Get expert insights on building a successful career in tech, management, and data-driven industries.",
    path: "/resources/guides",
    count: 42
  },
  { 
    id: "webinars", 
    title: "🎥 Webinars & Workshops", 
    description: "Join live or recorded sessions with mentors, industry leaders, and recruiters shaping the tech landscape.",
    path: "/resources/webinars",
    count: 15
  },
  { 
    id: "tools", 
    title: "🧠 Learning Tools & Utilities", 
    description: "Explore productivity and skill-building tools designed to help learners practice effectively.",
    path: "/resources/tools",
    count: 8
  },
  { 
    id: "news", 
    title: "📰 Industry News & Trends", 
    description: "Stay up to date with the latest trends and technologies transforming the global workforce.",
    path: "/resources/news",
    count: 120 
  }
];

export default function Resources() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- 1. Data Fetching Simulation ---
  useEffect(() => {
    // In a real application, you would use:
    // resourcesService.fetchCategories().then(data => setCategories(data)).catch(err => setError(err.message));
    
    setTimeout(() => {
      setCategories(MOCK_RESOURCE_CATEGORIES);
      setLoading(false);
    }, 800);
  }, []);

  if (loading) {
    return (
        <div className="loading-state">
            <h1>Loading Resources...</h1>
            <p>Gathering all the latest guides and tools for you.</p>
        </div>
    );
  }

  if (error) {
    return <div className="error-state">Error: {error}</div>;
  }

  return (
    <section className="resources">
      <div className="container">
        <h1>Learning Resources & Insights</h1>
        <p className="subtitle">
          Access curated articles, guides, and tools to help you stay ahead in your learning journey. 
          Everything you need to learn, grow, and succeed — all in one place.
        </p>

        {/* --- 2. Dynamic Grid Rendering --- */}
        <div className="grid">
          {categories.map((category) => (
            <div 
                key={category.id} 
                className="card"
                // Navigate to a specific resource list page on click
                onClick={() => navigate(category.path)} 
            >
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <div className="card-footer">
                 <span className="resource-count">{category.count} items available</span>
                 <button 
                    className="read-btn"
                    onClick={(e) => { 
                        e.stopPropagation(); // Prevents card's onClick from triggering twice
                        navigate(category.path);
                    }}
                 >
                    Explore Resources →
                 </button>
              </div>
            </div>
          ))}
        </div>

        {/* --- 3. Back Button Functionality --- */}
        <button
          className="back-btn"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "instant" });
            navigate(-1); // Navigate back to the previous page (e.g., Dashboard)
          }}
        >
          ← Back
        </button>
      </div>

      <style>{`
        /* Add the original CSS here */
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
        
        /* Loading State Styling */
        .loading-state {
            padding: 200px 0;
            color: #0c4a6e;
        }
        .loading-state h1 { font-size: 2rem; }
        .loading-state p { font-size: 1.1rem; color: #475569; }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); /* slightly wider cards */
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
          display: flex; /* Flex to align content and button */
          flex-direction: column;
          justify-content: space-between;
          cursor: pointer;
        }

        .card:hover {
          transform: translateY(-6px);
          box-shadow: 0 10px 28px rgba(37,99,235,0.15);
        }

        .card h3 {
          color: #0369a1;
          font-size: 1.4rem; /* slightly larger title */
          margin-bottom: 10px;
        }

        .card p {
          color: #475569;
          font-size: 1rem;
          margin-bottom: 20px;
          line-height: 1.6;
          flex-grow: 1; /* Allows paragraph to fill space */
        }
        
        .card-footer {
            border-top: 1px solid #f1f5f9;
            padding-top: 15px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .resource-count {
            font-size: 0.85rem;
            color: #64748b;
            font-weight: 500;
        }

        .read-btn {
          background: #0284c7;
          color: #fff;
          border: none;
          padding: 10px 18px;
          border-radius: 8px;
          font-weight: 600;
          font-size: 0.9rem;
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
          .card-footer { flex-direction: column; align-items: flex-start; gap: 10px; }
        }
      `}</style>
    </section>
  );
}