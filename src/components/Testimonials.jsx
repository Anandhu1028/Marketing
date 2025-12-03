import React from 'react';

const Testimonials = () => {
    const testimonials = [
        {
            name: 'Sarah Johnson',
            role: 'CEO, TechStart Inc.',
            image: '👩‍💼',
            text: 'Nebula transformed our digital presence completely. Our conversions increased by 300% in just 3 months!',
            rating: 5
        },
        {
            name: 'Michael Chen',
            role: 'Marketing Director, FashionHub',
            image: '👨‍💼',
            text: 'The team at Nebula is incredibly professional. They delivered beyond our expectations every single time.',
            rating: 5
        },
        {
            name: 'Emily Rodriguez',
            role: 'Founder, GreenEco',
            image: '👩‍🦰',
            text: 'Best investment we made this year. The ROI speaks for itself. Highly recommend their services!',
            rating: 5
        }
    ];

    return (
        <section className="testimonials">
            <div className="container">
                <div className="section-header">
                    <h2 className="gradient-text">What Our Clients Say</h2>
                    <p>Real results from real businesses.</p>
                </div>

                <div className="testimonials-grid">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="testimonial-card glass">
                            <div className="stars">
                                {'⭐'.repeat(testimonial.rating)}
                            </div>
                            <p className="testimonial-text">"{testimonial.text}"</p>
                            <div className="testimonial-author">
                                <div className="author-avatar">{testimonial.image}</div>
                                <div className="author-info">
                                    <h4>{testimonial.name}</h4>
                                    <p>{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <style>{`
        .testimonials {
          padding: 8rem 0;
          background: var(--bg-dark);
        }
        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 4rem;
        }
        .testimonial-card {
          padding: 2rem;
          border-radius: 1rem;
          transition: transform 0.3s;
        }
        .testimonial-card:hover {
          transform: translateY(-10px);
        }
        .stars {
          font-size: 1.2rem;
          margin-bottom: 1rem;
        }
        .testimonial-text {
          font-size: 1rem;
          line-height: 1.6;
          margin-bottom: 2rem;
          color: var(--text-secondary);
          font-style: italic;
        }
        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .author-avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
        }
        .author-info h4 {
          font-size: 1rem;
          margin-bottom: 0.2rem;
        }
        .author-info p {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }
      `}</style>
        </section>
    );
};

export default Testimonials;
