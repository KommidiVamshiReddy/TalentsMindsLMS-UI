import React, { useState } from "react";
import HeroBannerSlider from "../components/HeroBannerSlider";
import CompanyMarquee from "../components/CompanyMarquee";
import CourseCard from "../components/CourseCard";
import Testimonials from "../components/Testimonials";
import LearnerTrust from "../components/LearnerTrust";
import SkillBoostBanner from "../components/SkillBoostBanner";

export default function Courses() {
  const [visibleCount, setVisibleCount] = useState(8);

  const courses = [
    {
      title: "Full Stack Web Development",
      subtitle: "Master MERN stack: MongoDB, Express, React, Node.js",
      image: "https://img-c.udemycdn.com/course/480x270/1565838_e54e_16.jpg",
      rating: 4.7,
      students: 3200,
      price: 4999,
      slug: "full-stack-web-development",
      bestseller: true,
    },
    {
      title: "Data Science & Machine Learning",
      subtitle: "Python, Pandas, Scikit-learn, Deep Learning & more",
      image: "https://img-c.udemycdn.com/course/480x270/567828_67d0.jpg",
      rating: 4.8,
      students: 4100,
      price: 5999,
      slug: "data-science-machine-learning",
      bestseller: true,
    },
    {
      title: "React for Beginners",
      subtitle: "Build modern web apps with React and Hooks",
      image: "https://img-c.udemycdn.com/course/480x270/2195280_49b2_3.jpg",
      rating: 4.6,
      students: 2100,
      price: 2999,
      slug: "react-for-beginners",
      bestseller: false,
    },
    {
      title: "Java Programming Masterclass",
      subtitle: "From basics to advanced Java concepts",
      image: "https://img-c.udemycdn.com/course/480x270/533682_c10c_4.jpg",
      rating: 4.5,
      students: 1800,
      price: 2499,
      slug: "java-programming-masterclass",
      bestseller: false,
    },
    {
      title: "AWS Certified Solutions Architect",
      subtitle: "Crack AWS certification with hands-on labs",
      image: "https://img-c.udemycdn.com/course/480x270/2196488_8fc7_10.jpg",
      rating: 4.7,
      students: 2700,
      price: 3999,
      slug: "aws-certified-solutions-architect",
      bestseller: true,
    },
    {
      title: "UI/UX Design Bootcamp",
      subtitle: "Design stunning interfaces with Figma & Adobe XD",
      image: "https://img-c.udemycdn.com/course/480x270/1430746_2f43_10.jpg",
      rating: 4.6,
      students: 1900,
      price: 3499,
      slug: "ui-ux-design-bootcamp",
      bestseller: false,
    },
    {
      title: "Python for Everybody",
      subtitle: "Learn Python from scratch for data & web",
      image: "https://img-c.udemycdn.com/course/480x270/851712_fc61_6.jpg",
      rating: 4.8,
      students: 5000,
      price: 0,
      slug: "python-for-everybody",
      bestseller: true,
    },
    {
      title: "Digital Marketing Mastery",
      subtitle: "SEO, SEM, Social Media & Analytics in one course",
      image: "https://img-c.udemycdn.com/course/480x270/914296_3670_8.jpg",
      rating: 4.5,
      students: 1600,
      price: 2999,
      slug: "digital-marketing-mastery",
      bestseller: false,
    },
    {
      title: "DevOps Engineer Certification",
      subtitle: "Learn CI/CD, Docker, Kubernetes, Jenkins, and AWS",
      image: "https://img-c.udemycdn.com/course/480x270/2733262_3b5c_4.jpg",
      rating: 4.7,
      students: 3400,
      price: 5499,
      slug: "devops-engineer-certification",
      bestseller: true,
    },
    {
      title: "AI & Deep Learning with TensorFlow",
      subtitle: "Master neural networks, CNNs, RNNs, and TensorFlow 2.0",
      image: "https://img-c.udemycdn.com/course/480x270/1068638_b0f3_4.jpg",
      rating: 4.8,
      students: 2900,
      price: 5999,
      slug: "ai-deep-learning-tensorflow",
      bestseller: true,
    },
    {
      title: "Cyber Security Expert Program",
      subtitle: "Defend against attacks and secure enterprise systems",
      image: "https://img-c.udemycdn.com/course/480x270/1561458_7f3b_6.jpg",
      rating: 4.6,
      students: 2500,
      price: 6499,
      slug: "cyber-security-expert-program",
      bestseller: true,
    },
    {
      title: "Cloud Computing with Microsoft Azure",
      subtitle: "Build and deploy applications using Azure cloud services",
      image: "https://img-c.udemycdn.com/course/480x270/2634490_e343_3.jpg",
      rating: 4.6,
      students: 2000,
      price: 4999,
      slug: "cloud-computing-microsoft-azure",
      bestseller: false,
    },
    {
      title: "Ethical Hacking for Beginners",
      subtitle: "Master penetration testing, Kali Linux, and network security",
      image: "https://img-c.udemycdn.com/course/480x270/857010_8239_3.jpg",
      rating: 4.7,
      students: 4600,
      price: 3999,
      slug: "ethical-hacking-for-beginners",
      bestseller: true,
    },
    {
      title: "Project Management Professional (PMP®)",
      subtitle: "Prepare for PMP certification with full practice exams",
      image: "https://img-c.udemycdn.com/course/480x270/902194_5b29_3.jpg",
      rating: 4.8,
      students: 3800,
      price: 6999,
      slug: "project-management-pmp",
      bestseller: true,
    },
    {
      title: "ChatGPT & Generative AI for Developers",
      subtitle: "Build AI-powered applications using OpenAI APIs",
      image: "https://img-c.udemycdn.com/course/480x270/5285404_58a0_3.jpg",
      rating: 4.9,
      students: 1700,
      price: 2999,
      slug: "chatgpt-generative-ai-for-developers",
      bestseller: true,
    },
    {
      title: "Blockchain Developer Bootcamp",
      subtitle: "Learn Solidity, Ethereum, and smart contract deployment",
      image: "https://img-c.udemycdn.com/course/480x270/2822322_41a9_6.jpg",
      rating: 4.7,
      students: 2100,
      price: 5499,
      slug: "blockchain-developer-bootcamp",
      bestseller: true,
    },
  ];

  return (
    <div className="tm-home">
      <HeroBannerSlider />

      {/* Company Marquee */}
      <div className="tm-marquee">
        <CompanyMarquee />
      </div>

      {/* Course Section */}
      <section className="tm-courses">
        <h2 className="tm-courses-title">Popular Courses</h2>
        <div className="tm-courses-grid">
          {courses.slice(0, visibleCount).map((course, idx) => (
            <div className="tm-course-card" key={idx}>
              <CourseCard course={course} />
            </div>
          ))}
        </div>

        <div className="tm-btn-wrap">
          {visibleCount < courses.length ? (
            <button
              className="tm-btn tm-btn-primary"
              onClick={() => setVisibleCount(courses.length)}
            >
              Explore More Courses →
            </button>
          ) : (
            <button
              className="tm-btn tm-btn-outline"
              onClick={() => setVisibleCount(8)}
            >
              Show Less
            </button>
          )}
        </div>
      </section>

      <Testimonials />
      <LearnerTrust />
      <SkillBoostBanner />

      {/* Internal CSS */}
      <style>{`
        .tm-home {
          background: #f8fafc;
          font-family: "Open Sans", "Inter", sans-serif;
          color: #0f172a;
        }

        .tm-marquee {
          background: linear-gradient(90deg, #e0eafc 0%, #cfdef3 100%);
          padding: 32px 0 24px 0;
          margin-bottom: 32px;
        }

        .tm-courses {
          padding: 40px 0 60px 0;
          max-width: 1200px;
          margin: 0 auto;
        }

        .tm-courses-title {
          color: #0b4da3;
          font-weight: 700;
          margin-bottom: 32px;
          font-size: 2.2rem;
          letter-spacing: 0.5px;
          text-align: center;
        }

        .tm-courses-grid {
          display: grid;
          gap: 28px;
          justify-content: center;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          padding: 0 20px;
        }

        .tm-course-card {
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 4px 14px rgba(0,0,0,0.08);
          overflow: hidden;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .tm-course-card:hover {
          transform: scale(1.03);
          box-shadow: 0 6px 18px rgba(0,0,0,0.12);
        }

        .tm-btn-wrap {
          text-align: center;
          margin-top: 40px;
        }

        .tm-btn {
          border: none;
          border-radius: 8px;
          padding: 14px 40px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .tm-btn-primary {
          background: linear-gradient(90deg, #2563eb 0%, #38bdf8 100%);
          color: #fff;
          box-shadow: 0 2px 10px rgba(37,99,235,0.15);
        }
        .tm-btn-primary:hover {
          background: linear-gradient(90deg, #1d4ed8 0%, #0ea5e9 100%);
        }

        .tm-btn-outline {
          background: #e0eafc;
          color: #2563eb;
          box-shadow: 0 2px 8px rgba(37,99,235,0.08);
        }
        .tm-btn-outline:hover {
          background: #dbeafe;
        }

        footer {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 20px;
          padding: 40px 20px;
          background: #1e293b;
          color: #f1f5f9;
        }

        footer h4 {
          font-size: 1rem;
          margin-bottom: 10px;
        }

        footer ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        footer ul li {
          margin-bottom: 8px;
        }

        footer a {
          color: #cbd5e1;
          text-decoration: none;
          transition: color 0.2s ease;
        }
        footer a:hover {
          color: #fbbf24;
        }

        @media (max-width: 768px) {
          .tm-courses-title {
            font-size: 1.8rem;
          }
        }

        @media (max-width: 480px) {
          .tm-btn {
            width: 100%;
          }
          .tm-courses-grid {
            gap: 20px;
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
