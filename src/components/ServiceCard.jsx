import React from 'react';

const ServiceCard = ({ title, description, icon }) => {
    return (
        <div className="service-card glass">
            <div className="icon-wrapper">{icon}</div>
            <h3>{title}</h3>
            <p>{description}</p>
            <a href="#" className="learn-more">Learn More &rarr;</a>
            <style>{`
        .service-card {
          padding: 2rem;
          border-radius: 1rem;
          transition: transform 0.3s, border-color 0.3s;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          height: 100%;
        }
        .service-card:hover {
          transform: translateY(-10px);
          border-color: var(--accent-purple);
        }
        .icon-wrapper {
          font-size: 2rem;
          margin-bottom: 1.5rem;
          background: rgba(255, 255, 255, 0.05);
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          color: var(--accent-blue);
        }
        .service-card h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
        }
        .service-card p {
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          flex-grow: 1;
        }
        .learn-more {
          color: var(--accent-purple);
          font-weight: 600;
          font-size: 0.9rem;
          transition: gap 0.2s;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .learn-more:hover {
          gap: 0.8rem;
        }
      `}</style>
        </div>
    );
};

export default ServiceCard;
