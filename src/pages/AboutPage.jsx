import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Eye, Feather, Target } from 'lucide-react';
import { ABOUT_PAGE, LEADERSHIP_SECTION, SCHOOL_INFO } from '../data/schoolData';

export default function AboutPage({ onOpenAdmissions }) {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>About Us</span>
          </div>
          <h1>{ABOUT_PAGE.pageTitle}</h1>
          <p>
            Established in {SCHOOL_INFO.established} in {SCHOOL_INFO.location} · Inspired by the
            motto “{SCHOOL_INFO.motto}”.
          </p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container split-grid">
          <div className="reveal reveal--left">
            <span className="eyebrow">Our Story</span>
            <h2 className="display-title" style={{ fontSize: 'clamp(2rem, 3.2vw, 2.85rem)', marginBottom: '1.25rem' }}>
              {ABOUT_PAGE.storyTitle}
            </h2>
            <div style={{ display: 'grid', gap: '1rem', color: 'var(--gv-ink-secondary)' }}>
              {ABOUT_PAGE.storyParagraphs.map((para) => (
                <p key={para.slice(0, 24)} style={{ margin: 0 }}>
                  {para}
                </p>
              ))}
            </div>
            <div className="quote-callout">
              <p>
                <Feather size={18} style={{ display: 'inline', marginRight: '0.45rem', color: 'var(--gv-gold-600)' }} />
                Motto: “Kids Fly Free” — giving every child the foundation, confidence, and freedom to grow.
              </p>
            </div>
          </div>

          <div className="media-frame reveal reveal--right">
            <img
              src="/hero.png"
              alt="Gyan Vihar School Jaipur campus building"
            />
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container card-grid-2 reveal-stagger">
          <article className="card" style={{ padding: '2.25rem' }}>
            <div className="icon-badge icon-badge--navy">
              <Eye size={24} />
            </div>
            <h2 className="display-title" style={{ fontSize: '2rem', marginBottom: '0.8rem' }}>
              {ABOUT_PAGE.vision.title}
            </h2>
            <p style={{ color: 'var(--gv-ink-secondary)', fontSize: '1.02rem' }}>
              {ABOUT_PAGE.vision.text}
            </p>
          </article>

          <article className="card" style={{ padding: '2.25rem' }}>
            <div className="icon-badge icon-badge--gold">
              <Target size={24} />
            </div>
            <h2 className="display-title" style={{ fontSize: '2rem', marginBottom: '0.8rem' }}>
              {ABOUT_PAGE.mission.title}
            </h2>
            <p style={{ color: 'var(--gv-ink-secondary)', fontSize: '1.02rem' }}>
              {ABOUT_PAGE.mission.text}
            </p>
          </article>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="section-header section-header--center reveal">
            <span className="eyebrow">Guiding Leadership</span>
            <h2 className="display-title">{LEADERSHIP_SECTION.headline}</h2>
            <p className="section-lead">{LEADERSHIP_SECTION.body}</p>
          </div>
          <div className="card-grid-3 reveal-stagger">
            {LEADERSHIP_SECTION.leaders.map((leader) => (
              <article key={leader.name} className="card">
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--gv-crimson-500)', textTransform: 'uppercase' }}>
                  {leader.role}
                </span>
                <h3 style={{ marginTop: '0.35rem' }}>{leader.name}</h3>
                <p style={{ fontStyle: 'italic' }}>“{leader.quote}”</p>
              </article>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2.5rem', flexWrap: 'wrap' }}>
            <Link to="/academics" className="btn btn-navy">
              Explore Academics & Curriculum <ArrowRight size={17} />
            </Link>
            <button type="button" className="btn btn-primary" onClick={() => onOpenAdmissions('visit')}>
              <Compass size={17} /> Schedule a Campus Visit
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
