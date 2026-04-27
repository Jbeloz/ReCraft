import React from 'react';

const FOOTER = { background: '#0d2818', borderTop: '1px solid rgba(255,255,255,0.07)', padding: '0 8vw' };
const FOOTER_TOP = { display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '2.5rem', padding: '3rem 0 2rem' };
const FOOTER_LOGO = { fontSize: '1.2rem', fontWeight: 800, color: '#52b788', display: 'block', marginBottom: '0.5rem' };
const FOOTER_BRAND_P = { fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.7, margin: 0 };
const FOOTER_COL = { display: 'flex', flexDirection: 'column', gap: '0.48rem' };
const FOOTER_H4 = { fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', margin: '0 0 0.35rem' };
const FOOTER_A = { fontSize: '0.83rem', color: 'rgba(255,255,255,0.65)', textDecoration: 'none' };
const FOOTER_BOT = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.2rem 0', borderTop: '1px solid rgba(255,255,255,0.07)', fontSize: '0.76rem', color: 'rgba(255,255,255,0.3)' };
const FOOTER_LINKS_ROW = { display: 'flex', gap: '1.2rem' };
const FOOTER_LINK_SM = { color: 'rgba(255,255,255,0.3)', fontSize: '0.76rem', textDecoration: 'none' };

export default function HomeFooter() {
  return (
    <footer style={FOOTER}>
      <div style={FOOTER_TOP}>
        <div>
          <span style={FOOTER_LOGO}>ReCraft</span>
          <p style={FOOTER_BRAND_P}>Turning everyday trash into<br />something beautiful since 2024.</p>
        </div>
        <div style={FOOTER_COL}>
          <h4 style={FOOTER_H4}>Explore</h4>
          <a href="/gallery" style={FOOTER_A}>Gallery</a>
          <a href="/blueprints" style={FOOTER_A}>Blueprints</a>
          <a href="/scan" style={FOOTER_A}>Scan Materials</a>
          <a href="/leaderboard" style={FOOTER_A}>Leaderboard</a>
        </div>
        <div style={FOOTER_COL}>
          <h4 style={FOOTER_H4}>Account</h4>
          <a href="/auth" style={FOOTER_A}>Sign Up</a>
          <a href="/auth" style={FOOTER_A}>Log In</a>
          <a href="/profile" style={FOOTER_A}>My Profile</a>
          <a href="/profile" style={FOOTER_A}>My Badges</a>
        </div>
        <div style={FOOTER_COL}>
          <h4 style={FOOTER_H4}>Legal</h4>
          <a href="/privacy" style={FOOTER_A}>Privacy Policy</a>
          <a href="/terms" style={FOOTER_A}>Terms of Service</a>
          <a href="/moderation" style={FOOTER_A}>AI Moderation</a>
          <a href="/contact" style={FOOTER_A}>Contact Us</a>
        </div>
      </div>
      <div style={FOOTER_BOT}>
        <span>© 2024 ReCraft. All rights reserved.</span>
        <div style={FOOTER_LINKS_ROW}>
          <a href="/privacy" style={FOOTER_LINK_SM}>Privacy</a>
          <a href="/terms" style={FOOTER_LINK_SM}>Terms</a>
          <a href="/cookies" style={FOOTER_LINK_SM}>Cookies</a>
        </div>
      </div>
    </footer>
  );
}