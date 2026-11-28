import React, { useState } from 'react';
import { CalendarCheck, CheckCircle2, X } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

const GRADES = [
  'Nursery (Bal Bhavan)',
  'LKG (Bal Bhavan)',
  'UKG (Bal Bhavan)',
  'Primary (Classes I – V)',
  'Middle (Classes VI – VIII)',
  'Secondary (Classes IX – X)',
  'Senior Secondary (Classes XI – XII)',
];

export default function AdmissionsModal({ isOpen, initialMode = 'enquiry', onClose }) {
  const [mode, setMode] = useState(initialMode);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    parentName: '',
    studentName: '',
    grade: GRADES[0],
    phone: '',
    email: '',
    visitDate: '',
    message: '',
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Admissions and Campus Visit">
      <div className="modal-card">
        <div className="modal-header">
          <div>
            <h3>
              {mode === 'visit' ? 'Schedule a Campus Visit' : 'Enquire About Admissions'}
            </h3>
            <span style={{ fontSize: '0.84rem', color: 'var(--gv-gold-400)' }}>
              {SCHOOL_INFO.name} · {SCHOOL_INFO.location}
            </span>
          </div>
          <button type="button" className="modal-close" onClick={resetAndClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {!submitted ? (
            <>
              <div className="tabs-bar" style={{ marginBottom: '1.25rem' }}>
                <button
                  type="button"
                  className={`tab-btn ${mode === 'enquiry' ? 'tab-btn--active' : ''}`}
                  onClick={() => setMode('enquiry')}
                >
                  Admissions Enquiry
                </button>
                <button
                  type="button"
                  className={`tab-btn ${mode === 'visit' ? 'tab-btn--active' : ''}`}
                  onClick={() => setMode('visit')}
                >
                  Schedule a Campus Visit
                </button>
              </div>

              <form onSubmit={handleSubmit} className="form-grid">
                <div className="form-field">
                  <label htmlFor="parentName">Parent / Guardian Name *</label>
                  <input
                    id="parentName"
                    name="parentName"
                    required
                    placeholder="e.g., Rajesh Sharma"
                    value={form.parentName}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="studentName">Student Name *</label>
                  <input
                    id="studentName"
                    name="studentName"
                    required
                    placeholder="e.g., Aarav Sharma"
                    value={form.studentName}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="grade">Seeking Admission For *</label>
                  <select id="grade" name="grade" value={form.grade} onChange={handleChange}>
                    {GRADES.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="phone">Mobile Number *</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+91 98290 XXXXX"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="parent@example.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
                {mode === 'visit' ? (
                  <div className="form-field">
                    <label htmlFor="visitDate">Preferred Visit Date *</label>
                    <input
                      id="visitDate"
                      name="visitDate"
                      type="date"
                      required
                      value={form.visitDate}
                      onChange={handleChange}
                    />
                  </div>
                ) : (
                  <div className="form-field">
                    <label htmlFor="visitDate">Preferred Callback Time</label>
                    <select id="visitDate" name="visitDate" value={form.visitDate} onChange={handleChange}>
                      <option value="Morning (9 AM – 12 PM)">Morning (9 AM – 12 PM)</option>
                      <option value="Afternoon (12 PM – 2:30 PM)">Afternoon (12 PM – 2:30 PM)</option>
                    </select>
                  </div>
                )}

                <div className="form-field form-field--full">
                  <label htmlFor="message">Questions or Notes</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    placeholder="Share any questions regarding curriculum, transport, Bal Bhavan, or streams..."
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field--full" style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <button type="button" className="btn btn-outline-navy" onClick={resetAndClose}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    <CalendarCheck size={17} />
                    {mode === 'visit' ? 'Confirm Campus Visit Request' : 'Submit Admissions Enquiry'}
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '1.5rem 0.5rem' }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  background: 'var(--gv-sage-100)',
                  color: 'var(--gv-sage-600)',
                  display: 'grid',
                  placeItems: 'center',
                  margin: '0 auto 1rem',
                }}
              >
                <CheckCircle2 size={34} />
              </div>
              <h3 className="display-title" style={{ fontSize: '2rem', marginBottom: '0.6rem' }}>
                Thank You, {form.parentName || 'Parent'}!
              </h3>
              <p style={{ color: 'var(--gv-ink-secondary)', maxWidth: 460, margin: '0 auto 1.5rem' }}>
                Your {mode === 'visit' ? 'campus visit request' : 'admissions enquiry'} for{' '}
                <strong>{form.studentName}</strong> ({form.grade}) has been recorded. Our
                Malviya Nagar Admissions Team will reach out to you on <strong>{form.phone}</strong>.
              </p>
              <button type="button" className="btn btn-navy" onClick={resetAndClose}>
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
