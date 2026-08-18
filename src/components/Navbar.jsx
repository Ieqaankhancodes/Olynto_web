import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, ShieldCheck, Globe, FileText } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isHeroSection, setIsHeroSection] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = document.getElementById('hero-section')?.offsetHeight || window.innerHeight;
      setScrolled(window.scrollY > 20);
      setIsHeroSection(window.scrollY < heroHeight - 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const navLinks = [
    { name: 'About Us',       href: '#about' },
    { name: 'Vision & Directives', href: '#vision-mission' },
    { name: 'Core Values',    href: '#core-values' },
    { name: 'Our Ventures',   href: '#ventures' },
    { name: 'Olynto Advantage', href: '#advantage' },
    { name: 'Corporate Filing', href: '#corporate-info' },
  ];

  const isDark = isHeroSection && !mobileOpen;

  return (
    <>
      <header className={`navbar ${scrolled ? (isDark ? 'navbar--scrolled' : 'navbar--light') : (isDark ? 'navbar--transparent' : 'navbar--light')}`}>
        
        {/* RIL-Style Top Utility Bar */}
        <div className={`navbar__utility ${isDark ? 'navbar__utility--dark' : 'navbar__utility--light'}`}>
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.05em' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--clr-gold)' }}>
                <ShieldCheck size={13} /> MCA VERIFIED · LLP ACT 2008
              </span>
              <span className="utility-divider">|</span>
              <span style={{ opacity: 0.8 }}>Karnataka, India</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '0.7rem', fontWeight: 600 }}>
              <a href="#corporate-info" className="utility-link">Statutory Record</a>
              <span className="utility-divider">|</span>
              <a href="#ventures" className="utility-link">House of Brands</a>
            </div>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="container" style={{ width: '100%' }}>
          <div className="navbar__inner">

            {/* Brand */}
            <a href="#" className="navbar__logo" onClick={() => setMobileOpen(false)}>
              <div className="navbar__logo-img-wrap" style={!isDark ? { background:'transparent', borderColor:'rgba(0,0,0,0.1)' } : {}}>
                <img src="/olynto%20Logo.jpg" alt="Olynto LLP" className="navbar__logo-img" />
              </div>
              <div className="navbar__logo-text">
                <span className={`navbar__logo-name${!isDark ? ' navbar__logo-name--dark' : ''}`}>
                  OLYNT0
                </span>
                <span className={`navbar__logo-llp${!isDark ? ' navbar__logo-llp--dark' : ''}`}>
                  LLP
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav aria-label="Main navigation">
              <ul className="navbar__links" style={{ listStyle: 'none', display:'flex', gap: '6px' }}>
                {navLinks.map((link, i) => (
                  <li key={i}>
                    <a
                      href={link.href}
                      className={`navbar__link${!isDark ? ' navbar__link--dark' : ''}`}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Desktop CTA + Hamburger */}
            <div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
              <a
                href="#corporate-info"
                className={`navbar__cta${!isDark ? ' navbar__cta--dark' : ''}`}
                id="navbar-cta-desktop"
              >
                Corporate Credentials <ArrowUpRight size={13} />
              </a>

              <button
                className={`navbar__hamburger${!isDark ? ' navbar__hamburger--dark' : ''}`}
                onClick={() => setMobileOpen(v => !v)}
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Embedded CSS for Utility Bar & Transitions */}
      <style>{`
        .navbar {
          flex-direction: column;
          height: auto !important;
          padding: 0 0 10px 0;
        }
        .navbar__utility {
          width: 100%;
          padding: 6px 0;
          font-family: var(--font-heading);
          border-bottom: 1px solid rgba(255,255,255,0.08);
          transition: all 0.3s;
        }
        .navbar__utility--dark {
          background: rgba(3, 13, 9, 0.6);
          color: rgba(255, 255, 255, 0.75);
        }
        .navbar__utility--light {
          background: #f4f4f0;
          color: #444444;
          border-bottom-color: rgba(0,0,0,0.06);
        }
        .utility-divider {
          opacity: 0.3;
        }
        .utility-link {
          color: inherit;
          text-decoration: none;
          transition: color 0.2s;
        }
        .utility-link:hover {
          color: var(--clr-gold);
        }
        @media (max-width: 768px) {
          .navbar__utility { display: none; }
        }
        @media (min-width: 1024px) {
          #navbar-cta-desktop { display: inline-flex !important; }
          .navbar__hamburger   { display: none !important; }
        }
      `}</style>

      {/* Mobile overlay */}
      <nav className={`navbar__mobile-menu${mobileOpen ? ' is-open' : ''}`} aria-label="Mobile navigation">
        {navLinks.map((link, i) => (
          <a
            key={i}
            href={link.href}
            className="navbar__mobile-link"
            onClick={() => setMobileOpen(false)}
          >
            <span>{link.name}</span>
            <span className="navbar__mobile-link-num">0{i + 1}</span>
          </a>
        ))}
        <a
          href="#corporate-info"
          className="navbar__mobile-cta"
          onClick={() => setMobileOpen(false)}
        >
          Corporate File <ArrowUpRight size={14} />
        </a>
      </nav>
    </>
  );
}
