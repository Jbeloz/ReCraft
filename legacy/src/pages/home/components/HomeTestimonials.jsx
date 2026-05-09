import React from 'react';
import SectionHeader from '../../../components/common/SectionHeader';
import FadeContent from '../../../components/reactbits/FadeContent';

const TEST_SEC = { padding: '5rem 8vw', background: 'var(--app-bg-soft)' };
const TEST_GRID = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' };
const TEST_CARD = { background: 'var(--app-surface)', borderRadius: '20px', padding: '2rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', display: 'flex', flexDirection: 'column', gap: '1.2rem' };
const TEST_QUOTE = { fontSize: '0.93rem', lineHeight: 1.72, color: 'var(--app-text)', margin: 0 };
const TEST_AUTH = { display: 'flex', alignItems: 'center', gap: '0.8rem' };
const TEST_AVAT = { width: '40px', height: '40px', borderRadius: '50%', background: '#52b788', color: '#fff', fontSize: '0.78rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 };
const TEST_INFO_ST = { display: 'flex', flexDirection: 'column' };
const TEST_NAME = { fontSize: '0.88rem', fontWeight: 700, color: 'var(--app-text)' };
const TEST_META_ST = { fontSize: '0.74rem', color: 'var(--app-text-muted)' };

const TESTIMONIALS = [
  { quote: '"I had a pile of wine corks for years. Within 10 minutes I had a blueprint for a bath mat — came out amazing."', initials: 'JL', name: 'Jess L.', badge: 'Textile Tech badge', location: 'Manila' },
  { quote: '"The scan feature is wild. Just pointed at my pile of stuff and it gave me 6 project ideas instantly. Already at 800 Eco-Points."', initials: 'MR', name: 'Marco R.', badge: 'Glass Guardian badge', location: 'Cebu' },
];

export default function HomeTestimonials() {
  return (
    <FadeContent duration={0.8} delay={0.05} threshold={0.08}>
      <section style={TEST_SEC}>
        <SectionHeader label="Community Love" title="What crafters are saying" />
        <div style={TEST_GRID}>
          {TESTIMONIALS.map(testimonial => (
            <div style={TEST_CARD} key={testimonial.name}>
              <p style={TEST_QUOTE}>{testimonial.quote}</p>
              <div style={TEST_AUTH}>
                <div style={TEST_AVAT}>{testimonial.initials}</div>
                <div style={TEST_INFO_ST}>
                  <span style={TEST_NAME}>{testimonial.name}</span>
                  <span style={TEST_META_ST}>{testimonial.badge} · {testimonial.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </FadeContent>
  );
}