import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [dropdownPos, setDropdownPos] = useState({ top: 0, right: 0 });
  const location = useLocation();
  const menuRef = useRef(null);
  const moreButtonRef = useRef(null);
  const moreAreaRef = useRef(null); 

  // Detect mobile view
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 800);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMenuOpen(false);
    setMoreOpen(false);
  }, [location]);

  // Handle click outside for mobile (or button click)
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
      
      // For mobile, the click outside should still close the more dropdown
      if (isMobile && moreButtonRef.current && !moreButtonRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobile]);
  
  // Handle desktop mouse enter/leave on the combined 'more area'
  const handleMouseEnter = () => !isMobile && setMoreOpen(true);
  const handleMouseLeave = () => !isMobile && setMoreOpen(false);

  // Calculate dropdown position dynamically (desktop)
  useEffect(() => {
    if (moreOpen && moreButtonRef.current && !isMobile) {
      const rect = moreButtonRef.current.getBoundingClientRect();
      setDropdownPos({
        top: rect.bottom + 8,
        right: window.innerWidth - rect.right,
      });
    }
  }, [moreOpen, isMobile]);

  const toggleMore = () => setMoreOpen((prev) => !prev);
  const closeAll = () => {
    setMenuOpen(false);
    setMoreOpen(false);
  };

  return (
    <header className="tm-header">
      <nav className="tm-nav" ref={menuRef}>
        {/* LOGO */}
        <Link to="/" className="tm-logo" onClick={closeAll}>
          <span className="logo-yellow">HG’s</span>
          <span className="logo-blue">TalentMinds</span>
        </Link>

        {/* SEARCH BAR */}
        <div className="tm-center">
          <div className="tm-search">
            <input type="text" placeholder="Search for courses, mentors, skills..." />
            <button className="tm-search-btn" aria-label="Search">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5" 
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
          </div>
        </div>

        {/* NAV LINKS */}
        <div className={`tm-links ${menuOpen ? "open" : ""}`}>
          {/* EXPLORE LINK - Updated to remove background */}
          <Link to="/explore" className="tm-explore-link" onClick={closeAll}>
            <div className="tm-explore-icon">
              {[...Array(9)].map((_, i) => (
                <span key={i} className="tm-dot-waffle" />
              ))}
            </div>
            <span className="tm-explore-text">Explore</span>
          </Link>

          <Link to="/resources" onClick={closeAll}>Resources</Link>
          <Link to="/business" onClick={closeAll}>For Business</Link>

          {/* MORE - Combined Area for Mouse Events */}
          <div
            className="tm-more-area"
            ref={moreAreaRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {/* The 'More' Button/Link */}
            <div className="tm-more-wrapper" ref={moreButtonRef}>
              <button className="tm-more-btn" onClick={isMobile ? toggleMore : undefined}>
                More <span className="tm-more-arrow">{moreOpen ? "▲" : "▼"}</span>
              </button>

              {/* MOBILE INLINE DROPDOWN */}
              {isMobile && moreOpen && (
                <div className="tm-more-dropdown open">
                  <Link to="/reviews" onClick={closeAll}>Learner Stories</Link>
                  <Link to="/hire" onClick={closeAll}>Hire Talent</Link>
                  <Link to="/become-mentor" onClick={closeAll}>Become a Mentor</Link>
                  <Link to="/partnerships" onClick={closeAll}>Partnerships</Link>
                  <Link to="/scholarships" onClick={closeAll}>Scholarships</Link>
                  <Link to="/faq" onClick={closeAll}>FAQ</Link>
                  <Link to="/support" onClick={closeAll}>Support</Link>
                </div>
              )}
            </div>

            {/* DESKTOP FIXED DROPDOWN (MOVED INSIDE) */}
            {!isMobile && moreOpen && (
              <div
                className="tm-more-dropdown open fixed-desktop" 
                style={{
                  top: `${dropdownPos.top}px`,
                  right: `${dropdownPos.right}px`,
                }}
              >
                <Link to="/reviews" onClick={closeAll}>Learner Stories</Link>
                <Link to="/hire" onClick={closeAll}>Hire Talent</Link>
                <Link to="/become-mentor" onClick={closeAll}>Become a Mentor</Link>
                <Link to="/partnerships" onClick={closeAll}>Partnerships</Link>
                <Link to="/scholarships" onClick={closeAll}>Scholarships</Link>
                <Link to="/faq" onClick={closeAll}>FAQ</Link>
                <Link to="/support" onClick={closeAll}>Support</Link>
              </div>
            )}
          </div>

          <Link to="/login" className="tm-login-btn" onClick={closeAll}>
            Login
          </Link>
        </div>

        {/* HAMBURGER */}
        <button className="tm-hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span />
          <span />
          <span />
        </button>
      </nav>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --primary-blue: #007bff;
          --primary-yellow: #ffc107;
          --text-dark: #212529;
          --text-medium: #495057;
          --bg-light: #f8f9fa;
          --border-color: #dee2e6;
        }

        .tm-header {
          background: #fff;
          border-bottom: 1px solid var(--border-color);
          position: sticky;
          top: 0;
          z-index: 9999;
          box-shadow: 0 1px 10px rgba(0,0,0,0.05);
        }

        .tm-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1300px;
          margin: 0 auto;
          height: 70px;
          padding: 0 24px;
          font-family: 'Inter', sans-serif;
        }

        /* Logo */
        .tm-logo {
          font-size: 1.6rem;
          font-weight: 700;
          text-decoration: none;
          display: flex;
          align-items: center;
          white-space: nowrap;
        }
        .logo-yellow { color: var(--primary-yellow); margin-right: 5px; }
        .logo-blue { color: var(--primary-blue); }

        /* Search */
        .tm-center { flex: 1; display: flex; justify-content: center; }
        .tm-search {
          display: flex;
          align-items: center;
          background: var(--bg-light);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          overflow: hidden;
          width: 400px;
          max-width: 100%;
        }
        .tm-search input {
          flex: 1;
          border: none;
          background: transparent;
          padding: 10px 15px;
          font-size: 0.95rem;
          outline: none;
          color: var(--text-dark);
        }
        .tm-search-btn {
          background: var(--primary-blue);
          color: white;
          border: none;
          padding: 10px 15px;
          cursor: pointer;
          transition: background 0.2s ease, transform 0.1s ease;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .tm-search-btn:hover { 
          background: #0069d9;
          transform: scale(1.05);
        }
        .tm-search-btn svg { stroke: white; }

        /* Links */
        .tm-links {
          display: flex;
          align-items: center;
          gap: 24px;
        }
        .tm-links a {
          text-decoration: none;
          color: var(--text-medium);
          font-weight: 500;
          padding: 5px 0;
          position: relative;
        }
        .tm-links a:hover { color: var(--primary-blue); }
        .tm-links a::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 0;
          height: 2px;
          background-color: var(--primary-blue);
          transition: all 0.2s ease;
          transform: translateX(-50%);
        }
        .tm-links a:hover::after {
          width: 100%;
        }

        /* Explore - REMOVED BACKGROUND COLOR */
        .tm-explore-link {
          display: flex;
          align-items: center;
          gap: 6px;
          background: transparent; /* Changed to transparent */
          color: var(--primary-blue); /* Changed text color to primary blue */
          font-weight: 600;
          border-radius: 6px;
          padding: 8px 12px;
          transition: all 0.2s ease;
          border: 1px solid transparent; /* Added transparent border for consistent spacing */
        }
        .tm-explore-link:hover {
          background: var(--bg-light); /* Subtle background on hover */
          border-color: var(--border-color);
          transform: none; /* Removed translateY for simpler hover */
          box-shadow: none;
        }
        .tm-explore-link:hover::after {
            width: 0;
        }
        .tm-explore-icon {
          display: grid;
          grid-template-columns: repeat(3, 4px);
          grid-gap: 3px;
        }
        .tm-dot-waffle {
          width: 4px;
          height: 4px;
          background: var(--primary-blue); /* Changed dot color to primary blue */
          border-radius: 1px;
        }
        .tm-explore-text { 
          color: var(--primary-blue) !important; /* Ensure blue text */
          text-decoration: none;
        }

        /* More Dropdown (Unchanged from previous fix) */
        .tm-more-area { position: relative; }
        .tm-more-wrapper { position: relative; } 
        
        .tm-more-btn {
          background: none;
          border: none;
          font-size: 1rem;
          font-weight: 500;
          color: var(--text-medium);
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 4px;
          transition: color 0.2s ease;
        }
        .tm-more-btn:hover { color: var(--primary-blue); }

        .tm-more-dropdown {
          display: none;
          flex-direction: column;
          background: #fff;
          border: 1px solid var(--border-color);
          border-radius: 8px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
          min-width: 220px;
          z-index: 10000;
        }
        .tm-more-dropdown.open { display: flex; }

        .tm-more-dropdown.fixed-desktop { 
          position: fixed;
        }

        .tm-more-dropdown a {
          padding: 10px 18px;
          color: var(--text-dark);
          text-decoration: none;
          font-weight: 400;
        }
        .tm-more-dropdown a:hover {
          background: var(--bg-light);
          color: var(--primary-blue);
        }

        /* Login */
        .tm-login-btn {
          background: var(--primary-yellow);
          color: var(--text-dark);
          padding: 9px 20px;
          border-radius: 8px;
          font-weight: 600;
          transition: all 0.2s ease;
          white-space: nowrap; /* Prevent wrap on desktop */
        }
        .tm-login-btn:hover {
          background: #ffdb58;
          transform: translateY(-1px);
        }

        /* Hamburger */
        .tm-hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          width: 30px;
          height: 30px;
          justify-content: center;
          padding: 0;
        }
        .tm-hamburger span {
          width: 100%;
          height: 2px;
          background: var(--primary-blue);
          transition: all 0.2s ease;
        }

        /* Responsive */
        @media (max-width: 1024px) { 
            .tm-search { width: 300px; } 
            .tm-links { gap: 16px; }
        }
        @media (max-width: 850px) { 
            .tm-search { width: 200px; } 
            .tm-links { gap: 12px; font-size: 0.95rem; }
        }
        @media (max-width: 800px) {
          .tm-center { display: none; }
          .tm-links {
            display: none;
            flex-direction: column;
            align-items: stretch;
            background: #fff;
            position: fixed;
            top: 70px;
            left: 0;
            right: 0;
            padding: 20px;
            gap: 16px;
            box-shadow: 0 6px 18px rgba(0,0,0,0.08);
            z-index: 9999;
            min-height: calc(100vh - 70px); 
            overflow-y: auto; /* CRITICAL FIX: Allows scrolling to find login when 'More' is open */
          }
          .tm-links.open { display: flex; }
          .tm-links a {
              padding: 10px 0;
              border-bottom: 1px solid var(--border-color);
              width: 100%;
          }
          .tm-explore-link {
              justify-content: center;
              padding: 12px;
          }
          .tm-links a:last-child {
              border-bottom: none;
          }
          .tm-links a::after { display: none; }
          
          .tm-hamburger { display: flex; }
          .tm-more-wrapper { width: 100%; }
          .tm-more-btn { width: 100%; justify-content: space-between; padding: 10px 0; }
          .tm-more-dropdown { 
              position: static; 
              box-shadow: none; 
              border: none; 
              margin-top: 10px;
              width: 100%;
          }
          .tm-more-dropdown a { 
              padding: 8px 15px; 
              border-bottom: none; 
          }
          /* Ensure Login button looks like a full-width link in the mobile menu */
          .tm-login-btn {
              padding: 12px 20px;
              text-align: center;
              margin-top: 10px;
              border-radius: 6px;
          }
          .tm-more-dropdown.fixed-desktop { display: none !important; } 
        }
        @media (max-width: 500px) { 
            .tm-logo { font-size: 1.3rem; } 
        }
      `}</style>
    </header>
  );
}