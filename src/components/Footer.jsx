import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

export default function Footer({ onOpenAdmissions }) {
  return (
    <footer id="footer" className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ marginBottom: '1rem' }}>
              <Link
                to="/"
                style={{
                  display: 'inline-block',
                  background: '#ffffff',
                  padding: '0.45rem 0.85rem',
                  borderRadius: '10px',
                }}
              >
                <img
                  src="/logo.png"
                  alt="Gyan Vihar School, Jaipur"
                  style={{ height: '38px', width: 'auto', display: 'block' }}
                />
              </Link>
              <div
                style={{
                  marginTop: '0.5rem',
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: 'var(--gv-gold-400)',
                }}
              >
                Malviya Nagar, Jaipur · Est. {SCHOOL_INFO.established}
              </div>
            </div>
            <p style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.75)', margin: '0 0 1rem' }}>
              Inspired by the motto “{SCHOOL_INFO.motto}”, combining strong CBSE academic
              foundations, modern learning, and timeless values since 1994.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {SCHOOL_INFO.badges.map((badge) => (
                <span
                  key={badge}
                  style={{
                    fontSize: '0.75rem',
                    padding: '0.28rem 0.65rem',
                    borderRadius: '999px',
                    background: 'rgba(255,255,255,0.09)',
                    border: '1px solid rgba(255,255,255,0.16)',
                  }}
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4>Admissions & Campus</h4>
            <ul className="footer-links" style={{ marginBottom: '1.15rem' }}>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                <MapPin size={16} style={{ color: 'var(--gv-gold-400)', flexShrink: 0, marginTop: '3px' }} />
                <span>{SCHOOL_INFO.location}</span>
              </li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <Phone size={16} style={{ color: 'var(--gv-gold-400)', flexShrink: 0 }} />
                <span>{SCHOOL_INFO.phone}</span>
              </li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <Mail size={16} style={{ color: 'var(--gv-gold-400)', flexShrink: 0 }} />
                <span>{SCHOOL_INFO.email}</span>
              </li>
            </ul>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onOpenAdmissions('enquiry')}
            >
              Enquire Now <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Gyan Vihar School, Malviya Nagar, Jaipur. All rights reserved.
          </span>
          <span>Founded by {SCHOOL_INFO.founder} · Motto: “{SCHOOL_INFO.motto}”</span>
        </div>
      </div>
    </footer>
  );
}
