import React from 'react';

const Stats = () => {
    const stats = [
        { number: '500+', label: 'Projects Completed' },
        { number: '98%', label: 'Client Satisfaction' },
        { number: '50+', label: 'Team Members' },
        { number: '15+', label: 'Years Experience' }
    ];

    return (
        <section className="stats">
            <div className="container">
                <div className="stats-grid">
                    {stats.map((stat, index) => (
                        <div key={index} className="stat-item">
                            <h3 className="gradient-text">{stat.number}</h3>
                            <p>{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
            <style>{`
        .stats {
          padding: 6rem 0;
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(59, 130, 246, 0.1));
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 3rem;
          text-align: center;
        }
        .stat-item h3 {
          font-size: 3rem;
          margin-bottom: 0.5rem;
          font-weight: 800;
        }
        .stat-item p {
          color: var(--text-secondary);
          font-size: 1rem;
        }
        @media (max-width: 768px) {
          .stat-item h3 {
            font-size: 2rem;
          }
        }
      `}</style>
        </section>
    );
};

export default Stats;
