import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  Building2,
  Calendar,
  Compass,
  Cpu,
  Feather,
  FlaskConical,
  Globe,
  GraduationCap,
  HeartHandshake,
  Library,
  Lightbulb,
  Mic,
  MonitorPlay,
  Palette,
  Quote,
  Radio,
  ShieldCheck,
  Sparkles,
  Theater,
  Trophy,
  Users,
  Waves,
} from 'lucide-react';
import {
  ACHIEVEMENTS_SECTION,
  BEYOND_CLASSROOM,
  CAMPUS_FACILITIES,
  EVENTS_SECTION,
  FUTURE_READY,
  HOME_ACADEMICS,
  HOME_BAL_BHAVAN,
  HOME_HERO,
  HOME_INTRO,
  LEADERSHIP_SECTION,
  SCHOOL_INFO,
  WHY_GYAN_VIHAR,
} from '../data/schoolData';
import HeroApplicationForm from '../components/HeroApplicationForm';
import AnimatedCounter from '../components/AnimatedCounter';
import CampusLifeSection from '../components/CampusLifeSection';

const WHY_ICONS = [GraduationCap, Bot, Lightbulb, HeartHandshake, Users, Award];
const BEYOND_ICONS = {
  robotics: Bot,
  sports: Trophy,
  radio: Radio,
  leadership: ShieldCheck,
  community: Globe,
  creative: Palette,
};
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

