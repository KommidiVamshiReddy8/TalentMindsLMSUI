import React, { useEffect, useState } from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import LearnerSidebar from "../components/Sidebar/LearnerSidebar.jsx";
import QuickNav from "../components/QuickNav/QuickNav.jsx";
import { Menu, X } from "lucide-react";

export default function LearnerLayout() {
  const navigate = useNavigate();
  const [learner, setLearner] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("learner")) || null;
    } catch {
      return null;
    }
  });

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [quickNavOpen, setQuickNavOpen] = useState(false);

  useEffect(() => {
    if (!learner) navigate("/login");
  }, [learner, navigate]);

  function handleLogout() {
    localStorage.removeItem("learner");
    navigate("/login");
  }

  return (
    <div className="tm-wrap">
      {/* Sidebar */}
      <aside className={`tm-sidebar-area ${sidebarOpen ? "open" : ""}`}>
        <div className="tm-brand">
          <Link to="/dashboard">TalentMinds</Link>
          <button
            className="tm-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        <LearnerSidebar />

        <div className="tm-side-cta">
          <button className="tm-logout" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && <div className="tm-overlay" onClick={() => setSidebarOpen(false)} />}

      {/* Main area */}
      <div className="tm-main-area">
        <header className="tm-topbar">
          <div className="tm-left">
            <button
              className="tm-hamburger"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu size={22} />
            </button>
            <span>Welcome{learner?.firstName ? `, ${learner.firstName}` : ""}</span>
          </div>

          <div className="tm-right">
            <div
              className="tm-avatar"
              onClick={() => setQuickNavOpen(!quickNavOpen)}
              role="button"
              aria-label="Open quick menu"
            >
              {(learner?.firstName?.[0] || "U").toUpperCase()}
            </div>
            <div className="tm-name">{learner?.firstName || "Learner"}</div>
          </div>
        </header>

        <main className="tm-content">
          <Outlet />
        </main>
      </div>

      {/* Quick Navigation Popup */}
      <QuickNav
        open={quickNavOpen}
        onClose={() => setQuickNavOpen(false)}
        onLogout={handleLogout}
        anchor="right"
      />

      <style>{`
        :root {
          --accent: #2563eb;
          --muted: #6b7280;
        }
        .tm-wrap {
          display: flex;
          min-height: 100vh;
          font-family: Inter, system-ui, Arial;
          background: #f7fbff;
          position: relative;
          overflow-x: hidden;
        }
        .tm-sidebar-area {
          width: 260px;
          background: linear-gradient(180deg, #0f172a, #071029);
          color: #fff;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          transition: transform 0.3s ease;
        }
        .tm-brand {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .tm-brand a {
          color: #fff;
          font-weight: 800;
          font-size: 1.05rem;
          text-decoration: none;
        }
        .tm-close {
          background: transparent;
          border: none;
          color: #fff;
          cursor: pointer;
          display: none;
        }
        .tm-side-cta {
          margin-top: auto;
        }
        .tm-logout {
          width: 100%;
          padding: 10px;
          border-radius: 8px;
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.06);
          color: #fff;
          cursor: pointer;
          font-weight: 700;
        }

        .tm-main-area {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .tm-topbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px 20px;
          background: #fff;
          border-bottom: 1px solid #eef2ff;
        }
        .tm-left {
          display: flex;
          align-items: center;
          gap: 12px;
          color: var(--muted);
          font-weight: 700;
        }
        .tm-hamburger {
          background: transparent;
          border: none;
          cursor: pointer;
          display: none;
        }
        .tm-right {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
        }
        .tm-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: var(--accent);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
        }
        .tm-name {
          font-weight: 700;
          color: #0f172a;
        }

        .tm-content {
          padding: 24px;
        }

        /* Mobile styles */
        @media (max-width: 900px) {
          .tm-sidebar-area {
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            transform: translateX(-100%);
            z-index: 1200;
            box-shadow: 6px 0 20px rgba(0, 0, 0, 0.25);
          }
          .tm-sidebar-area.open {
            transform: translateX(0);
          }
          .tm-hamburger {
            display: inline-flex;
          }
          .tm-close {
            display: inline-flex;
          }
          .tm-overlay {
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.4);
            z-index: 1100;
          }
        }
      `}</style>
    </div>
  );
}
