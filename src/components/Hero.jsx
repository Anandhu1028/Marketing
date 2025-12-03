import React from 'react';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-bg">
                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
            </div>
            <div className="container hero-content">
                <h1 className="hero-title">
                    Scale Your Brand <br />
                    <span className="gradient-text">Beyond Limits</span>
                </h1>
                <p className="hero-subtitle">
                    We craft digital experiences that captivate, convert, and conquer.
                    Your partner in next-gen marketing and advertising.
                </p>
                <div className="hero-actions">
                    <button className="primary-btn">Start Your Journey</button>
                    <button className="secondary-btn">View Our Work</button>
                </div>
            </div>
            <style>{`
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding-top: 4rem;
        }
        .hero-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
        }
        .blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.4;
          animation: float 10s infinite ease-in-out;
        }
        .blob-1 {
          top: -10%;
          left: -10%;
          width: 500px;
          height: 500px;
          background: var(--accent-purple);
        }
        .blob-2 {
          bottom: -10%;
          right: -10%;
          width: 600px;
          height: 600px;
          background: var(--accent-blue);
          animation-delay: -5s;
        }
        @keyframes float {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(30px, 50px); }
        }
        .hero-content {
          text-align: center;
          z-index: 1;
          max-width: 800px;
        }
        .hero-title {
          font-size: 4rem;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          font-weight: 800;
        }
        .hero-subtitle {
          font-size: 1.25rem;
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }
        .hero-actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
        }
        .primary-btn {
          padding: 1rem 2.5rem;
          background: var(--gradient-main);
          color: white;
          border-radius: 999px;
          font-weight: 600;
          font-size: 1.1rem;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .primary-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(139, 92, 246, 0.4);
        }
        .secondary-btn {
          padding: 1rem 2.5rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: white;
          border-radius: 999px;
          font-weight: 600;
          font-size: 1.1rem;
          transition: background 0.2s;
        }
        .secondary-btn:hover {
          background: rgba(255, 255, 255, 0.1);
        }
        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }
        }
      `}</style>
        </section>
    );
};

export default Hero;
