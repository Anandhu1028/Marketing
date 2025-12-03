import React from 'react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h3 className="gradient-text">NEBULA</h3>
                        <p>Elevating brands into the digital future.</p>
                    </div>
                    <div className="footer-links">
                        <div className="link-group">
                            <h4>Company</h4>
                            <a href="#">About</a>
                            <a href="#">Careers</a>
                            <a href="#">Contact</a>
                        </div>
                        <div className="link-group">
                            <h4>Services</h4>
                            <a href="#">Marketing</a>
                            <a href="#">Development</a>
                            <a href="#">Strategy</a>
                        </div>
                        <div className="link-group">
                            <h4>Legal</h4>
                            <a href="#">Privacy</a>
                            <a href="#">Terms</a>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2025 Nebula Agency. All rights reserved.</p>
                </div>
            </div>
            <style>{`
        .footer {
          background: #000;
          padding: 4rem 0 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          margin-top: 4rem;
        }
        .footer-content {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 4rem;
          margin-bottom: 4rem;
        }
        .footer-brand h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
        }
        .footer-brand p {
          color: var(--text-secondary);
          max-width: 300px;
        }
        .footer-links {
          display: flex;
          gap: 4rem;
        }
        .link-group h4 {
          margin-bottom: 1.5rem;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-primary);
        }
        .link-group a {
          display: block;
          margin-bottom: 0.8rem;
          color: var(--text-secondary);
          font-size: 0.9rem;
          transition: color 0.2s;
        }
        .link-group a:hover {
          color: var(--accent-purple);
        }
        .footer-bottom {
          text-align: center;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          color: var(--text-secondary);
          font-size: 0.8rem;
        }
      `}</style>
        </footer>
    );
};

export default Footer;
