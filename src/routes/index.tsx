import { createFileRoute } from '@tanstack/react-router'
import { Phone, Mail, MapPin, Instagram, Facebook, Youtube, Star, Gem, Award } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: LegacyPage,
})

const CATEGORIES = [
  {
    id: 'necklaces',
    name: 'Necklaces & Chains',
    desc: 'Temple chains, long haarams & layered sets',
    featured: false,
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 12 22 C 10 30 12 42 20 49 C 26 54 32 56 32 56 C 32 56 38 54 44 49 C 52 42 54 30 52 22" />
        <path d="M 12 22 C 20 12 44 12 52 22" />
        <path d="M 29 53 L 32 60 L 35 53" />
        <line x1="32" y1="56" x2="32" y2="53" />
      </svg>
    ),
  },
  {
    id: 'bangles',
    name: 'Bangles',
    desc: 'Plain gold, stone-set & kada bangles',
    featured: false,
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.4">
        <ellipse cx="32" cy="26" rx="22" ry="14" />
        <ellipse cx="32" cy="32" rx="22" ry="14" />
        <ellipse cx="32" cy="38" rx="22" ry="14" />
      </svg>
    ),
  },
  {
    id: 'earrings',
    name: 'Earrings',
    desc: 'Jhumkas, studs, hoops & chandbalis',
    featured: false,
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="12" r="3" />
        <path d="M 18 15 L 14 26 L 22 26 Z" />
        <circle cx="18" cy="33" r="7" />
        <line x1="15" y1="40" x2="14" y2="48" />
        <line x1="18" y1="40" x2="18" y2="50" />
        <line x1="21" y1="40" x2="22" y2="48" />
        <circle cx="46" cy="12" r="3" />
        <path d="M 46 15 L 42 26 L 50 26 Z" />
        <circle cx="46" cy="33" r="7" />
        <line x1="43" y1="40" x2="42" y2="48" />
        <line x1="46" y1="40" x2="46" y2="50" />
        <line x1="49" y1="40" x2="50" y2="48" />
      </svg>
    ),
  },
  {
    id: 'rings',
    name: 'Rings & Bands',
    desc: 'Solitaires, cocktail rings & plain bands',
    featured: false,
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="32" cy="44" rx="20" ry="11" />
        <path d="M 23 40 L 26 26 L 38 26 L 41 40" />
        <polygon points="32,14 26,26 38,26" />
        <line x1="28" y1="20" x2="36" y2="20" />
      </svg>
    ),
  },
  {
    id: 'bridal',
    name: 'Bridal Collections',
    desc: 'Complete bridal sets crafted for your most cherished moments — necklace, bangles, maang tikka, jhumkas & more',
    featured: true,
    icon: (
      <svg viewBox="0 0 80 64" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 8 50 L 8 28 L 22 40 L 32 14 L 40 8 L 48 14 L 58 40 L 72 28 L 72 50 Z" />
        <line x1="8" y1="50" x2="72" y2="50" />
        <circle cx="40" cy="8" r="3" fill="currentColor" />
        <circle cx="32" cy="14" r="2" fill="currentColor" />
        <circle cx="48" cy="14" r="2" fill="currentColor" />
        <circle cx="22" cy="40" r="2" fill="currentColor" />
        <circle cx="58" cy="40" r="2" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'temple',
    name: 'Temple Jewellery',
    desc: 'Traditional Lakshmi & deity-inspired pieces',
    featured: false,
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 20 56 L 20 30 L 16 30 L 32 14 L 48 30 L 44 30 L 44 56 Z" />
        <line x1="20" y1="40" x2="44" y2="40" />
        <line x1="20" y1="48" x2="44" y2="48" />
        <rect x="26" y="40" width="12" height="16" />
        <circle cx="32" cy="14" r="2.5" fill="currentColor" />
        <line x1="32" y1="8" x2="32" y2="11" />
      </svg>
    ),
  },
  {
    id: 'anklets',
    name: 'Anklets',
    desc: 'Payal & kolusu in traditional & modern styles',
    featured: false,
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M 10 28 C 10 16 54 16 54 28" />
        <line x1="19" y1="28" x2="19" y2="32" />
        <circle cx="19" cy="36" r="4" />
        <line x1="32" y1="28" x2="32" y2="34" />
        <circle cx="32" cy="38" r="4" />
        <line x1="45" y1="28" x2="45" y2="32" />
        <circle cx="45" cy="36" r="4" />
      </svg>
    ),
  },
  {
    id: 'pendants',
    name: 'Pendants & Lockets',
    desc: 'Deity lockets, gold pendants & custom designs',
    featured: false,
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <line x1="32" y1="8" x2="32" y2="14" />
        <ellipse cx="32" cy="17" rx="5" ry="4" />
        <ellipse cx="32" cy="40" rx="18" ry="21" />
        <ellipse cx="32" cy="40" rx="11" ry="14" />
        <line x1="26" y1="34" x2="38" y2="46" strokeOpacity="0.4" />
        <line x1="38" y1="34" x2="26" y2="46" strokeOpacity="0.4" />
      </svg>
    ),
  },
  {
    id: 'silver',
    name: 'Silver Collection',
    desc: 'Contemporary silver rings, earrings, bangles & anklets — elegant everyday wear that complements our gold heritage with a clean, modern character',
    featured: true,
    icon: (
      <svg viewBox="0 0 80 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="18" cy="32" r="13" />
        <circle cx="40" cy="32" r="13" />
        <circle cx="62" cy="32" r="13" />
        <line x1="40" y1="10" x2="40" y2="14" strokeOpacity="0.5" />
        <circle cx="40" cy="8" r="1.5" fill="currentColor" strokeOpacity="0.6" />
        <line x1="18" y1="10" x2="18" y2="14" strokeOpacity="0.4" />
        <circle cx="18" cy="8" r="1.5" fill="currentColor" strokeOpacity="0.4" />
        <line x1="62" y1="10" x2="62" y2="14" strokeOpacity="0.4" />
        <circle cx="62" cy="8" r="1.5" fill="currentColor" strokeOpacity="0.4" />
      </svg>
    ),
  },
]

