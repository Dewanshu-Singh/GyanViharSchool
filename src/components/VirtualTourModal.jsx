import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Compass, X } from 'lucide-react';
import { CAMPUS_FACILITIES } from '../data/schoolData';

const TOUR_IMAGES = {
  'smart-classrooms': '/hero.png',
  'science-labs': '/campus/WhatsApp%20Image%202025-07-09%20at%2013.26.54_c0f1e0af.jpg',
  'school-library': '/campus/WhatsApp%20Image%202025-07-09%20at%2013.26.56_7b573520.jpg',
  auditorium: '/campus/WhatsApp%20Image%202026-03-24%20at%2018.32.52.jpeg',
  'sports-complex': '/campus/DSC_7850.JPG',
  'swimming-facilities': '/campus/DSC_7991.JPG',
  'recording-studio': '/campus/DSC_1892.JPG',
  'atal-tinkering-lab': '/campus/WhatsApp%20Image%202025-07-09%20at%2013.26.54_c0f1e0af.jpg',
};

export default function VirtualTourModal({ isOpen, onClose, onBookVisit }) {
  const [index, setIndex] = useState(0);
  if (!isOpen) return null;

  const stops = CAMPUS_FACILITIES.facilities;
  const current = stops[index];

  const prev = () => setIndex((i) => (i - 1 + stops.length) % stops.length);
  const next = () => setIndex((i) => (i + 1) % stops.length);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Virtual Campus Tour">
      <div className="modal-card modal-card--wide">
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <Compass size={22} color="#F3B13F" />
            <div>
              <h3>Virtual Campus Tour · Gyan Vihar School</h3>
              <span style={{ fontSize: '0.84rem', color: 'var(--gv-gold-400)' }}>
                Stop {index + 1} of {stops.length} — {current.name}
              </span>
            </div>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close tour">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="tabs-bar" style={{ marginBottom: '1.25rem' }}>
            {stops.map((stop, idx) => (
              <button
                key={stop.id}
                type="button"
                className={`tab-btn ${idx === index ? 'tab-btn--active' : ''}`}
                onClick={() => setIndex(idx)}
                style={{ padding: '0.45rem 0.9rem', fontSize: '0.82rem' }}
              >
                {stop.name}
              </button>
            ))}
          </div>

          <div
            className="split-grid"
            style={{ gap: '1.5rem' }}
          >
            <div className="media-frame" style={{ aspectRatio: '16 / 10' }}>
              <img
                src={TOUR_IMAGES[current.id]}
                alt={current.name}
                style={{
                  objectPosition: current.id === 'recording-studio' ? 'center top' : 'center 25%',
                }}
              />
            </div>
            <div>
              <span className="eyebrow">Campus Highlight</span>
              <h4 className="display-title" style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>
                {current.name}
              </h4>
              <p style={{ color: 'var(--gv-ink-secondary)', margin: '0 0 1rem' }}>
                {current.summary}
              </p>
              <div
                style={{
                  background: 'var(--gv-sand)',
                  padding: '0.9rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  borderLeft: '3px solid var(--gv-gold-500)',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: 'var(--gv-navy-900)',
                  marginBottom: '1.25rem',
                }}
              >
                {current.highlight}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button type="button" className="btn btn-outline-navy" onClick={prev}>
                    <ChevronLeft size={16} /> Prev
                  </button>
                  <button type="button" className="btn btn-outline-navy" onClick={next}>
                    Next <ChevronRight size={16} />
                  </button>
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    onClose();
                    onBookVisit();
                  }}
                >
                  Schedule In-Person Visit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
