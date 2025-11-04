import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef(null);
  const moreRef = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
    setMoreOpen(false);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
      if (moreRef.current && !moreRef.current.contains(e.target)) setMoreOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const closeAll = () => {
    setMenuOpen(false);
    setMoreOpen(false);
  };

  return (
    <header className="tm-header">
      <nav className="tm-nav" ref={menuRef}>
        {/* Logo */}
        <Link to="/" className="tm-logo" onClick={closeAll}>
          <span className="logo-yellow">HG’s</span>
          <span className="logo-blue">TalentMinds</span>
        </Link>

        {/* Center Search */}
        <div className="tm-center">
          <div className="tm-search">
            <button className="tm-search-icon" aria-label="Search">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="8" cy="8" r="6" />
                <line x1="13" y1="13" x2="17" y2="17" />
              </svg>
            </button>
            <input
              type="text"
              placeholder="Search for courses, mentors, skills..."
            />
          </div>
        </div>

        {/* Right Links */}
        <div className={`tm-links ${menuOpen ? "open" : ""}`}>
          <Link to="/explore" className="tm-explore-link" onClick={closeAll}>
            <span className="tm-explore-icon">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                {[0, 7, 14].map((x) =>
                  [0, 7, 14].map((y, i) => (
                    <rect
                      key={`${x}-${y}-${i}`}
                      x={x}
                      y={y}
                      width="3"
                      height="3"
                      rx="0.6"
                      fill="#2563eb"
                    />
                  ))
                )}
              </svg>
            </span>
            <span className="tm-explore-text">Explore</span>
          </Link>

          <Link to="/resources" onClick={closeAll}>Resources</Link>
          <Link to="/business" onClick={closeAll}>For Business</Link>

          <div
            className="tm-more-wrapper"
            ref={moreRef}
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button className="tm-more-btn">
              More <span className="tm-more-arrow">{moreOpen ? "▲" : "▼"}</span>
            </button>

            <div className={`tm-more-dropdown ${moreOpen ? "open" : ""}`}>
              <Link to="/reviews" onClick={closeAll}>Learner Stories</Link>
              <Link to="/hire" onClick={closeAll}>Hire Talent</Link>
              <Link to="/become-mentor" onClick={closeAll}>Become a Mentor</Link>
              <Link to="/partnerships" onClick={closeAll}>Partnerships</Link>
              <Link to="/scholarships" onClick={closeAll}>Scholarships</Link>
              <Link to="/faq" onClick={closeAll}>FAQ</Link>
              <Link to="/support" onClick={closeAll}>Support</Link>
            </div>
          </div>

          <Link to="/login" className="tm-login-btn" onClick={closeAll}>
            Login
          </Link>
        </div>

        {/* Hamburger */}
        <button
          className="tm-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }

        .tm-header {
          background: #fff;
          border-bottom: 1px solid #e5e7eb;
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .tm-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1250px;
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
          flex-shrink: 0;
        }
        .logo-yellow { color: #fbbf24; margin-right: 5px; }
        .logo-blue { color: #2563eb; }

        /* Center Search */
        .tm-center { flex: 1; display: flex; justify-content: center; }
        .tm-search {
          display: flex;
          align-items: center;
          background: #f9fafb;
          border: 1px solid #d1d5db;
          border-radius: 10px;
          padding: 8px 12px;
          transition: all 0.2s ease;
          width: 380px;
        }
        .tm-search:hover { border-color: #94a3b8; }
        .tm-search:focus-within {
          border-color: #2563eb;
          box-shadow: 0 0 0 3px rgba(37,99,235,0.1);
          background: #fff;
        }
        .tm-search input {
          border: none;
          outline: none;
          background: transparent;
          width: 100%;
          font-size: 0.95rem;
          color: #0f172a;
        }
        .tm-search-icon {
          background: none;
          border: none;
          cursor: pointer;
          color: #64748b;
          margin-right: 8px;
          transition: color 0.2s ease;
        }
        .tm-search-icon:hover { color: #2563eb; }

        /* Links */
        .tm-links {
          display: flex;
          align-items: center;
          gap: 28px;
        }
        .tm-links a {
          text-decoration: none;
          color: #1e293b;
          font-weight: 500;
          transition: color 0.2s ease;
        }
        .tm-links a:hover { color: #2563eb; }

        /* Explore */
        .tm-explore-link {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #2563eb;
          text-decoration: none;
          font-weight: 500;
        }

        /* More Dropdown */
        .tm-more-wrapper { position: relative; }
        .tm-more-btn {
          background: none;
          border: none;
          font-weight: 500;
          font-size: 1rem;
          cursor: pointer;
          color: #1e293b;
        }
        .tm-more-dropdown {
          position: absolute;
          top: 120%;
          right: 0;
          background: #fff;
          border-radius: 10px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.08);
          opacity: 0;
          pointer-events: none;
          transform: translateY(-10px);
          transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);
          overflow: hidden;
          max-height: 0;
        }
        .tm-more-dropdown.open {
          opacity: 1;
          pointer-events: all;
          transform: translateY(0);
          max-height: 400px;
        }
        .tm-more-dropdown a {
          display: block;
          padding: 10px 18px;
          font-size: 0.95rem;
          color: #1e293b;
          text-decoration: none;
          transition: background 0.2s ease;
        }
        .tm-more-dropdown a:hover {
          background: #f8fafc;
          color: #2563eb;
        }

        /* Login */
        .tm-login-btn {
          background: #fbbf24;
          color: #1e293b;
          border: none;
          border-radius: 8px;
          padding: 9px 20px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s ease;
        }
        .tm-login-btn:hover {
          background: #facc15;
          transform: translateY(-1px);
          box-shadow: 0 4px 10px rgba(251,191,36,0.3);
        }

        /* Hamburger */
        .tm-hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
        }
        .tm-hamburger span {
          width: 24px;
          height: 2px;
          background: #2563eb;
        }

        /* Responsive */
        @media (max-width: 950px) {
          .tm-search { width: 250px; }
        }

        @media (max-width: 800px) {
          .tm-links {
            display: none;
            flex-direction: column;
            background: #fff;
            position: fixed;
            top: 70px;
            left: 0;
            right: 0;
            padding: 20px;
            gap: 18px;
            box-shadow: 0 6px 18px rgba(0,0,0,0.06);
          }
          .tm-links.open { display: flex; }
          .tm-hamburger { display: flex; }
          .tm-center { display: none; }
        }

        @media (max-width: 500px) {
          .tm-logo { font-size: 1.2rem; }
        }
      `}</style>
    </header>
  );
}
