import React from 'react';
import ServiceCard from './ServiceCard';

const Services = () => {
    const services = [
        {
            title: 'Digital Strategy',
            description: 'Data-driven roadmaps to navigate the digital landscape and achieve your business goals.',
            icon: '🎯',
        },
        {
            title: 'Social Media Marketing',
            description: 'Engage your audience and build community with compelling content and targeted campaigns.',
            icon: '📱',
        },
        {
            title: 'SEO & Content',
            description: 'Rise to the top of search results and establish authority with high-quality content.',
            icon: '🔍',
        },
        {
            title: 'Paid Advertising',
            description: 'Maximize ROI with precision-targeted PPC campaigns across Google, Meta, and LinkedIn.',
            icon: '💸',
        },
        {
            title: 'Web Development',
            description: 'Stunning, high-performance websites designed to convert visitors into customers.',
            icon: '💻',
        },
        {
            title: 'Brand Identity',
            description: 'Craft a memorable brand image that resonates with your target audience.',
            icon: '✨',
        },
    ];

    return (
        <section id="services" className="services">
            <div className="container">
                <div className="section-header">
                    <h2 className="gradient-text">Our Services</h2>
                    <p>Comprehensive solutions for your digital growth.</p>
                </div>
                <div className="services-grid">
                    {services.map((service, index) => (
                        <ServiceCard key={index} {...service} />
                    ))}
                </div>
            </div>
            <style>{`
        .services {
          padding: 8rem 0;
          position: relative;
        }
        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }
        .section-header h2 {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        .section-header p {
          color: var(--text-secondary);
          font-size: 1.2rem;
        }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }
      `}</style>
        </section>
    );
};

export default Services;
