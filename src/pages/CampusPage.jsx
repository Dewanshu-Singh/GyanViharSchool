import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Cpu,
  FlaskConical,
  Library,
  Mic,
  MonitorPlay,
  Theater,
  Trophy,
  Waves,
} from 'lucide-react';
import { CAMPUS_FACILITIES, FUTURE_READY } from '../data/schoolData';

const FACILITY_ICONS = {
  'smart-classrooms': MonitorPlay,
  'science-labs': FlaskConical,
  'school-library': Library,
  auditorium: Theater,
  'sports-complex': Trophy,
  'swimming-facilities': Waves,
  'recording-studio': Mic,
  'atal-tinkering-lab': Cpu,
};

export default function CampusPage({ onOpenTour, onOpenAdmissions }) {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Campus & Facilities</span>
          </div>
          <h1>Our Campus Facilities</h1>
          <p>{CAMPUS_FACILITIES.intro}</p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div
            className="reveal"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1.5rem',
              flexWrap: 'wrap',
              marginBottom: '2.5rem',
            }}
          >
            <div>
              <span className="eyebrow">Explore Our Campus</span>
              <h2 className="display-title" style={{ fontSize: 'clamp(2rem, 3.2vw, 2.75rem)' }}>
                Spaces Built for Curiosity, Sports & Creativity
              </h2>
            </div>
            <button type="button" className="btn btn-primary" onClick={onOpenTour}>
              <Compass size={17} /> Take a Virtual Campus Tour
            </button>
          </div>

          <div className="card-grid-2 reveal-stagger">
            {CAMPUS_FACILITIES.facilities.map((facility, idx) => {
              const Icon = FACILITY_ICONS[facility.id] || MonitorPlay;
              const tones = ['navy', 'sky', 'gold', 'crimson', 'sage', 'sky', 'crimson', 'gold'];
              return (
                <article key={facility.id} className="card" style={{ padding: '2rem' }}>
                  <div className={`icon-badge icon-badge--${tones[idx % tones.length]}`}>
                    <Icon size={24} />
                  </div>
                  <h3 style={{ fontSize: '1.65rem' }}>{facility.name}</h3>
                  <p style={{ marginBottom: '1rem', fontSize: '1rem' }}>{facility.summary}</p>
                  <div
                    style={{
                      background: 'var(--gv-sand)',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.86rem',
                      fontWeight: 600,
                      color: 'var(--gv-navy-900)',
                    }}
                  >
                    {facility.highlight}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container split-grid">
          <div className="media-frame reveal reveal--left">
            <img
              src="/campus/WhatsApp%20Image%202025-07-09%20at%2013.26.54_c0f1e0af.jpg"
              alt="Gyan Vihar students learning in the digital technology lab"
            />
          </div>
          <div className="reveal reveal--right">
            <span className="eyebrow">{FUTURE_READY.eyebrow}</span>
            <h2 className="display-title" style={{ fontSize: 'clamp(2rem, 3.2vw, 2.75rem)', marginBottom: '1rem' }}>
              {FUTURE_READY.headline}
            </h2>
            <p style={{ color: 'var(--gv-ink-secondary)', marginBottom: '1.5rem' }}>
              {FUTURE_READY.body}
            </p>
            <div style={{ display: 'flex', gap: '0.9rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-navy" onClick={() => onOpenAdmissions('visit')}>
                Explore Our Campus <ArrowRight size={16} />
              </button>
              <button type="button" className="btn btn-primary" onClick={onOpenTour}>
                Launch Virtual Tour
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
