import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from 'react-router-dom';

const heroSlides = [
  {
    heading: "Join our Global Learning Community",
    stats: [
      "24/7 Expert Support",
      "Industry-recognized Certifications",
      "Hands-on Projects"
    ],
    image: "/images/hero/community.jpg",
    primaryButton: "Join Now",
    secondaryButton: "Learn More",
    primaryLink: "/join-learning-community",
    secondaryLink: "/learn-more-about-us"
  },
  {
    heading: "Explore Professional Courses",
    stats: [
      "100+ Course Library",
      "Self-paced Learning",
      "Career Support"
    ],
    image: "/images/hero/courses.jpg",
    primaryButton: "Browse Courses",
    secondaryButton: "Learn More",
    primaryLink: "/browse-all-courses",
    secondaryLink: "/learn-more-about-us"
  },
  {
    heading: "Enterprise Solutions",
    stats: [
      "Custom Learning Paths",
      "Team Analytics",
      "Dedicated Support"
    ],
    image: "/images/hero/business.jpg",
    primaryButton: "Get Started",
    secondaryButton: "Learn More",
    primaryLink: "/business-solutions",
    secondaryLink: "/learn-more-about-us"
  }
];

export default function HeroBannerSlider() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, []);

  function startTimer() {
    stopTimer();
    timerRef.current = setInterval(() => {
      setCurrent(c => (c + 1) % heroSlides.length);
    }, 5000);
  }

  function stopTimer() {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }

  const slide = heroSlides[current];

  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <h1>{slide.heading}</h1>
          
          <ul className="hero-stats">
            {slide.stats.map((stat, i) => (
              <li key={i}>
                <span className="check">✔</span> {stat}
              </li>
            ))}
          </ul>

          <div className="hero-buttons">
            <button 
              className="primary-btn"
              onClick={() => navigate(slide.primaryLink)}
            >
              {slide.primaryButton}
            </button>
            <button 
              className="secondary-btn"
              onClick={() => navigate(slide.secondaryLink)}
            >
              {slide.secondaryButton}
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <img src={slide.image} alt="" />
          <div className="dots">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                className={`dot ${i === current ? "active" : ""}`}
                onClick={() => setCurrent(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          width: 100%;
          overflow: hidden;
          padding: 48px 16px;
          background: #fff;
        }
        
        .hero-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          gap: 32px;
          align-items: center;
        }

        .hero-content {
          flex: 1 1 520px;
          min-width: 0;
        }

        .hero-content h1 {
          font-size: 2.6rem;
          line-height: 1.05;
          margin: 0 0 18px;
          color: #0f172a;
          font-weight: 800;
        }

        .hero-stats {
          list-style: none;
          padding: 0;
          margin: 0 0 20px;
          color: #334155;
          font-size: 1rem;
          display: grid;
          gap: 10px;
        }

        .hero-stats li {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .check {
          color: #10b981;
          font-weight: 800;
        }

        .hero-buttons {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .primary-btn, .secondary-btn {
          padding: 12px 24px;
          border-radius: 8px;
          font-weight: 700;
          cursor: pointer;
          border: 0;
        }

        .primary-btn {
          background: #2563eb;
          color: #fff;
        }

        .secondary-btn {
          background: transparent;
          color: #2563eb;
          border: 2px solid #2563eb;
        }

        .hero-visual {
          flex: 0 0 520px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          min-height: 320px;
        }

        .hero-visual img {
          width: 100%;
          height: 100%;
          max-height: 420px;
          object-fit: cover;
          border-radius: 10px;
          display: block;
        }

        .dots {
          position: absolute;
          bottom: -24px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 8px;
        }

        .dot {
          width: 10px;
          height: 10px;
          border-radius: 10px;
          border: 1px solid #cbd5e1;
          background: transparent;
          cursor: pointer;
        }

        .dot.active {
          background: #2563eb;
          border-color: #2563eb;
        }

        @media (max-width: 1000px) {
          .hero-container {
            gap: 20px;
          }
          .hero-visual {
            min-height: 280px;
            flex: 0 0 48%;
          }
          .hero-content {
            flex: 1 1 52%;
          }
          .hero-content h1 {
            font-size: 2rem;
          }
        }

        @media (max-width: 700px) {
          .hero-container {
            flex-direction: column-reverse;
            padding: 28px 12px;
          }
          .hero-content {
            text-align: center;
          }
          .hero-content h1 {
            font-size: 1.45rem;
          }
          .hero-stats {
            font-size: 0.95rem;
          }
          .hero-buttons {
            justify-content: center;
          }
          .hero-visual {
            width: 100%;
            min-height: 180px;
          }
          .hero-visual img {
            max-height: 260px;
          }
        }

        @media (max-width: 420px) {
          .hero-section {
            padding: 24px 12px;
          }
          .primary-btn, .secondary-btn {
            padding: 10px 16px;
            font-size: 0.95rem;
          }
        }
      `}</style>
    </section>
  );
}