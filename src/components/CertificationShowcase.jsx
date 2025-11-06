import React, { useEffect, useRef } from "react";
// 🚨 CORRECTION: Use a single, correctly named import variable for the local asset.
// (Assuming you've renamed your file to reflect the new brand.)
import hgCertificateImage from "../assets/photos/TalentMindsCertificate.png"; 

export default function CertificationShowcase() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);

  // --- Intersection Observer (Animation on Scroll) ---
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && section.classList.add("visible")),
      { threshold: 0.2 }
    );
    obs.observe(section);
    return () => obs.disconnect();
  }, []);

  // --- Parallax Effect (Mouse Move) ---
  useEffect(() => {
    const handleMouseMove = (e) => {
      const image = imageRef.current;
      if (image) {
        const rect = image.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        image.style.transform = `translate(${x * 12}px, ${y * 12}px) scale(1.03) rotateZ(${x * 1}deg)`;
      }
    };

    const handleMouseLeave = () => {
      const image = imageRef.current;
      if (image) {
        image.style.transform = `translate(0, 0) scale(1) rotateZ(0deg)`;
      }
    };

    const currentImageRef = imageRef.current;
    if (currentImageRef) {
      currentImageRef.addEventListener("mousemove", handleMouseMove);
      currentImageRef.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      if (currentImageRef) {
        currentImageRef.removeEventListener("mousemove", handleMouseMove);
        currentImageRef.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, []);
 

  return (
    <section ref={sectionRef} className="cs-section">
      <div className="cs-container">
        <div className="cs-content">
          <h2 className="cs-title">HG's Talent Minds Everywhere Verified Certification</h2>
          <p className="cs-desc">
            Unlock your full potential with <span className="highlight-text">HG's Talent Minds Everywhere</span>!
            Every certification is blockchain-verified, offering unparalleled credibility and global recognition.
            Make your achievements shine and stand out to top employers worldwide.
          </p>

          <div className="cs-badges">
            <div className="cs-badge"><span>🔒</span> Blockchain Verified</div>
            <div className="cs-badge"><span>🌐</span> Globally Recognized</div>
            <div className="cs-badge"><span>✨</span> Premium Credibility</div>
          </div>
        </div>

        <div className="cs-image">
          <div className="cs-glow"></div>
          <img
            ref={imageRef}
            // 🚨 USAGE: Using the corrected local import variable.
            src={hgCertificateImage} 
            alt="HG's Talent Minds Everywhere Verified Certificate"
          />
          <div className="cs-watermark">HG's Talent Minds Everywhere</div>
        </div>
      </div>

      <style>{`
        .cs-section {
          position: relative;
          background: linear-gradient(135deg, #0f172a 0%, #1d4ed8 100%);
          color: #fff;
          padding: 120px 20px;
          overflow: hidden;
          opacity: 0;
          transform: translateY(80px);
          transition: all 1.2s cubic-bezier(0.2, 0.8, 0.2, 1);
          box-shadow: inset 0 0 100px rgba(0,0,0,0.5);
        }
        .cs-section.visible { opacity: 1; transform: translateY(0); }

        .cs-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1300px;
          margin: 0 auto;
          flex-wrap: wrap;
          gap: 70px;
          position: relative;
          z-index: 2;
        }

        .cs-content { flex: 1; min-width: 300px; }
        .cs-title {
          font-size: 3.5rem;
          font-weight: 900;
          margin-bottom: 25px;
          background: linear-gradient(90deg, #e0f2fe 0%, #facc15 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          line-height: 1.1;
          text-shadow: 0 5px 15px rgba(0,0,0,0.3);
        }
        .cs-desc {
          font-size: 1.25rem;
          margin-bottom: 45px;
          color: #e0e7ff;
          max-width: 600px;
          line-height: 1.7;
        }
        .highlight-text {
            color: #facc15;
            font-weight: 700;
        }

        .cs-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
        }
        .cs-badge {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255,255,255,0.15);
          border: 1px solid rgba(255,255,255,0.25);
          padding: 12px 22px;
          border-radius: 10px;
          font-weight: 700;
          font-size: 1.05rem;
          color: #fde047;
          transition: all 0.4s ease-out;
          position: relative;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        }
        .cs-badge:hover {
          background: rgba(255,255,255,0.25);
          transform: translateY(-5px) scale(1.03);
          box-shadow: 0 8px 25px rgba(0,0,0,0.3);
        }
        .cs-badge::before {
            content: '';
            position: absolute;
            top: 0;
            left: -120%;
            width: 100%;
            height: 100%;
            background: linear-gradient(120deg, transparent, rgba(255, 255, 255, 0.4), transparent);
            transition: all 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .cs-badge:hover::before {
            left: 120%;
        }

        .cs-image {
          flex: 1;
          min-width: 320px;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          perspective: 1000px;
        }

        .cs-glow {
          position: absolute;
          width: 550px;
          height: 550px;
          background: radial-gradient(circle, rgba(255,255,255,0.6) 0%, transparent 75%);
          filter: blur(120px);
          z-index: 0;
          border-radius: 50%;
          animation: pulseGlow 4s infinite alternate ease-in-out;
        }

        @keyframes pulseGlow {
            0% { transform: scale(0.95); opacity: 0.8; }
            100% { transform: scale(1.05); opacity: 1; }
        }

        .cs-image img {
          position: relative;
          z-index: 1;
          width: 650px;
          max-width: 100%;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.5);
          border: 5px solid rgba(255,255,255,0.4);
          transition: transform 0.8s ease-out, box-shadow 0.8s ease-out;
          background: rgba(255,255,255,0.1);
          will-change: transform;
          outline: 1px solid rgba(255,255,255,0.1);
        }

        .cs-watermark {
          position: absolute;
          bottom: 30px;
          right: 60px;
          font-size: 1.8rem;
          font-weight: 800;
          color: rgba(255,255,255,0.3);
          pointer-events: none;
          z-index: 2;
          opacity: 0.9;
          text-shadow: 0 2px 5px rgba(0,0,0,0.2);
        }

        /* --- Responsive Adjustments (Richer, More Detailed) --- */
        @media (max-width: 1024px) {
          .cs-container { gap: 60px; }
          .cs-title { font-size: 3rem; }
          .cs-desc { font-size: 1.2rem; }
          .cs-image img { width: 580px; }
          .cs-glow { width: 480px; height: 480px; filter: blur(100px); }
          .cs-watermark { font-size: 1.6rem; bottom: 25px; right: 50px; }
        }

        @media (max-width: 900px) {
          .cs-container { flex-direction: column; text-align: center; gap: 40px; }
          .cs-title { font-size: 2.8rem; }
          .cs-desc { max-width: 100%; margin: 0 auto 35px; }
          .cs-badges { justify-content: center; gap: 18px; }
          .cs-image img { width: 85%; margin-top: 40px; }
          .cs-glow { width: 400px; height: 400px; filter: blur(80px); }
          .cs-watermark { font-size: 1.4rem; bottom: 20px; right: 40px; }
        }

        @media (max-width: 600px) {
          .cs-section { padding: 80px 15px; }
          .cs-title { font-size: 2.2rem; margin-bottom: 20px;}
          .cs-desc { font-size: 1.1rem; margin-bottom: 30px;}
          .cs-badges { gap: 12px; }
          .cs-badge { padding: 10px 15px; font-size: 0.95rem; }
          .cs-image img { width: 95%; border-radius: 15px; }
          .cs-glow { width: 300px; height: 300px; filter: blur(60px); }
          .cs-watermark { font-size: 1.2rem; bottom: 15px; right: 25px; }
        }

        @media (max-width: 480px) {
            .cs-title { font-size: 1.8rem; }
            .cs-desc { font-size: 1rem; }
            .cs-badge { font-size: 0.85rem; padding: 8px 12px; }
            .cs-watermark { font-size: 1rem; bottom: 10px; right: 15px; }
            .cs-image img { box-shadow: 0 10px 30px rgba(0,0,0,0.4); }
        }
      `}</style>
    </section>
  );
}