export default function HomePage({ onOpenAdmissions, onOpenTour }) {
  return (
    <main>
      {/* Section 1 — Hero Banner */}
      <section className="hero">
        <div
          className="hero-bg-photo"
          style={{ backgroundImage: "url('/hero.png')" }}
          aria-hidden="true"
        />
        <div className="hero-bg-pattern" />
        <div className="container hero-grid">
          <div>
            <div className="hero-pill">
              <Feather size={15} />
              <span>Established {SCHOOL_INFO.established} · Motto: “{SCHOOL_INFO.motto}”</span>
            </div>
            <h1>{HOME_HERO.headline}</h1>
            <p className="hero-lead">{HOME_HERO.description}</p>

            <div className="hero-ctas">
              <Link to="/about" className="btn btn-primary">
                {HOME_HERO.primaryCta} <ArrowRight size={17} />
              </Link>
              <button
                type="button"
                className="btn btn-outline-light"
                onClick={() => onOpenAdmissions('enquiry')}
              >
                {HOME_HERO.secondaryCta}
              </button>
            </div>
          </div>

          <div className="hero-visual">
            <HeroApplicationForm />
          </div>
        </div>
      </section>

      {/* Section 2 — Introduction */}
      <section id="introduction" className="section section--white">
        <div className="container split-grid">
          <div className="reveal reveal--left">
            <span className="eyebrow">{HOME_INTRO.eyebrow}</span>
            <h2 className="display-title" style={{ fontSize: 'clamp(2rem, 3.2vw, 2.85rem)', marginBottom: '1.1rem' }}>
              {HOME_INTRO.headline}
            </h2>
            <p style={{ color: 'var(--gv-ink-secondary)', fontSize: '1.03rem', margin: 0 }}>
              {HOME_INTRO.body}
            </p>
            <div className="quote-callout">
              <p>“{HOME_INTRO.highlightQuote}”</p>
            </div>
          </div>

          <div className="stats-band stats-band--compact reveal-stagger">
            <div className="stat-box">
              <div className="stat-value"><AnimatedCounter value="1994" /></div>
              <div className="stat-label">Founded in Malviya Nagar, Jaipur</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">Nursery–XII</div>
              <div className="stat-label">Complete CBSE Schooling Journey</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">Kids Fly Free</div>
              <div className="stat-label">Guiding Motto & Philosophy</div>
            </div>
            <div className="stat-box">
              <div className="stat-value">Future Labs</div>
              <div className="stat-label">ATL Robotics, Smart Classes & Studio</div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — Why Gyan Vihar? */}
      <section id="why-gyan-vihar" className="section section--sand">
        <div className="container">
          <div className="section-header section-header--center reveal">
            <span className="eyebrow">{WHY_GYAN_VIHAR.eyebrow}</span>
            <h2 className="display-title">{WHY_GYAN_VIHAR.headline}</h2>
            <p className="section-lead">{WHY_GYAN_VIHAR.intro}</p>
          </div>

          <div className="card-grid-3 reveal-stagger">
            {WHY_GYAN_VIHAR.pillars.map((pillar, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <article key={pillar.title} className="card">
                  <div className={`icon-badge icon-badge--${pillar.tone}`}>
                    <Icon size={23} />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4 — Academics */}
      <section id="academics" className="section section--white">
        <div className="container split-grid">
          <div className="reveal reveal--left">
            <span className="eyebrow">{HOME_ACADEMICS.eyebrow}</span>
            <h2 className="display-title" style={{ fontSize: 'clamp(2rem, 3.2vw, 2.85rem)', marginBottom: '1.1rem' }}>
              {HOME_ACADEMICS.headline}
            </h2>
            <p style={{ color: 'var(--gv-ink-secondary)', marginBottom: '1.5rem' }}>
              {HOME_ACADEMICS.body}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.75rem' }}>
              {['Early Years', 'Primary', 'Middle', 'Secondary', 'Senior Secondary'].map((stage) => (
                <span
                  key={stage}
                  style={{
                    padding: '0.38rem 0.9rem',
                    borderRadius: '999px',
                    background: 'var(--gv-navy-50)',
                    color: 'var(--gv-navy-900)',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    border: '1px solid var(--gv-border)',
                  }}
                >
                  {stage}
                </span>
              ))}
            </div>
            <Link to="/academics" className="btn btn-navy">
              <BookOpen size={17} /> {HOME_ACADEMICS.cta} <ArrowRight size={16} />
            </Link>
          </div>

          <div className="card reveal reveal--right" style={{ background: 'var(--gv-ivory)', padding: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>CBSE Progression at Gyan Vihar</h3>
            <div className="reveal-stagger" style={{ display: 'grid', gap: '0.9rem' }}>
              {[
                ['Early Years (Bal Bhavan)', 'Play, curiosity, phonics & joyful discovery'],
                ['Primary (I – V)', 'Strong literacy, numeracy & world awareness'],
                ['Middle (VI – VIII)', 'Concept depth, science labs & robotics'],
                ['Secondary (IX – X)', 'Board readiness, study habits & analytical skills'],
                ['Senior Secondary (XI – XII)', 'Science, Commerce & Humanities mastery'],
              ].map(([label, desc]) => (
                <div
                  key={label}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    padding: '0.85rem 1rem',
                    background: '#ffffff',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--gv-border)',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                  }}
                >
                  <strong style={{ color: 'var(--gv-navy-900)', fontSize: '0.94rem' }}>{label}</strong>
                  <span style={{ color: 'var(--gv-ink-muted)', fontSize: '0.86rem' }}>{desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 — Beyond the Classroom */}
      <section id="beyond-classroom" className="section section--sand">
        <div className="container">
          <div className="section-header section-header--center reveal">
            <span className="eyebrow">{BEYOND_CLASSROOM.eyebrow}</span>
            <h2 className="display-title">{BEYOND_CLASSROOM.headline}</h2>
            <p className="section-lead">{BEYOND_CLASSROOM.intro}</p>
          </div>

          <div className="card-grid-3 reveal-stagger">
            {BEYOND_CLASSROOM.items.map((item, idx) => {
              const Icon = BEYOND_ICONS[item.key] || Sparkles;
              const tones = ['sky', 'sage', 'crimson', 'navy', 'gold', 'crimson'];
              return (
                <article key={item.title} className="card">
                  <div className={`icon-badge icon-badge--${tones[idx % tones.length]}`}>
                    <Icon size={22} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6 — Campus & Facilities */}
      <section id="campus" className="section section--navy">
        <div className="container">
          <div
            className="reveal"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '2rem',
              flexWrap: 'wrap',
              marginBottom: '2.75rem',
            }}
          >
            <div style={{ maxWidth: 680 }}>
              <span className="eyebrow">{CAMPUS_FACILITIES.eyebrow}</span>
              <h2 className="display-title" style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)', marginBottom: '0.9rem' }}>
                {CAMPUS_FACILITIES.headline}
              </h2>
              <p className="section-lead">{CAMPUS_FACILITIES.intro}</p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary" onClick={onOpenTour}>
                <Compass size={17} /> {CAMPUS_FACILITIES.cta}
              </button>
              <Link to="/campus" className="btn btn-outline-light">
                Explore Our Campus
              </Link>
            </div>
          </div>

          <div className="card-grid-4 reveal-stagger">
            {CAMPUS_FACILITIES.facilities.map((facility) => {
              const Icon = FACILITY_ICONS[facility.id] || Building2;
              return (
                <button
                  key={facility.id}
                  type="button"
                  className="facility-tile"
                  onClick={onOpenTour}
                >
                  <div className="facility-tile-icon">
                    <Icon size={21} />
                  </div>
                  <h3>{facility.name}</h3>
                  <span>{facility.summary}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 7 — Future-Ready Learning */}
      <section id="future-ready" className="section section--white">
        <div className="container split-grid">
          <div className="media-frame reveal reveal--left">
            <img
              src="/campus/WhatsApp%20Image%202025-07-09%20at%2013.26.54_c0f1e0af.jpg"
              alt="Gyan Vihar students learning in the digital technology lab"
            />
          </div>

          <div className="reveal reveal--right">
            <span className="eyebrow">{FUTURE_READY.eyebrow}</span>
            <h2 className="display-title" style={{ fontSize: 'clamp(2rem, 3.2vw, 2.85rem)', marginBottom: '1rem' }}>
              {FUTURE_READY.headline}
            </h2>
            <p style={{ color: 'var(--gv-ink-secondary)', marginBottom: '1.35rem' }}>
              {FUTURE_READY.body}
            </p>
            <div className="card-grid-2" style={{ gap: '0.75rem', marginBottom: '1.75rem' }}>
              {FUTURE_READY.highlights.map((item) => (
                <div
                  key={item}
                  style={{
                    padding: '0.78rem 0.95rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--gv-sky-100)',
                    color: 'var(--gv-navy-900)',
                    fontWeight: 600,
                    fontSize: '0.88rem',
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
            <Link to="/campus" className="btn btn-navy">
              <Cpu size={17} /> {FUTURE_READY.cta} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 8 — Bal Bhavan */}
      <section id="bal-bhavan" className="section section--sand">
        <div className="container">
          <div className="bal-bhavan-banner split-grid reveal reveal--scale">
            <div>
              <span className="eyebrow">{HOME_BAL_BHAVAN.eyebrow}</span>
              <h2 className="display-title" style={{ fontSize: 'clamp(2rem, 3.2vw, 2.85rem)', marginBottom: '1rem' }}>
                {HOME_BAL_BHAVAN.headline}
              </h2>
              <p style={{ color: 'var(--gv-ink-secondary)', marginBottom: '1.75rem' }}>
                {HOME_BAL_BHAVAN.body}
              </p>
              <Link to="/bal-bhavan" className="btn btn-primary">
                {HOME_BAL_BHAVAN.cta} <ArrowRight size={17} />
              </Link>
            </div>
            <div className="media-frame">
              <img
                src="/campus/DSC_1917.JPG"
                alt="Young learners performing joyfully at Bal Bhavan, Gyan Vihar School"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 9 — School Achievements */}
      <section id="achievements" className="section section--white">
        <div className="container">
          <div className="section-header section-header--center reveal">
            <span className="eyebrow">{ACHIEVEMENTS_SECTION.eyebrow}</span>
            <h2 className="display-title">{ACHIEVEMENTS_SECTION.headline}</h2>
            <p className="section-lead">{ACHIEVEMENTS_SECTION.body}</p>
          </div>

          <div className="stats-band reveal-stagger">
            {ACHIEVEMENTS_SECTION.metrics.map((metric) => (
              <div key={metric.label} className="stat-box">
                <div className="stat-value"><AnimatedCounter value={metric.value} /></div>
                <div className="stat-label">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="card-grid-3 reveal-stagger" style={{ marginTop: '2rem' }}>
            {ACHIEVEMENTS_SECTION.highlights.map((item) => (
              <article key={item.title} className="card" style={{ background: 'var(--gv-ivory)' }}>
                <span
                  style={{
                    display: 'inline-block',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--gv-crimson-500)',
                    marginBottom: '0.5rem',
                  }}
                >
                  {item.category}
                </span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10 — School Events */}
      <section id="events" className="section section--sand">
        <div className="container">
          <div
            className="reveal"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '2rem',
              flexWrap: 'wrap',
              marginBottom: '2.5rem',
            }}
          >
            <div style={{ maxWidth: 660 }}>
              <span className="eyebrow">{EVENTS_SECTION.eyebrow}</span>
              <h2 className="display-title" style={{ fontSize: 'clamp(2rem, 3.2vw, 2.85rem)', marginBottom: '0.85rem' }}>
                {EVENTS_SECTION.headline}
              </h2>
              <p className="section-lead">{EVENTS_SECTION.body}</p>
            </div>
            <Link to="/campus" className="btn btn-navy">
              <Calendar size={17} /> {EVENTS_SECTION.cta}
            </Link>
          </div>

          <div className="card-grid-2 reveal-stagger">
            {EVENTS_SECTION.events.map((evt) => (
              <article key={evt.title} className="card">
                <span
                  style={{
                    display: 'inline-block',
                    padding: '0.3rem 0.75rem',
                    borderRadius: '999px',
                    background: 'var(--gv-gold-100)',
                    color: 'var(--gv-gold-600)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    marginBottom: '0.85rem',
                  }}
                >
                  {evt.tag}
                </span>
                <h3>{evt.title}</h3>
                <p>{evt.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 11 — Leadership Messages */}
      <section id="leadership" className="section section--white">
        <div className="container">
          <div className="section-header section-header--center reveal">
            <span className="eyebrow">{LEADERSHIP_SECTION.eyebrow}</span>
            <h2 className="display-title">{LEADERSHIP_SECTION.headline}</h2>
            <p className="section-lead">{LEADERSHIP_SECTION.body}</p>
          </div>

          <div className="card-grid-3 reveal-stagger">
            {LEADERSHIP_SECTION.leaders.map((leader) => (
              <article key={leader.name} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem' }}>
                <div>
                  <Quote size={26} color="#E59A24" style={{ marginBottom: '0.75rem' }} />
                  <p style={{ fontStyle: 'italic', color: 'var(--gv-ink)' }}>“{leader.quote}”</p>
                </div>
                <div style={{ borderTop: '1px solid var(--gv-border)', paddingTop: '0.9rem' }}>
                  <strong style={{ display: 'block', color: 'var(--gv-navy-900)' }}>{leader.name}</strong>
                  <span style={{ fontSize: '0.82rem', color: 'var(--gv-crimson-500)', fontWeight: 600 }}>
                    {leader.role}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 12 — Campus Showcase */}
      <section id="campus-showcase" className="section section--sand">
        <div className="container split-grid">
          <div className="reveal reveal--left">
            <span className="eyebrow">Our Jaipur Campus</span>
            <h2 className="display-title" style={{ fontSize: 'clamp(2rem, 3.2vw, 2.85rem)', marginBottom: '1rem' }}>
              Experience Gyan Vihar School, Malviya Nagar
            </h2>
            <p style={{ color: 'var(--gv-ink-secondary)', margin: 0 }}>
              Set across an inspiring and welcoming campus in Malviya Nagar, Jaipur, Gyan Vihar
              School combines modern academic blocks, open green spaces, specialized labs, and
              creative hubs where students learn with curiosity and confidence.
            </p>
          </div>

          <div className="media-frame reveal reveal--right" style={{ aspectRatio: '16 / 9' }}>
            <iframe
              src="https://www.youtube.com/embed/Vpue0txLTtY?rel=0"
              title="Gyan Vihar School Jaipur Campus Video"
              style={{ width: '100%', height: '100%', border: 0, display: 'block' }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Section 13 — Campus Life Photo Gallery */}
      <CampusLifeSection />
    </main>
  );
}
