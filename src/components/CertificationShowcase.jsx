import React, { useEffect } from "react";

export default function CertificationShowcase() {
  useEffect(() => {
    const section = document.querySelector(".cs-section");
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && section.classList.add("visible")),
      { threshold: 0.2 }
    );
    obs.observe(section);
    return () => obs.disconnect();
  }, []);

  // ✅ Always works – a clean certificate mockup image from Unsplash
  const certificateImg =
    "https://images.unsplash.com/photo-1612831662375-295c1003d3de?auto=format&fit=crop&w=1200&q=80";

  return (
    <section className="cs-section">
      <div className="cs-container">
        <div className="cs-content">
          <h2 className="cs-title">TalentMinds Verified Certification</h2>
          <p className="cs-desc">
            Get certified the smart way! Every TalentMinds course includes a verified, 
            shareable certificate powered by blockchain — making your skills visible and credible 
            to employers across the globe.
          </p>

          <div className="cs-badges">
            <div className="cs-badge"><span>🔒</span> Blockchain Verified</div>
            <div className="cs-badge"><span>🌐</span> Globally Recognized</div>
            <div className="cs-badge"><span>💼</span> Employer Trusted</div>
          </div>
        </div>

        <div className="cs-image">
          <div className="cs-glow"></div>
          <img src={certificateImg} alt="TalentMinds Certificate" />
          <div className="cs-watermark">TalentMinds</div>
        </div>
      </div>

      <style>{`
        .cs-section {
          position: relative;
          background: radial-gradient(circle at top left, #0b4da3 0%, #1d4ed8 40%, #2563eb 100%);
          color: #fff;
          padding: 100px 20px;
          overflow: hidden;
          opacity: 0;
          transform: translateY(60px);
          transition: all 1s ease;
        }
        .cs-section.visible { opacity: 1; transform: translateY(0); }

        .cs-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1200px;
          margin: 0 auto;
          flex-wrap: wrap;
          gap: 50px;
          position: relative;
          z-index: 2;
        }

        .cs-content { flex: 1; min-width: 300px; }
        .cs-title {
          font-size: 2.6rem;
          font-weight: 800;
          margin-bottom: 20px;
          background: linear-gradient(90deg, #ffffff 0%, #fde68a 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .cs-desc {
          font-size: 1.15rem;
          margin-bottom: 35px;
          color: #e0e7ff;
          max-width: 550px;
          line-height: 1.6;
        }

        .cs-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
        }
        .cs-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.15);
          padding: 10px 16px;
          border-radius: 8px;
          font-weight: 600;
          font-size: 0.95rem;
          color: #facc15;
          transition: all 0.3s ease;
        }
        .cs-badge:hover {
          background: rgba(255,255,255,0.2);
          transform: scale(1.05);
        }

        .cs-image {
          flex: 1;
          min-width: 320px;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }

        /* 💡 Soft glow effect behind the certificate */
        .cs-glow {
          position: absolute;
          width: 420px;
          height: 420px;
          background: radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%);
          filter: blur(80px);
          z-index: 0;
          border-radius: 50%;
        }

        .cs-image img {
          position: relative;
          z-index: 1;
          width: 520px;
          max-width: 100%;
          border-radius: 16px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.3);
          border: 3px solid rgba(255,255,255,0.2);
          transition: transform 0.4s ease, box-shadow 0.4s ease;
          background: rgba(255,255,255,0.05);
        }

        .cs-image img:hover {
          transform: scale(1.04);
          box-shadow: 0 16px 50px rgba(255,255,255,0.25);
        }

        /* ✅ Subtle watermark overlay */
        .cs-watermark {
          position: absolute;
          bottom: 20px;
          right: 40px;
          font-size: 1.4rem;
          font-weight: 700;
          color: rgba(255,255,255,0.2);
          pointer-events: none;
          z-index: 2;
        }

        @media (max-width: 900px) {
          .cs-container { flex-direction: column; text-align: center; }
          .cs-title { font-size: 2.2rem; }
          .cs-desc { max-width: 100%; margin: 0 auto 30px; }
          .cs-badges { justify-content: center; }
          .cs-image img { width: 90%; margin-top: 30px; }
        }
        @media (max-width: 600px) {
          .cs-title { font-size: 1.9rem; }
          .cs-desc { font-size: 1rem; }
          .cs-watermark { font-size: 1.1rem; bottom: 10px; right: 20px; }
        }
      `}</style>
    </section>
  );
}
