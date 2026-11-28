import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, FileText } from 'lucide-react';

const GRADES = [
  'Nursery (Bal Bhavan)',
  'LKG (Bal Bhavan)',
  'UKG (Bal Bhavan)',
  'Class I – V (Primary)',
  'Class VI – VIII (Middle)',
  'Class IX – X (Secondary)',
  'Class XI – XII (Senior Secondary)',
];

export default function HeroApplicationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');
  const [form, setForm] = useState({
    studentName: '',
    parentName: '',
    grade: GRADES[0],
    phone: '',
    email: '',
    enquiryType: 'Admissions Enquiry',
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setRefId(`GVS-2026-${randomCode}`);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setForm({
      studentName: '',
      parentName: '',
      grade: GRADES[0],
      phone: '',
      email: '',
      enquiryType: 'Admissions Enquiry',
    });
  };

  return (
    <div className="hero-form-card" id="hero-application-form">
      <div className="hero-form-header">
        <span className="hero-form-badge">
          <FileText size={13} /> Admissions Open · 2026–27
        </span>
        <h2>Admission Application Form</h2>
        <p>Nursery to Class XII · Malviya Nagar, Jaipur</p>
      </div>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="hero-form-body">
          <div className="hero-form-row">
            <div className="form-field">
              <label htmlFor="heroStudentName">Student Name *</label>
              <input
                id="heroStudentName"
                name="studentName"
                required
                placeholder="Full name of student"
                value={form.studentName}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="heroParentName">Parent / Guardian Name *</label>
              <input
                id="heroParentName"
                name="parentName"
                required
                placeholder="Parent / guardian name"
                value={form.parentName}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="hero-form-row">
            <div className="form-field">
              <label htmlFor="heroGrade">Class Applying For *</label>
              <select
                id="heroGrade"
                name="grade"
                value={form.grade}
                onChange={handleChange}
              >
                {GRADES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="heroPhone">Mobile Number *</label>
              <input
                id="heroPhone"
                name="phone"
                type="tel"
                required
                placeholder="+91 98290 XXXXX"
                value={form.phone}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="hero-form-row">
            <div className="form-field">
              <label htmlFor="heroEmail">Email Address</label>
              <input
                id="heroEmail"
                name="email"
                type="email"
                placeholder="parent@example.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="heroEnquiryType">Request Type</label>
              <select
                id="heroEnquiryType"
                name="enquiryType"
                value={form.enquiryType}
                onChange={handleChange}
              >
                <option value="Admissions Enquiry">Admissions Enquiry</option>
                <option value="Schedule Campus Visit">Schedule Campus Visit</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-primary hero-form-submit">
            Submit Application <ArrowRight size={17} />
          </button>
        </form>
      ) : (
        <div className="hero-form-success">
          <div className="hero-form-success-icon">
            <CheckCircle2 size={32} />
          </div>
          <h3>Application Received!</h3>
          <p>
            Thank you, <strong>{form.parentName}</strong>. Enquiry for{' '}
            <strong>{form.studentName}</strong> ({form.grade}) is registered under reference{' '}
            <strong>{refId}</strong>. Our admissions desk will call you on{' '}
            <strong>{form.phone}</strong>.
          </p>
          <button type="button" className="btn btn-outline-navy" onClick={handleReset}>
            Submit Another Application
          </button>
        </div>
      )}
    </div>
  );
}
