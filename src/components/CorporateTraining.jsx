import React, { useEffect } from "react";

export default function CorporateTraining() {
  useEffect(() => {
    const section = document.querySelector(".ct-section");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) section.classList.add("visible");
        });
      },
      { threshold: 0.2 }
    );
    obs.observe(section);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="ct-section">
      <div className="ct-overlay"></div>
      <div className="ct-container">
        <div className="ct-content">
          <h2 className="ct-title">
            Upskill Your Workforce with <span>TalentMinds</span>
          </h2>
          <p className="ct-subtitle">
            Transform your organization with tailored corporate training programs,
            expert-led sessions, and measurable business outcomes.
          </p>

          <div className="ct-features">
            <div className="ct-feature">
              <span>🎯</span> Custom Learning Paths
            </div>
            <div className="ct-feature">
              <span>👨‍🏫</span> Live Mentorship
            </div>
            <div className="ct-feature">
              <span>📊</span> Performance Analytics
            </div>
          </div>

          <button className="ct-btn">Request a Free Demo →</button>
        </div>

        <div className="ct-image">
          <img
            src="https://images.unsplash.com/photo-1598257006463-7c1db3b4f31b?auto=format&fit=crop&w=1000&q=80"
            alt="Corporate Training"
          />
        </div>
      </div>

      <style>{`
        .ct-section {
          position: relative;
          background: linear-gradient(135deg, #0b4da3 0%, #1e3a8a 60%, #2563eb 100%);
          color: #fff;
          padding: 100px 20px;
          overflow: hidden;
          opacity: 0;
          transform: translateY(60px);
          transition: all 1s ease;
        }

        .ct-section.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .ct-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 70%);
          z-index: 0;
        }

        .ct-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1200px;
          margin: 0 auto;
          flex-wrap: wrap;
          gap: 50px;
          position: relative;
          z-index: 1;
        }

        .ct-content {
          flex: 1;
          min-width: 320px;
        }

        .ct-title {
          font-size: 2.8rem;
          font-weight: 800;
          margin-bottom: 20px;
          line-height: 1.2;
        }

        .ct-title span {
          background: linear-gradient(90deg, #facc15 0%, #fbbf24 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .ct-subtitle {
          font-size: 1.2rem;
          color: #e0e7ff;
          margin-bottom: 40px;
          max-width: 600px;
          line-height: 1.6;
        }

        .ct-features {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
          margin-bottom: 40px;
        }

        .ct-feature {
          background: rgba(255,255,255,0.15);
          border: 1px solid rgba(255,255,255,0.25);
          border-radius: 8px;
          padding: 10px 18px;
          font-weight: 600;
          font-size: 1rem;
          color: #facc15;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: all 0.3s ease;
        }

        .ct-feature:hover {
          transform: scale(1.05);
          background: rgba(255,255,255,0.25);
        }

        .ct-btn {
          background: linear-gradient(90deg, #f59e42 0%, #fbbf24 100%);
          color: #0b4da3;
          padding: 16px 40px;
          border: none;
          border-radius: 10px;
          font-weight: 700;
          font-size: 1.1rem;
          cursor: pointer;
          box-shadow: 0 6px 15px rgba(0,0,0,0.2);
          transition: all 0.3s ease;
        }

        .ct-btn:hover {
          transform: translateY(-2px);
          background: linear-gradient(90deg, #ffb95a 0%, #ffe066 100%);
        }

        .ct-image {
          flex: 1;
          min-width: 300px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .ct-image img {
          width: 480px;
          max-width: 100%;
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          border: 3px solid rgba(255,255,255,0.15);
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }

        .ct-image img:hover {
          transform: scale(1.04);
          box-shadow: 0 16px 40px rgba(255,255,255,0.2);
        }

        @media (max-width: 900px) {
          .ct-container { flex-direction: column; text-align: center; }
          .ct-title { font-size: 2.2rem; }
          .ct-subtitle { font-size: 1.05rem; margin: 0 auto 30px; }
          .ct-features { justify-content: center; }
          .ct-image img { width: 90%; margin-top: 30px; }
        }

        @media (max-width: 600px) {
          .ct-title { font-size: 1.8rem; }
          .ct-btn { width: 100%; padding: 14px 0; }
        }
      `}</style>
    </section>
  );
}
