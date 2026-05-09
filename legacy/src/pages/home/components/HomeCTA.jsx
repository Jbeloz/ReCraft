import React from 'react';
import CountUp from '../../../components/reactbits/CountUp';
import FadeContent from '../../../components/reactbits/FadeContent';
import Button from '../../../components/common/button';

const CTA_SEC = { background: '#0d2818', padding: '5.5rem 8vw', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.1rem' };
const CTA_TTL = { fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)', fontWeight: 800, color: '#fff', margin: 0 };
const CTA_SUB = { fontSize: '0.94rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.75, margin: 0, maxWidth: '440px' };
const CTA_STATS = { display: 'flex', gap: '3.5rem', marginTop: '1.8rem', flexWrap: 'wrap', justifyContent: 'center' };
const CTA_STAT = { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.2rem' };
const CTA_STRONG = { fontSize: '1.9rem', fontWeight: 800, color: '#fff' };
const CTA_SPAN = { fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.07em' };

export default function HomeCTA() {
  return (
    <FadeContent duration={0.9} delay={0.05} threshold={0.08}>
      <section style={CTA_SEC}>
        <h2 style={CTA_TTL}>Ready to start upcycling?</h2>
        <p style={CTA_SUB}>
          Join thousands of crafters turning everyday trash into something beautiful.<br />
          Free to start. No credit card needed.
        </p>
        <Button variant="cta" size="lg">Get started free →</Button>
        <div style={CTA_STATS}>
          <div style={CTA_STAT}><strong style={CTA_STRONG}><CountUp to={12400} separator="," duration={2.5} />+</strong><span style={CTA_SPAN}>Active crafters</span></div>
          <div style={CTA_STAT}><strong style={CTA_STRONG}><CountUp to={3800} separator="," duration={2.5} />+</strong><span style={CTA_SPAN}>Blueprints shared</span></div>
          <div style={CTA_STAT}><strong style={CTA_STRONG}><CountUp to={98} duration={2} />%</strong><span style={CTA_SPAN}>Would recommend</span></div>
        </div>
      </section>
    </FadeContent>
  );
}