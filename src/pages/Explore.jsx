import React, { useState } from "react";
import { Link } from "react-router-dom";

const allCourses = [
  {
    id: "react-for-beginners",
    title: "React for Beginners",
    author: "Asha K",
    price: 499,
    category: "Frontend",
    rating: 4.8,
    students: 1200,
    image: "https://source.unsplash.com/400x250/?reactjs,code",
    slug: "react-for-beginners",
  },
  {
    id: "advanced-js",
    title: "Advanced JavaScript",
    author: "Ravi P",
    price: 699,
    category: "Frontend",
    rating: 4.6,
    students: 900,
    image: "https://source.unsplash.com/400x250/?javascript,frontend",
    slug: "advanced-javascript",
  },
  {
    id: "ui-ux",
    title: "UI/UX Fundamentals",
    author: "Sneha R",
    price: 299,
    category: "Design",
    rating: 4.7,
    students: 1500,
    image: "https://source.unsplash.com/400x250/?design,uiux",
    slug: "ui-ux-fundamentals",
  },
  {
    id: "nodejs",
    title: "Node.js & APIs",
    author: "Kumar S",
    price: 599,
    category: "Backend",
    rating: 4.5,
    students: 1100,
    image: "https://source.unsplash.com/400x250/?nodejs,backend",
    slug: "nodejs-apis",
  },
  {
    id: "python-ds",
    title: "Python for Data Science",
    author: "Neha D",
    price: 799,
    category: "Data Science",
    rating: 4.9,
    students: 2000,
    image: "https://source.unsplash.com/400x250/?python,datascience",
    slug: "python-data-science",
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning Essentials",
    author: "Vikram S",
    price: 999,
    category: "Data Science",
    rating: 4.9,
    students: 1800,
    image: "https://source.unsplash.com/400x250/?machinelearning,ai",
    slug: "ai-ml-essentials",
  },
];