function OrnamentalDivider() {
  return (
    <div className="ornamental-divider">
      <span className="line" />
      <span className="diamond-group">
        <span className="diamond sm" />
        <span className="diamond lg" />
        <span className="diamond sm" />
      </span>
      <span className="line" />
    </div>
  )
}

function LegacyPage() {
  return (
    <div className="page-wrapper">
      {/* Grain overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* ─── HEADER ─── */}
      <header className="site-header">
        <div className="header-inner">
          <div className="brand-monogram">MKJ</div>
          <div className="brand-text">
            <span className="brand-name">Murali Krishna Jewellers</span>
            <span className="brand-location">Tenali, Andhra Pradesh</span>
          </div>
        </div>
      </header>

      {/* ─── HERO ─── */}
      <section className="hero-section">
        <div className="hero-bg-pattern" aria-hidden="true" />
        <div className="hero-content">
          <p className="hero-eyebrow">EST. 1996</p>
          <h1 className="hero-title">Our Legacy</h1>
          <OrnamentalDivider />
          <div className="trust-badges">
            {['28+ Years of Trust', 'Quality Craftsmanship', 'Customer Satisfaction', 'Customized Jewellery Excellence'].map((b) => (
              <span key={b} className="badge">{b}</span>
            ))}
          </div>
          <blockquote className="hero-quote">
            <span className="quote-mark open">&ldquo;</span>
            Every ornament tells a story, and for over 28 years, Murali Krishna Jewellers
            has been helping customers create memories that last a lifetime.
            <span className="quote-mark close">&rdquo;</span>
          </blockquote>
        </div>
      </section>

      {/* ─── PILLARS ─── */}
      <section className="pillars-section">
        <div className="pillars-grid">
          {[
            { icon: Star, label: 'Honesty', sub: 'Transparent pricing & genuine purity' },
            { icon: Gem, label: 'Craftsmanship', sub: 'Handcrafted with artisanal precision' },
            { icon: Award, label: 'Trust', sub: 'Three decades of family loyalty' },
          ].map(({ icon: Icon, label, sub }) => (
            <div key={label} className="pillar-card">
              <div className="pillar-icon-wrap">
                <Icon size={22} strokeWidth={1.5} />
              </div>
              <h3 className="pillar-label">{label}</h3>
              <p className="pillar-sub">{sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── CATEGORIES ─── */}
      <section className="categories-section">
        <div className="section-container">
          <h2 className="section-heading light">Our Collections</h2>
          <OrnamentalDivider />
          <div className="categories-grid">
            {CATEGORIES.map(({ id, name, desc, icon, featured }) => (
              <div key={id} className={`cat-card${featured ? ' cat-featured' : ''}${id === 'silver' ? ' cat-silver' : ''}`}>
                <div className="cat-icon">{icon}</div>
                <div>
                  <h3 className="cat-name">{name}</h3>
                  <p className="cat-desc">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HISTORY ─── */}
      <section className="history-section">
        <div className="section-container">
          <h2 className="section-heading">Our History</h2>
          <OrnamentalDivider />
          <div className="history-body">
            <div className="history-number" aria-hidden="true">28</div>
            <div className="history-text">
              <p>
                Murali Krishna Jewellers has been a trusted name in Tenali for over 28 years,
                built on a strong foundation of honesty, quality, and customer satisfaction.
                Established with the vision of offering pure gold jewellery and exceptional
                craftsmanship, our journey began as a family-oriented jewellery business dedicated
                to serving customers with transparency and care. Through the years, we have earned
                the trust of generations of families who continue to choose us for their most
                precious occasions.
              </p>
              <p>
                Over time, Murali Krishna Jewellers has grown while staying true to its core values.
                We specialize in handcrafted jewellery, customized designs, bridal collections,
                traditional ornaments, and modern creations that reflect both heritage and elegance.
                Our commitment to quality, fair pricing, and personalized service has helped us
                become one of the preferred jewellery destinations in Tenali. Today, we continue
                our legacy of creating timeless jewellery that celebrates life's special moments
                and becomes a cherished part of family traditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CONNECT ─── */}
      <section className="connect-section">
        <div className="section-container">
          <h2 className="section-heading light">Connect With Us</h2>
          <OrnamentalDivider />
          <div className="social-links">
            <a
              href="https://www.instagram.com/muralikrishnajewellers_tenali?igsh=MTdiOWd1bGFmcmo1dA=="
              target="_blank"
              rel="noopener noreferrer"
              className="social-card"
              aria-label="Instagram"
            >
              <Instagram size={28} strokeWidth={1.5} />
              <span>Instagram</span>
            </a>
            <a
              href="https://www.facebook.com/share/1D9yMBRqcq/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-card"
              aria-label="Facebook"
            >
              <Facebook size={28} strokeWidth={1.5} />
              <span>Facebook</span>
            </a>
            <a
              href="https://youtube.com/@muralikrishnajewellers?si=lsXZM4rOjF8MKLYg"
              target="_blank"
              rel="noopener noreferrer"
              className="social-card"
              aria-label="YouTube"
            >
              <Youtube size={28} strokeWidth={1.5} />
              <span>YouTube</span>
            </a>
          </div>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section className="contact-section">
        <div className="section-container">
          <h2 className="section-heading">Visit Us</h2>
          <OrnamentalDivider />
          <div className="contact-grid">
            <a href="tel:8978045155" className="contact-item">
              <div className="contact-icon">
                <Phone size={20} strokeWidth={1.5} />
              </div>
              <div>
                <span className="contact-label">Phone</span>
                <span className="contact-value">8978045155</span>
              </div>
            </a>
            <a href="mailto:mkjtenali.com@gmail.com" className="contact-item">
              <div className="contact-icon">
                <Mail size={20} strokeWidth={1.5} />
              </div>
              <div>
                <span className="contact-label">Email</span>
                <span className="contact-value">mkjtenali.com@gmail.com</span>
              </div>
            </a>
            <div className="contact-item no-link">
              <div className="contact-icon">
                <MapPin size={20} strokeWidth={1.5} />
              </div>
              <div>
                <span className="contact-label">Address</span>
                <span className="contact-value">199A/220B, Road No. 9<br />Main Road, Tenali</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="site-footer">
        <OrnamentalDivider />
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Murali Krishna Jewellers, Tenali.
          All rights reserved.
        </p>
        <p className="footer-tagline">Crafting Memories Since 1996</p>
      </footer>
    </div>
  )
}
