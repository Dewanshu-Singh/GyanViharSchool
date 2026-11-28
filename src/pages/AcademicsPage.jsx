import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, GraduationCap } from 'lucide-react';
import { ACADEMICS_PAGE } from '../data/schoolData';

export default function AcademicsPage({ onOpenAdmissions }) {
  const [selectedStageId, setSelectedStageId] = useState(ACADEMICS_PAGE.stages[0].id);
  const currentStage =
    ACADEMICS_PAGE.stages.find((s) => s.id === selectedStageId) || ACADEMICS_PAGE.stages[0];

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span>Academics & Curriculum</span>
          </div>
          <h1>{ACADEMICS_PAGE.headline}</h1>
          <p>{ACADEMICS_PAGE.intro}</p>
        </div>
      </section>

      {/* Learning at Every Stage Overview */}
      <section className="section section--white">
        <div className="container">
          <div className="section-header reveal">
            <span className="eyebrow">Learning at Every Stage</span>
            <h2 className="display-title">CBSE Progression from Nursery to Class XII</h2>
            <p className="section-lead">
              Select any stage below to inspect the exact class-wise curriculum, core subjects,
              and Senior Secondary stream combinations directly on this page.
            </p>
          </div>

          <div className="card-grid-3 reveal-stagger" style={{ marginBottom: '3rem' }}>
            {ACADEMICS_PAGE.stages.map((stage) => (
              <button
                key={stage.id}
                type="button"
                onClick={() => {
                  setSelectedStageId(stage.id);
                  document.getElementById('curriculum-explorer')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="card"
                style={{
                  textAlign: 'left',
                  borderColor: selectedStageId === stage.id ? 'var(--gv-navy-900)' : undefined,
                  background: selectedStageId === stage.id ? 'var(--gv-navy-50)' : undefined,
                }}
              >
                <div className="icon-badge icon-badge--navy">
                  <GraduationCap size={22} />
                </div>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--gv-crimson-500)', textTransform: 'uppercase' }}>
                  {stage.classes}
                </span>
                <h3 style={{ marginTop: '0.25rem' }}>{stage.stage}</h3>
                <p>{stage.summary}</p>
              </button>
            ))}
          </div>

          {/* Interactive Class-wise Curriculum & Subject Combinations */}
          <div id="curriculum-explorer" className="reveal">
            <div className="section-header" style={{ marginBottom: '1.5rem' }}>
              <span className="eyebrow">Explore Our Curriculum</span>
              <h2 className="display-title" style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}>
                Class-wise Curriculum & Subject Combinations
              </h2>
            </div>

            <div className="tabs-bar" role="tablist" aria-label="Academic Stages">
              {ACADEMICS_PAGE.stages.map((stage) => (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedStageId === stage.id}
                  className={`tab-btn ${selectedStageId === stage.id ? 'tab-btn--active' : ''}`}
                  onClick={() => setSelectedStageId(stage.id)}
                >
                  {stage.stage} ({stage.classes.split('(')[0].trim()})
                </button>
              ))}
            </div>

            <div className="curriculum-panel">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '1rem',
                  flexWrap: 'wrap',
                  paddingBottom: '1.25rem',
                  borderBottom: '1px solid var(--gv-border)',
                  marginBottom: '1.5rem',
                }}
              >
                <div>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--gv-crimson-500)', textTransform: 'uppercase' }}>
                    {currentStage.classes}
                  </span>
                  <h3 className="display-title" style={{ fontSize: '2.1rem' }}>
                    {currentStage.stage}
                  </h3>
                  <p style={{ margin: '0.4rem 0 0', color: 'var(--gv-ink-secondary)', maxWidth: 680 }}>
                    {currentStage.summary}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onOpenAdmissions('enquiry')}
                >
                  Enquire for {currentStage.stage} <ArrowRight size={16} />
                </button>
              </div>

              <div className="card-grid-2">
                <div>
                  <h4 style={{ margin: '0 0 0.8rem', color: 'var(--gv-navy-900)', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <BookOpen size={18} /> Core Academic Focus & Subjects
                  </h4>
                  <ul className="check-list">
                    {currentStage.coreFocus.map((subject) => (
                      <li key={subject}>
                        <CheckCircle2 size={18} />
                        <span>{subject}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 style={{ margin: '0 0 0.8rem', color: 'var(--gv-navy-900)' }}>
                    Co-Scholastic & Practical Integration
                  </h4>
                  <ul className="check-list">
                    {currentStage.coScholastic.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={18} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {currentStage.streams && (
                <div style={{ marginTop: '2rem', paddingTop: '1.75rem', borderTop: '1px solid var(--gv-border)' }}>
                  <h4 style={{ margin: '0 0 1rem', color: 'var(--gv-navy-900)', fontSize: '1.1rem' }}>
                    Senior Secondary (Classes XI & XII) Subject Combinations
                  </h4>
                  <div className="card-grid-3">
                    {currentStage.streams.map((stream) => (
                      <div key={stream.name} className="card" style={{ background: 'var(--gv-ivory)' }}>
                        <h3 style={{ fontSize: '1.35rem', marginBottom: '0.65rem' }}>{stream.name}</h3>
                        <p style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--gv-navy-900)', marginBottom: '0.3rem' }}>
                          Compulsory Core:
                        </p>
                        <p style={{ marginBottom: '0.75rem' }}>{stream.compulsory.join(' · ')}</p>
                        <p style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--gv-crimson-500)', marginBottom: '0.3rem' }}>
                          Elective Combinations:
                        </p>
                        <p>{stream.options.join(' | ')}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
