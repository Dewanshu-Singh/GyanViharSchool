import React, { useState } from 'react';
import { BookOpenCheck, CheckCircle2, CreditCard, Lock, Users, X } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

export default function PortalModal({ activeModal, onClose, onOpenAdmissions }) {
  const [role, setRole] = useState('Student / Parent');
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);

  if (!activeModal) return null;

  const resetClose = () => {
    setLoggedIn(false);
    onClose();
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setLoggedIn(true);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="School Portal">
      <div className="modal-card" style={{ maxWidth: 540 }}>
        <div className="modal-header">
          <div>
            <h3>
              {activeModal === 'login' && 'Gyan Vihar Portal Login'}
              {activeModal === 'fees' && 'Online Fee Payment'}
              {activeModal === 'publications' && 'Our Publications'}
              {activeModal === 'alumni' && 'Gyan Vihar Alumni Network'}
            </h3>
            <span style={{ fontSize: '0.84rem', color: 'var(--gv-gold-400)' }}>
              {SCHOOL_INFO.name} · Malviya Nagar, Jaipur
            </span>
          </div>
          <button type="button" className="modal-close" onClick={resetClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {activeModal === 'login' && !loggedIn && (
            <form onSubmit={handleLogin} className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
              <div className="tabs-bar" style={{ marginBottom: '0.5rem' }}>
                {['Student / Parent', 'Faculty / Staff'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`tab-btn ${role === r ? 'tab-btn--active' : ''}`}
                    onClick={() => setRole(r)}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <div className="form-field">
                <label htmlFor="portalId">Admission / ERP ID *</label>
                <input
                  id="portalId"
                  required
                  placeholder="e.g., GVS-2026-1042"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="portalPass">Password *</label>
                <input
                  id="portalPass"
                  type="password"
                  required
                  placeholder="Enter your portal password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button type="button" className="btn btn-outline-navy" onClick={resetClose}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-navy">
                  <Lock size={16} /> Sign In to {role} Portal
                </button>
              </div>
            </form>
          )}

          {activeModal === 'login' && loggedIn && (
            <div style={{ textAlign: 'center', padding: '1rem 0' }}>
              <CheckCircle2 size={44} color="#2c6e58" style={{ margin: '0 auto 0.75rem' }} />
              <h4 className="display-title" style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>
                ERP Sign-In Verified
              </h4>
              <p style={{ color: 'var(--gv-ink-secondary)', marginBottom: '1.25rem' }}>
                Portal credentials for <strong>{userId}</strong> ({role}) are ready. Connect your
                live school ERP endpoint to view attendance, timetables, and notices.
              </p>
              <button type="button" className="btn btn-navy" onClick={resetClose}>
                Close
              </button>
            </div>
          )}

          {activeModal === 'fees' && (
            <div>
              <div className="icon-badge icon-badge--gold">
                <CreditCard size={24} />
              </div>
              <h4 className="display-title" style={{ fontSize: '1.85rem', marginBottom: '0.6rem' }}>
                Student Fee Portal
              </h4>
              <p style={{ color: 'var(--gv-ink-secondary)', marginBottom: '1.25rem' }}>
                Parents can pay quarterly tuition, transport, and activity fees securely using the
                student Admission Number at the school fee desk or ERP portal.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-navy"
                  onClick={() => {
                    resetClose();
                    onOpenAdmissions('enquiry');
                  }}
                >
                  Request Fee Structure
                </button>
                <button type="button" className="btn btn-outline-navy" onClick={resetClose}>
                  Close
                </button>
              </div>
            </div>
          )}

          {activeModal === 'publications' && (
            <div>
              <div className="icon-badge icon-badge--navy">
                <BookOpenCheck size={24} />
              </div>
              <h4 className="display-title" style={{ fontSize: '1.85rem', marginBottom: '0.6rem' }}>
                Gyan Vihar Publications & Chronicles
              </h4>
              <p style={{ color: 'var(--gv-ink-secondary)', marginBottom: '1rem' }}>
                Explore our annual school magazine, student creative writing anthologies, and
                Campus Radio & Podcast highlights created by learners across Bal Bhavan to Senior Secondary.
              </p>
              <button type="button" className="btn btn-navy" onClick={resetClose}>
                Done
              </button>
            </div>
          )}

          {activeModal === 'alumni' && (
            <div>
              <div className="icon-badge icon-badge--crimson">
                <Users size={24} />
              </div>
              <h4 className="display-title" style={{ fontSize: '1.85rem', marginBottom: '0.6rem' }}>
                Alumni Community · Since 1994
              </h4>
              <p style={{ color: 'var(--gv-ink-secondary)', marginBottom: '1rem' }}>
                Over three decades of Gyan Vihar graduates thriving across medicine, engineering,
                entrepreneurship, civil services, and creative arts across India and the world.
              </p>
              <button type="button" className="btn btn-navy" onClick={resetClose}>
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