export default function Explore() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("popular");
  const [visible, setVisible] = useState(4);

  const categories = ["All", "Frontend", "Backend", "Design", "Data Science"];

  // Filtering logic
  let filtered = allCourses.filter(
    (c) =>
      (category === "All" || c.category === category) &&
      c.title.toLowerCase().includes(query.toLowerCase())
  );

  // Sorting logic
  if (sort === "price-low") filtered.sort((a, b) => a.price - b.price);
  else if (sort === "price-high") filtered.sort((a, b) => b.price - a.price);
  else if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);
  else if (sort === "popular") filtered.sort((a, b) => b.students - a.students);

  const displayedCourses = filtered.slice(0, visible);

  return (
    <div className="explore-page">
      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="wrap">
          <h1>Grow Your Skills with TalentMinds</h1>
          <p className="muted">
            Discover, learn, and master new skills through curated courses crafted by experts.
          </p>
          <div className="filters">
            <input
              type="text"
              placeholder="Search for a course..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((cat) => (
                <option key={cat}>{cat}</option>
              ))}
            </select>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="popular">Most Popular</option>
              <option value="rating">Top Rated</option>
              <option value="price-low">Price: Low → High</option>
              <option value="price-high">Price: High → Low</option>
            </select>
          </div>
        </div>
      </section>

      {/* ===== POPULAR COURSES ===== */}
      <section className="popular wrap">
        <h2>Explore Our Top Picks</h2>
        <div className="grid">
          {displayedCourses.map((c) => (
            <article key={c.id} className="card">
              <div className="image-wrap">
                <img src={c.image} alt={c.title} />
              </div>
              <div className="content">
                <h3>{c.title}</h3>
                <p className="sub">{c.author}</p>
                <p className="muted small">
                  ⭐ {c.rating} • {c.students.toLocaleString()} learners
                </p>
                <div className="cta">
                  <Link to={`/courses/${c.slug}`} className="btn primary">
                    View course
                  </Link>
                  <div className="price">₹{c.price}</div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {visible < filtered.length && (
          <div className="load-more">
            <button className="btn ghost" onClick={() => setVisible(visible + 3)}>
              Load More
            </button>
          </div>
        )}

        {filtered.length === 0 && (
          <p className="muted" style={{ textAlign: "center" }}>
            No courses found. Try different filters or keywords.
          </p>
        )}
      </section>

      {/* ===== FEATURES ===== */}
      <section className="about wrap">
        <h2>Why Choose TalentMinds?</h2>
        <div className="features">
          <div className="f">
            <h4>Expert-Led Courses</h4>
            <p className="muted">
              Learn directly from industry mentors who share real-world insights.
            </p>
          </div>
          <div className="f">
            <h4>Hands-On Learning</h4>
            <p className="muted">
              Practice through live projects, case studies, and interactive assignments.
            </p>
          </div>
          <div className="f">
            <h4>Data-Driven Growth</h4>
            <p className="muted">
              Track your progress, analyze performance, and grow confidently.
            </p>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="cta wrap">
        <h3>Ready to Begin Your Journey?</h3>
        <p className="muted">Start learning today and become part of the TalentMinds community.</p>
        <div style={{ display: "flex", gap: 12, marginTop: 16, justifyContent: "center" }}>
          <Link to="/courses" className="btn primary large">
            Browse All Courses
          </Link>
          <Link to="/become-mentor" className="btn ghost large">
            Become a Mentor
          </Link>
        </div>
      </section>

      {/* ===== STYLES ===== */}
      <style>{`
        .wrap { max-width: 1100px; margin: 0 auto; padding: 20px; font-family: 'Inter', system-ui, Arial; }
        .hero {
          background: linear-gradient(135deg, #0ea5a7 0%, #14b8a6 60%, #99f6e4 100%);
          color: white;
          padding: 70px 20px;
          text-align: center;
          border-radius: 0 0 60px 60px;
        }
        .hero h1 { font-size: 2.6rem; margin-bottom: 10px; font-weight: 700; }
        .hero .muted { color: rgba(255,255,255,0.9); font-size: 1.1rem; }
        .filters {
          display: flex; justify-content: center; flex-wrap: wrap;
          gap: 12px; margin-top: 28px;
        }
        input, select {
          padding: 10px 14px; border-radius: 10px; border: none;
          min-width: 180px; font-size: 1rem;
          box-shadow: 0 2px 6px rgba(0,0,0,0.1);
        }
        input:focus, select:focus { outline: 2px solid #0ea5a7; }

        .popular h2 {
          text-align: center;
          margin: 40px 0 20px;
          color: #0f172a;
          font-size: 1.8rem;
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 20px;
        }
        .card {
          background: #fff;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 8px 24px rgba(0,0,0,0.06);
          transition: transform .25s ease, box-shadow .25s ease;
        }
        .card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 30px rgba(0,0,0,0.08);
        }
        .image-wrap {
          height: 160px;
          overflow: hidden;
        }
        .image-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .3s ease;
        }
        .card:hover img { transform: scale(1.05); }
        .content {
          padding: 16px;
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .sub { color: #64748b; font-size: 0.9rem; margin: 4px 0; }
        .muted { color: #64748b; }
        .muted.small { font-size: 0.85rem; }

        .cta { display: flex; justify-content: space-between; align-items: center; margin-top: auto; }
        .btn {
          text-decoration: none;
          padding: 8px 14px;
          border-radius: 10px;
          font-weight: 600;
          display: inline-block;
          transition: all .2s;
        }
        .btn.primary {
          background: #0ea5a7;
          color: #fff;
          box-shadow: 0 3px 8px rgba(14,165,167,0.3);
        }
        .btn.primary:hover { background: #08979c; transform: translateY(-2px); }
        .btn.ghost {
          background: transparent;
          border: 1px solid #0ea5a7;
          color: #0ea5a7;
        }
        .btn.ghost:hover { background: #0ea5a7; color: white; }
        .btn.large { padding: 12px 18px; font-size: 1.05rem; }
        .price { font-weight: 700; color: #0f172a; }

        .load-more { text-align: center; margin-top: 24px; }

        .about { text-align: center; margin-top: 60px; }
        .about h2 { color: #0f172a; font-size: 1.8rem; }
        .features {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 20px; margin-top: 24px;
        }
        .f {
          background: white; padding: 20px; border-radius: 14px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.04);
          transition: transform .25s ease;
        }
        .f:hover { transform: translateY(-4px); }

        .cta.wrap {
          text-align: center;
          padding: 50px 0;
          margin-top: 50px;
          background: linear-gradient(135deg, #f0fdfa, #ecfeff);
          border-radius: 40px;
        }
        .cta.wrap h3 { font-size: 1.8rem; color: #0f172a; }
        .cta.wrap .muted { color: #475569; }

        @media (max-width: 700px) {
          .cta { flex-direction: column; align-items: center; gap: 8px; }
          .hero h1 { font-size: 2rem; }
        }
      `}</style>
    </div>
  );
}
