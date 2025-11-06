import React, { useState } from "react";
import HeroBannerSlider from "../components/HeroBannerSlider";
import CompanyMarquee from "../components/CompanyMarquee";
import CourseCard from "../components/CourseCard";
import Testimonials from "../components/Testimonials";
import LearnerTrust from "../components/LearnerTrust";
import SkillBoostBanner from "../components/SkillBoostBanner";
import ValueProposition from "../components/ValueProposition"; 
import CareerOutcomes from "../components/CareerOutcomes"; 
import TopEmployers from "../components/TopEmployers";

// 🆕 Newly added sections
import LearningJourney from "../components/LearningJourney";
import MentorShowcase from "../components/MentorShowcase";
import CertificationShowcase from "../components/CertificationShowcase";
import CorporateTraining from "../components/CorporateTraining";
import CommunitySpotlight from "../components/CommunitySpotlight";

export default function Home() {
  const [visibleCount, setVisibleCount] = useState(8);

  const courses = [
    {
      title: "Modern Frontend Engineering",
      subtitle: "Learn scalable UI architecture with React 18 & Tailwind CSS",
      image: "https://images.unsplash.com/photo-1581276879432-15a19d654956?auto=format&fit=crop&w=900&q=60",
      rating: 4.9,
      students: 2100,
      price: 3999,
      slug: "modern-frontend-engineering",
      badges: ["Our Talent Pick", "Certificate Included"], 
      availableOnPlatform: true,
    },
    {
      title: "AI-Powered Web Apps",
      subtitle: "Integrate OpenAI, LangChain & vector databases into your web projects",
      image: "https://images.unsplash.com/photo-1682687220063-4742bd7fd538?auto=format&fit=crop&w=900&q=60",
      rating: 4.8,
      students: 1750,
      price: 4999,
      slug: "ai-powered-web-apps",
      badges: ["Top Trainer", "Trending"], 
      availableOnPlatform: true,
    },
    {
      title: "Next-Gen Mobile Development",
      subtitle: "Build seamless cross-platform apps with React Native & Expo",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=60",
      rating: 4.6,
      students: 1420,
      price: 3499,
      slug: "nextgen-mobile-development",
      badges: ["New"], 
      availableOnPlatform: true,
    },
    {
      title: "Data Visualization & Insights",
      subtitle: "Tell powerful stories with Python, D3.js & real-world datasets",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981d?auto=format&fit=crop&w=900&q=60",
      rating: 4.7,
      students: 1950,
      price: 4299,
      slug: "data-visualization-insights",
      badges: ["Live Class"],
      availableOnPlatform: true,
    },
    {
      title: "Cyber Defense Essentials",
      subtitle: "Understand ethical hacking, zero-trust, and network hardening",
      image: "https://images.unsplash.com/photo-1605902711622-cfb43c4437d6?auto=format&fit=crop&w=900&q=60",
      rating: 4.8,
      students: 1640,
      price: 4699,
      slug: "cyber-defense-essentials",
      badges: ["Our Talent Pick", "Live Class"],
      availableOnPlatform: true,
    },
    {
      title: "Creative UI/UX Strategy",
      subtitle: "Design experiences that convert — from research to prototype",
      image: "https://images.unsplash.com/photo-1587614295999-6c67cf63d0b4?auto=format&fit=crop&w=900&q=60",
      rating: 4.6,
      students: 1890,
      price: 3599,
      slug: "creative-uiux-strategy",
      badges: ["Certificate Included"],
      availableOnPlatform: true,
    },
    {
      title: "Automation with Python",
      subtitle: "Automate workflows, APIs, and everyday tasks like a pro",
      image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=900&q=60",
      rating: 4.7,
      students: 2320,
      price: 3999,
      slug: "automation-with-python",
      badges: ["Top Trainer", "Trending"],
      availableOnPlatform: true,
    },
    {
      title: "Product Management Accelerator",
      subtitle: "Master agile delivery, roadmaps, and cross-team leadership",
      image: "https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=900&q=60",
      rating: 4.9,
      students: 980,
      price: 5299,
      slug: "product-management-accelerator",
      badges: [], 
      availableOnPlatform: true,
    },
    {
      title: "Cloud Infrastructure Mastery",
      subtitle: "Deploy and scale with AWS, Docker, and Kubernetes fundamentals",
      image: "https://images.unsplash.com/photo-1605902711858-3b0b2e54f7b9?auto=format&fit=crop&w=900&q=60",
      rating: 4.8,
      students: 1200,
      price: 4999,
      slug: "cloud-infrastructure-mastery",
      badges: ["Top Trainer", "New"],
      availableOnPlatform: true,
    },
    {
      title: "Startup Founder's Playbook",
      subtitle: "From idea to MVP — validate, launch, and scale your product",
      image: "https://images.unsplash.com/photo-1531497865144-0464ef8fb9b0?auto=format&fit=crop&w=900&q=60",
      rating: 4.7,
      students: 760,
      price: 3899,
      slug: "startup-founders-playbook",
      badges: ["Our Talent Pick"],
      availableOnPlatform: true,
    },
  ];

  const platformCourses = courses.filter((course) => course.availableOnPlatform);

  return (
    <div className="tm-home">
      <HeroBannerSlider />
      <div className="tm-marquee">
        <CompanyMarquee />
      </div>

      {/* Why Us */}
      <ValueProposition />

      {/* How it Works */}
      <LearningJourney />

      {/* Courses */}
      <section className="tm-courses">
        <h2 className="tm-courses-title">Featured Courses by Our Talents</h2>

        {platformCourses.length > 0 ? (
          <div className="tm-courses-grid">
            {platformCourses.slice(0, visibleCount).map((course, idx) => (
              <div className="tm-course-card-wrapper" key={idx}>
                <CourseCard course={course} />
              </div>
            ))}
          </div>
        ) : (
          <p style={{ textAlign: "center", color: "#475569", marginTop: "2rem" }}>
            No courses are currently available on our platform.
          </p>
        )}

        {platformCourses.length > 0 && (
          <div className="tm-btn-wrap">
            {visibleCount < platformCourses.length ? (
              <button className="tm-btn tm-btn-primary" onClick={() => setVisibleCount(platformCourses.length)}>
                Explore More Courses →
              </button>
            ) : (
              <button className="tm-btn tm-btn-outline" onClick={() => setVisibleCount(8)}>
                Show Less
              </button>
            )}
          </div>
        )}
      </section>

      {/* Results */}
      <CareerOutcomes />

      {/* Mentors */}
      <MentorShowcase />

      {/* Certificates */}
      <CertificationShowcase />

      {/* Employers */}
      <TopEmployers />

      {/* Corporate */}
      <CorporateTraining />

      

      {/* Community */}
      <CommunitySpotlight />

      {/* Trust */}
      <LearnerTrust />
      {/* Testimonials */}
      <Testimonials />

      {/* Call to Action */}
      <SkillBoostBanner />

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
          text-align: center;
        }
        .tm-courses-grid {
          display: grid;
          gap: 28px;
          justify-content: center;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          padding: 0 20px;
        }
        .tm-btn-wrap { text-align: center; margin-top: 40px; }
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
        }
        .tm-btn-outline {
          background: #e0eafc;
          color: #2563eb;
        }
        @media (max-width: 768px) {
          .tm-courses-title { font-size: 1.8rem; }
        }
        @media (max-width: 480px) {
          .tm-btn { width: 100%; }
          .tm-courses-grid { grid-template-columns: 1fr; gap: 20px; }
        }
      `}</style>
    </div>
  );
}
