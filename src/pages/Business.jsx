import React from "react";

export default function Business() {
  
  // Function to handle the demo request (e.g., open a form or navigate to a contact page)
  const handleDemoRequest = () => {
    // In a real application, this would navigate to the contact/demo request form page
    console.log("Navigating to Demo Request form...");
    alert("Schedule Consultation clicked! (In a real app, this submits a sales lead form.)");
  };

  return (
    <section className="business">
      <div className="container">
        
        {/* --- SECTION 1: ENTERPRISE CLIENT PITCH --- */}
        <h1>Enterprise Digital Transformation & Upskilling</h1>
        <p className="subtitle">
          Accelerate your organizational readiness with **TalentMinds Corporate**, the enterprise-grade learning platform built for measurable skill adoption and business impact.
        </p>

        <div className="grid">
          
          <div className="card">
            <h3>🎯 Role-Aligned Learning Paths</h3>
            <p>We map our curriculum to your team structure, delivering personalized learning plans for specific roles (e.g., AI Specialist, Cloud Architect).</p>
          </div>
          
          <div className="card">
            <h3>🧑‍🏫 Expert-Led Bootcamp Model</h3>
            <p>High-impact, instructor-led training and dedicated 1:1 mentorship from industry leaders, ensuring real-world application and hands-on skill development.</p>
          </div>
          
          <div className="card">
            <h3>🛠️ Hands-on Capstone Projects</h3>
            <p>Employees practice on real business challenges and simulated environments to validate new skills and achieve immediate job readiness.</p>
          </div>
          
          <div className="card">
            <h3>🌎 Global Deployment & Scale</h3>
            <p>Deploy training instantly across global teams with cloud access, localized content, and dedicated enterprise account management.</p>
          </div>
          
          <div className="card highlight-card">
            <h3>📈 Performance & ROI Dashboard</h3>
            <p>Monitor skill proficiency gaps, track employee certification rates, and quantify the **return on investment (ROI)** from your training spend in real-time.</p>
          </div>

        </div>

        <button 
          className="cta-btn"
          onClick={handleDemoRequest}
        >
          Schedule a Free Consultation →
        </button>
        
        {/* --- SECTION 2: INVESTOR & GROWTH METRICS PITCH --- */}
        <div className="growth-section">
            <h2>📈 Scaling the Future of Learning</h2>
            <p className="growth-subtitle">Our growth strategy focuses on scalable revenue, high retention, and efficient customer acquisition to ensure long-term company value.</p>
            
            <div className="metric-grid">
                <div className="metric-card">
                    <h4>💵 High Lifetime Value (CLTV)</h4>
                    <p>Focusing on enterprise accounts with predictable **Annual Recurring Revenue (ARR)** and **Net Revenue Retention (NRR)** via course expansion and seat growth.</p>
                </div>
                <div className="metric-card">
                    <h4>📉 Efficient Customer Acquisition (CAC)</h4>
                    <p>Building a robust sales funnel with an industry-leading **CLTV:CAC Ratio** (targeting 3:1+), proving our model is profitable and scalable.</p>
                </div>
                <div className="metric-card">
                    <h4>⭐ Product-Market Fit (Retention)</h4>
                    <p>Proven by an 85%+ **Course Completion Rate** and high **Active User** engagement, demonstrating a sticky product that minimizes revenue churn.</p>
                </div>
            </div>
             
        </div>
        
      </div>

      <style>{`
        .business {
          min-height: 100vh;
          background: linear-gradient(135deg, #dbeafe, #bfdbfe);
          font-family: 'Inter', sans-serif;
          text-align: center;
          padding: 80px 20px;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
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
          font-size: 1.15rem; 
          line-height: 1.7;
        }
        /* Grid for Feature Cards */
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); 
          gap: 30px;
          margin-bottom: 60px;
        }
        .card {
          background: #fff;
          padding: 28px 20px;
          border-radius: 16px;
          border: 1px solid #e0f2fe; 
          box-shadow: 0 6px 20px rgba(11,77,163,0.08);
          text-align: left;
          transition: all 0.3s ease;
          display: flex; 
          flex-direction: column;
        }
        .card:hover {
          transform: translateY(-6px);
          box-shadow: 0 10px 28px rgba(37,99,235,0.2);
        }
        .card.highlight-card {
            border: 2px solid #2563eb; 
            background: #eff6ff;
        }
        .card h3 {
          color: #0b4da3;
          font-size: 1.3rem; 
          margin-bottom: 10px;
        }
        .card p {
          color: #334155;
          font-size: 1rem;
          line-height: 1.6;
        }
        
        /* CTA Button */
        .cta-btn {
          background: #2563eb;
          color: white;
          border: none;
          padding: 16px 35px; 
          border-radius: 10px; 
          font-weight: 700;
          font-size: 1.1rem; 
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(37,99,235,0.4);
        }
        .cta-btn:hover {
          background: #1d4ed8;
          box-shadow: 0 6px 20px rgba(37,99,235,0.6);
        }

        /* --- New Investor Section Styles --- */
        .growth-section {
            padding: 80px 20px 40px;
            margin-top: 80px;
            background: #ffffff;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.05);
        }
        .growth-section h2 {
            color: #0b4da3;
            font-size: 2.2rem;
            font-weight: 800;
            margin-bottom: 10px;
        }
        .growth-subtitle {
            color: #475569;
            max-width: 700px;
            margin: 0 auto 40px;
            font-size: 1rem;
        }
        .metric-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 20px;
            margin-bottom: 40px;
        }
        .metric-card {
            background: #f1f5f9; /* Light grey/blue background */
            padding: 20px;
            border-radius: 12px;
            text-align: left;
            border-left: 5px solid #2563eb;
        }
        .metric-card h4 {
            color: #1d4ed8;
            font-size: 1.1rem;
            font-weight: 700;
            margin-bottom: 8px;
        }
        .metric-card p {
            color: #334155;
            font-size: 0.9rem;
        }
        
        /* Media Queries */
        @media (max-width: 600px) {
          h1 { font-size: 2rem; }
          .subtitle { font-size: 1rem; }
          .cta-btn { font-size: 1rem; padding: 14px 25px; }
          .grid { grid-template-columns: 1fr; }
          .growth-section { padding: 40px 15px 20px; margin-top: 40px; }
        }
      `}</style>
    </section>
  );
}