import React from 'react';

const Portfolio = () => {
    return (
        <section className="portfolio">
            <div className="container">
                <div className="section-header">
                    <h2 className="gradient-text">Our Work</h2>
                    <p>See how we've helped brands scale.</p>
                </div>

                <div className="video-showcase">
                    <div className="video-card main-video">
                        <div className="video-placeholder">
                            <div className="play-button">▶</div>
                            <div className="overlay">
                                <h3>Global Campaign 2024</h3>
                                <p>Nike x Nebula</p>
                            </div>
                        </div>
                    </div>

                    <div className="video-grid">
                        <div className="video-card">
                            <div className="video-placeholder small">
                                <div className="play-button small">▶</div>
                                <div className="overlay">
                                    <h4>Tech Launch</h4>
                                </div>
                            </div>
                        </div>
                        <div className="video-card">
                            <div className="video-placeholder small">
                                <div className="play-button small">▶</div>
                                <div className="overlay">
                                    <h4>Fashion Week</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
        .portfolio {
          padding: 8rem 0;
          background: linear-gradient(to bottom, var(--bg-dark), #0a0a0a);
        }
        .video-showcase {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 2rem;
          margin-top: 4rem;
        }
        .video-card {
          border-radius: 1rem;
          overflow: hidden;
          position: relative;
          cursor: pointer;
          transition: transform 0.3s;
        }
        .video-card:hover {
          transform: scale(1.02);
        }
        .video-placeholder {
          background: linear-gradient(45deg, #1a1a1a, #2a2a2a);
          width: 100%;
          height: 400px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }
        .video-placeholder.small {
          height: 190px;
        }
        .play-button {
          width: 80px;
          height: 80px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          color: white;
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s;
        }
        .play-button.small {
          width: 50px;
          height: 50px;
          font-size: 1.2rem;
        }
        .video-card:hover .play-button {
          background: var(--accent-purple);
          transform: scale(1.1);
        }
        .overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          padding: 2rem;
          background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
        }
        .overlay h3 {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
        }
        .overlay p {
          color: var(--text-secondary);
        }
        @media (max-width: 768px) {
          .video-showcase {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </section>
    );
};

export default Portfolio;
