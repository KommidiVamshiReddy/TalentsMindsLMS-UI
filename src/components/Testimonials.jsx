import React, { useState, useEffect, useRef } from "react";

const testimonials = [
  {
    name: "Vamshi Krishna",
    role: "Software Engineer at Infosys",
    text: "TalentMinds completely changed how I approach learning. The mentors were patient and helped me master full-stack development.",
    image: "https://randomuser.me/api/portraits/men/61.jpg",
  },
  {
    name: "Tugendar Reddy",
    role: "Frontend Developer at TCS",
    text: "The hands-on projects and detailed feedback boosted my confidence. I loved how practical the sessions were!",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
  },
  {
    name: "Sai Shashank",
    role: "Data Analyst at Wipro",
    text: "TalentMinds gave me real-world skills. The projects and mock interviews helped me crack my dream job.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Manikanta Reddy",
    role: "Cloud Engineer at IBM",
    text: "Great platform for anyone wanting to upskill! The mentors are industry experts, and the learning path is well structured.",
    image: "https://randomuser.me/api/portraits/men/77.jpg",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef();

  useEffect(() => {
    if (!paused) {
      timerRef.current = setInterval(() => {
        setIndex((prev) => (prev + 1) % testimonials.length);
      }, 5000);
    }
    return () => clearInterval(timerRef.current);
  }, [paused]);

  const goTo = (dir) => {
    setIndex((prev) => (prev + dir + testimonials.length) % testimonials.length);
  };

  return (
    <section
      className="tm-testimonials-section"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <h2 className="tm-testimonials-title">What Our Learners Say</h2>

      <div className="tm-testimonials-carousel">
        <button className="tm-arrow tm-arrow-left" onClick={() => goTo(-1)}>
          ‹
        </button>

        <div key={index} className="tm-testimonial-card fade-in">
          <img
            src={testimonials[index].image}
            alt={testimonials[index].name}
            className="tm-testimonial-img"
          />
          <p className="tm-testimonial-text">"{testimonials[index].text}"</p>
          <div className="tm-testimonial-meta">
            <span className="tm-testimonial-name">
              {testimonials[index].name}
            </span>
            <span className="tm-testimonial-role">
              {testimonials[index].role}
            </span>
          </div>
        </div>

        <button className="tm-arrow tm-arrow-right" onClick={() => goTo(1)}>
          ›
        </button>
      </div>

      <div className="tm-dots">
        {testimonials.map((_, i) => (
          <span
            key={i}
            className={`tm-dot${i === index ? " active" : ""}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');

        .tm-testimonials-section {
          background: linear-gradient(180deg, #f9fbff 0%, #ffffff 100%);
          padding: 90px 20px;
          text-align: center;
          font-family: 'Inter', sans-serif;
        }

        .tm-testimonials-title {
          font-size: 2.4rem;
          font-weight: 800;
          color: #0b4da3;
          margin-bottom: 60px;
          letter-spacing: 0.3px;
        }

        .tm-testimonials-carousel {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 24px;
          flex-wrap: wrap;
          max-width: 850px;
          margin: 0 auto;
          position: relative;
        }

        .tm-testimonial-card {
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 6px 25px rgba(11, 77, 163, 0.1);
          padding: 40px 28px;
          max-width: 400px;
          text-align: center;
          transition: all 0.4s ease;
          border: 1px solid #e6ecf8;
        }

        .tm-testimonial-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 10px 35px rgba(37, 99, 235, 0.15);
        }

        .fade-in {
          animation: fadeIn 0.8s ease-in-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .tm-testimonial-img {
          width: 90px;
          height: 90px;
          border-radius: 50%;
          object-fit: cover;
          margin-bottom: 20px;
          border: 3px solid #2563eb;
        }

        .tm-testimonial-text {
          font-size: 1.1rem;
          color: #374151;
          margin-bottom: 22px;
          line-height: 1.6;
          font-style: italic;
        }

        .tm-testimonial-name {
          font-weight: 700;
          color: #0b4da3;
          font-size: 1.05rem;
          display: block;
        }

        .tm-testimonial-role {
          color: #64748b;
          font-size: 0.95rem;
          margin-top: 2px;
          display: block;
        }

        .tm-arrow {
          background: #f0f4ff;
          border: none;
          border-radius: 50%;
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          color: #2563eb;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .tm-arrow:hover {
          background: #2563eb;
          color: #fff;
          transform: scale(1.1);
        }

        .tm-dots {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-top: 36px;
        }

        .tm-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #c0cdea;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .tm-dot.active {
          background: #2563eb;
          transform: scale(1.2);
        }

        @media (max-width: 768px) {
          .tm-testimonials-title {
            font-size: 1.9rem;
          }
          .tm-testimonial-card {
            padding: 32px 20px;
            max-width: 90%;
          }
        }

        @media (max-width: 480px) {
          .tm-arrow {
            width: 36px;
            height: 36px;
            font-size: 22px;
          }
        }
      `}</style>
    </section>
  );
}
