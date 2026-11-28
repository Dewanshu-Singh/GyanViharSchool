import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';

export default function Navbar({ onOpenAdmissions, onOpenTour, onOpenPortal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleLinkAction = (item) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    if (item.action === 'admissions-enquiry') {
      onOpenAdmissions('enquiry');
    } else if (item.action === 'admissions-visit') {
      onOpenAdmissions('visit');
    } else if (item.action === 'virtual-tour') {
      onOpenTour();
    } else if (item.to) {
      navigate(item.to);
    }
  };

  const NAV_DROPDOWNS = [
    {
      id: 'about',
      label: 'About Us',
      basePath: '/about',
      items: [
        { label: 'Our Story: Learning That Lets Children Fly', to: '/about' },
        { label: 'Our Vision & Mission', to: '/about' },
        { label: 'Why Gyan Vihar?', to: '/#why-gyan-vihar' },
        { label: 'Leadership Messages', to: '/#leadership' },
      ],
    },
    {
      id: 'academics',
      label: 'Academics',
      basePath: '/academics',
      items: [
        { label: 'Academics Overview', to: '/#academics' },
        { label: 'Learning at Every Stage', to: '/academics' },
        { label: 'Curriculum & Subject Combinations', to: '/academics#curriculum-explorer' },
        { label: 'Bal Bhavan (Early Years)', to: '/bal-bhavan' },
        { label: 'School Achievements', to: '/#achievements' },
      ],
    },
    {
      id: 'admission',
      label: 'Admission',
      basePath: '/admissions',
      items: [
        { label: 'Enquire About Admissions', action: 'admissions-enquiry' },
        { label: 'Schedule a Campus Visit', action: 'admissions-visit' },
        { label: 'Early Years Admissions (Bal Bhavan)', to: '/bal-bhavan' },
      ],
    },
    {
      id: 'enrichment',
      label: 'Student Enrichment',
      basePath: '/enrichment',
      items: [
        { label: 'Robotics & Innovation', to: '/#beyond-classroom' },
        { label: 'Sports & Fitness', to: '/#beyond-classroom' },
        { label: 'Radio & Podcast Learning', to: '/#beyond-classroom' },
        { label: 'Student Leadership & Outreach', to: '/#beyond-classroom' },
        { label: 'School Events · Life at Gyan Vihar', to: '/#events' },
      ],
    },
    {
      id: 'campus',
      label: 'Campus',
      basePath: '/campus',
      items: [
        { label: 'Our Campus Facilities', to: '/campus' },
        { label: 'Smart Classrooms & Science Labs', to: '/campus' },
        { label: 'Recording Studio & Atal Tinkering Lab', to: '/campus' },
        { label: 'Take a Virtual Campus Tour', action: 'virtual-tour' },
      ],
    },
  ];

  return (
    <>
      {/* Top Dark Utility Bar */}
      <div className="gv-topbar">
        <div className="container gv-topbar-inner">
          <div className="gv-topbar-links">
            <button type="button" className="gv-topbar-btn" onClick={() => onOpenPortal('publications')}>
              Our Publications
            </button>
            <button type="button" className="gv-topbar-btn" onClick={() => onOpenPortal('alumni')}>
              Alumni
            </button>
            <button type="button" className="gv-topbar-btn" onClick={() => onOpenPortal('fees')}>
              Pay Fees
            </button>
          </div>

          <div className="gv-social-icons" aria-label="Social Media Links">
            <a href="#footer" aria-label="Facebook" className="gv-social-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            </a>
            <a href="#footer" aria-label="Instagram" className="gv-social-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="#footer" aria-label="LinkedIn" className="gv-social-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
            <a href="#footer" aria-label="Twitter" className="gv-social-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
              </svg>
            </a>
            <a href="#footer" aria-label="YouTube" className="gv-social-link">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21.582 6.186a2.506 2.506 0 0 0-1.768-1.768C18.254 4 12 4 12 4s-6.254 0-7.814.418A2.506 2.506 0 0 0 2.418 6.186C2 7.746 2 12 2 12s0 4.254.418 5.814a2.506 2.506 0 0 0 1.768 1.768C5.746 20 12 20 12 20s6.254 0 7.814-.418a2.506 2.506 0 0 0 1.768-1.768C22 16.254 22 12 22 12s0-4.254-.418-5.814zM10 15.464V8.536L16 12l-6 3.464z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Main White Navbar */}
      <header className={`gv-navbar ${scrolled ? 'gv-navbar--scrolled' : ''}`}>
        <div className="container gv-navbar-inner">
          <Link to="/" className="gv-brand" onClick={() => setMobileOpen(false)}>
            <img src="/logo.png" alt="Gyan Vihar School, Jaipur" className="gv-logo-img" />
          </Link>

          <nav className="gv-nav" aria-label="Primary Navigation">
            <ul className="gv-nav-list">
              <li>
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) => `gv-nav-item ${isActive ? 'gv-nav-item--active' : ''}`}
                >
                  Home
                </NavLink>
              </li>

              {NAV_DROPDOWNS.map((group) => {
                const isActive = location.pathname === group.basePath;
                const isOpen = openDropdown === group.id;
                return (
                  <li
                    key={group.id}
                    className="gv-nav-dropdown-wrap"
                    onMouseEnter={() => setOpenDropdown(group.id)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      type="button"
                      className={`gv-nav-item gv-nav-trigger ${isActive ? 'gv-nav-item--active' : ''}`}
                      aria-expanded={isOpen}
                      onClick={() => setOpenDropdown(isOpen ? null : group.id)}
                    >
                      <span>{group.label}</span>
                      <span className="gv-caret" aria-hidden="true">▾</span>
                    </button>

                    {isOpen && (
                      <div className="gv-dropdown-menu" role="menu">
                        {group.items.map((item) => (
                          <button
                            key={item.label}
                            type="button"
                            role="menuitem"
                            className="gv-dropdown-link"
                            onClick={() => handleLinkAction(item)}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}

              <li>
                <button
                  type="button"
                  className="gv-nav-item gv-nav-trigger"
                  onClick={() => onOpenPortal('login')}
                >
                  Login
                </button>
              </li>
            </ul>
          </nav>

          <div className="gv-nav-cta-wrap">
            <button
              type="button"
              className="gv-get-started-btn"
              onClick={() => onOpenAdmissions('enquiry')}
            >
              Get Started
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="gv-mobile-drawer">
            <div className="container" style={{ display: 'grid', gap: '0.4rem' }}>
              <Link
                to="/"
                className="gv-mobile-link"
                onClick={() => setMobileOpen(false)}
              >
                Home
              </Link>

              {NAV_DROPDOWNS.map((group) => {
                const expanded = mobileExpanded === group.id;
                return (
                  <div key={group.id} style={{ borderBottom: '1px solid var(--gv-sand)' }}>
                    <button
                      type="button"
                      className="gv-mobile-group-btn"
                      onClick={() => setMobileExpanded(expanded ? null : group.id)}
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        size={17}
                        style={{
                          transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.2s ease',
                        }}
                      />
                    </button>
                    {expanded && (
                      <div style={{ paddingBottom: '0.65rem', paddingLeft: '0.75rem', display: 'grid', gap: '0.35rem' }}>
                        {group.items.map((item) => (
                          <button
                            key={item.label}
                            type="button"
                            className="gv-mobile-sublink"
                            onClick={() => handleLinkAction(item)}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <button
                type="button"
                className="gv-mobile-link"
                style={{ textAlign: 'left', background: 'none', border: 'none' }}
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPortal('login');
                }}
              >
                Login
              </button>

              <div style={{ paddingTop: '0.75rem' }}>
                <button
                  type="button"
                  className="gv-get-started-btn"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAdmissions('enquiry');
                  }}
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
