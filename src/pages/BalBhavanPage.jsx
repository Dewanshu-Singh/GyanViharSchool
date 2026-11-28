import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Heart, Smile, Sparkles } from 'lucide-react';
import { BAL_BHAVAN_PAGE } from '../data/schoolData';

export default function BalBhavanPage({ onOpenAdmissions }) {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Bal Bhavan</span>
          </div>
          <h1>{BAL_BHAVAN_PAGE.headline}</h1>
          <p>Little Steps. Big Discoveries. — Early Years Learning at Gyan Vihar School, Jaipur.</p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container split-grid">
          <div className="reveal reveal--left">
            <span className="eyebrow">{BAL_BHAVAN_PAGE.eyebrow}</span>
            <h2 className="display-title" style={{ fontSize: 'clamp(2rem, 3.2vw, 2.85rem)', marginBottom: '1.1rem' }}>
              Little Steps. Big Discoveries.
            </h2>
            <p style={{ color: 'var(--gv-ink-secondary)', fontSize: '1.03rem', marginBottom: '1.75rem' }}>
              {BAL_BHAVAN_PAGE.body}
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onOpenAdmissions('enquiry')}
            >
              {BAL_BHAVAN_PAGE.cta} <ArrowRight size={17} />
            </button>
          </div>

          <div className="media-frame reveal reveal--right">
            <img
              src="/campus/DSC_1917.JPG"
              alt="Bal Bhavan early years students at Gyan Vihar School"
            />
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <div className="bal-bhavan-banner reveal reveal--scale">
            <div className="split-grid">
              <div>
                <span className="eyebrow">Early Learning Philosophy</span>
                <h2 className="display-title" style={{ fontSize: 'clamp(1.9rem, 3vw, 2.6rem)', marginBottom: '1rem' }}>
                  {BAL_BHAVAN_PAGE.sectionTitle}
                </h2>
                <ul className="check-list">
                  {BAL_BHAVAN_PAGE.pillars.map((pillar) => (
                    <li key={pillar}>
                      <CheckCircle2 size={20} />
                      <span style={{ fontSize: '1.02rem' }}>{pillar}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-grid-2 reveal-stagger" style={{ gap: '1rem' }}>
                <div className="card">
                  <div className="icon-badge icon-badge--gold">
                    <Smile size={22} />
                  </div>
                  <h3>Safe & Joyful</h3>
                  <p>Warm, child-friendly rooms designed for comfort, confidence, and exploration.</p>
                </div>
                <div className="card">
                  <div className="icon-badge icon-badge--crimson">
                    <Sparkles size={22} />
                  </div>
                  <h3>Creative Play</h3>
                  <p>Storytelling, music, rhythm, art, and tactile discovery every single day.</p>
                </div>
                <div className="card">
                  <div className="icon-badge icon-badge--sky">
                    <Heart size={22} />
                  </div>
                  <h3>Caring Mentors</h3>
                  <p>Patient educators partnering closely with parents during foundational milestones.</p>
                </div>
                <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <h3>Visit Bal Bhavan</h3>
                    <p>Experience our early years space in Malviya Nagar, Jaipur.</p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-navy"
                    style={{ marginTop: '1rem' }}
                    onClick={() => onOpenAdmissions('visit')}
                  >
                    Schedule Visit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
