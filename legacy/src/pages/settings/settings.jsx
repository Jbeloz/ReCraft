import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageShell from '../../components/layout/PageShell';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { motion } from 'motion/react';

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

const NAV = {
  display: 'flex', alignItems: 'center', gap: '0.5rem',
  padding: '1rem 8vw', fontSize: '0.8rem', fontFamily: FONT,
  background: 'var(--app-surface, #fff)', borderBottom: '1px solid var(--app-border, rgba(0,0,0,0.06))',
};
const NAV_LINK = { color: 'var(--app-link, #2d6a4f)', textDecoration: 'none', fontWeight: 500 };
const NAV_SEP = { color: 'var(--app-muted, #9ca3af)' };
const NAV_CURR = { color: 'var(--app-text, #1b1b1b)', fontWeight: 600 };

const PAGE = { padding: '2.5rem 8vw 5rem', maxWidth: '760px', margin: '0 auto', fontFamily: FONT };
const PAGE_TITLE = { fontSize: '1.8rem', fontWeight: 900, color: 'var(--app-text, #1a2e22)', margin: '0 0 0.4rem' };
const PAGE_SUB = { fontSize: '0.9rem', color: 'var(--app-muted, #6b7280)', margin: '0 0 2.5rem' };

const SECTION = { marginBottom: '2.2rem' };
const SECTION_LABEL = {
  fontSize: '0.68rem', fontWeight: 800, color: 'var(--app-muted, #9ca3af)',
  textTransform: 'uppercase', letterSpacing: '0.1em',
  margin: '0 0 0.85rem',
};

const CARD = {
  background: 'var(--app-surface, #fff)', borderRadius: '16px',
  border: '1px solid var(--app-border, #e5e7eb)',
  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
  overflow: 'hidden',
};

const ROW = {
  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  padding: '1rem 1.25rem',
  borderBottom: '1px solid var(--app-border, #f3f4f6)',
};
const ROW_LAST = { borderBottom: 'none' };

const ROW_LEFT = { display: 'flex', flexDirection: 'column', gap: '2px' };
const ROW_TITLE = { fontSize: '0.88rem', fontWeight: 600, color: 'var(--app-text, #1b1b1b)', margin: 0 };
const ROW_HINT = { fontSize: '0.76rem', color: 'var(--app-muted, #9ca3af)', margin: 0 };

const INPUT = {
  border: '1.5px solid var(--app-border, #e5e7eb)', borderRadius: '8px',
  padding: '0.4rem 0.75rem', fontSize: '0.85rem',
  color: 'var(--app-text, #1b1b1b)', background: 'var(--app-surface-soft, #f9fafb)', fontFamily: FONT,
  width: '200px',
};

function Toggle({ value, onChange }) {
  return (
    <button
      onClick={() => onChange(!value)}
      style={{
        width: '44px', height: '24px', borderRadius: '999px',
        background: value ? 'var(--app-primary, #2d6a4f)' : 'var(--app-border, #d1d5db)',
        border: 'none', cursor: 'pointer', position: 'relative',
        transition: 'background 0.2s', flexShrink: 0,
      }}
    >
      <motion.div
        style={{
          position: 'absolute', top: '3px',
          width: '18px', height: '18px',
          borderRadius: '50%', background: '#fff',
          boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        }}
        animate={{ left: value ? '23px' : '3px' }}
        transition={{ type: 'spring', stiffness: 500, damping: 35 }}
      />
    </button>
  );
}

export default function Settings() {
  const { user } = useAuth();
  const { themes, themeId, setTheme } = useTheme();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [notifBlue, setNotifBlue] = useState(true);
  const [notifComment, setNotifComment] = useState(true);
  const [notifNews, setNotifNews] = useState(false);
  const [saved, setSaved] = useState(false);

  const isDarkMode = useMemo(() => themeId === 'dark' || themeId === 'midnight', [themeId]);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  }

  function toggleDarkMode(next) {
    if (next) {
      setTheme('dark');
      return;
    }
    if (themeId === 'dark' || themeId === 'midnight') {
      setTheme('light');
    }
  }

  return (
    <PageShell>
      <nav style={NAV}>
        <Link to="/" style={NAV_LINK}>Home</Link>
        <span style={NAV_SEP}>›</span>
        <Link to="/profile" style={NAV_LINK}>Profile</Link>
        <span style={NAV_SEP}>›</span>
        <span style={NAV_CURR}>Settings</span>
      </nav>

      <div style={PAGE}>
        <h1 style={PAGE_TITLE}>Settings</h1>
        <p style={PAGE_SUB}>Manage your account, appearance, and notification preferences.</p>

        <section style={SECTION}>
          <p style={SECTION_LABEL}>Account</p>
          <div style={CARD}>
            <div style={ROW}>
              <div style={ROW_LEFT}>
                <p style={ROW_TITLE}>Display Name</p>
                <p style={ROW_HINT}>Shown on your profile and posts</p>
              </div>
              <input style={INPUT} value={name} onChange={e => setName(e.target.value)} placeholder="Your name" />
            </div>
            <div style={ROW}>
              <div style={ROW_LEFT}>
                <p style={ROW_TITLE}>Email Address</p>
                <p style={ROW_HINT}>Used for sign-in and notifications</p>
              </div>
              <input style={INPUT} value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" type="email" />
            </div>
            <div style={{ ...ROW, ...ROW_LAST }}>
              <div style={ROW_LEFT}>
                <p style={ROW_TITLE}>Password</p>
                <p style={ROW_HINT}>Change your account password</p>
              </div>
              <button style={{ ...INPUT, width: 'auto', cursor: 'pointer', color: 'var(--app-primary, #2d6a4f)', fontWeight: 600 }}>
                Change Password
              </button>
            </div>
          </div>
        </section>

        <section style={SECTION}>
          <p style={SECTION_LABEL}>Appearance</p>
          <div style={CARD}>
            <div style={{ ...ROW }}>
              <div style={ROW_LEFT}>
                <p style={ROW_TITLE}>Dark Mode</p>
                <p style={ROW_HINT}>Quick toggle for night-friendly viewing</p>
              </div>
              <Toggle value={isDarkMode} onChange={toggleDarkMode} />
            </div>

            <div style={{ padding: '1.25rem' }}>
              <p style={{ ...ROW_TITLE, marginBottom: '0.3rem' }}>Theme</p>
              <p style={{ ...ROW_HINT, marginBottom: '1rem' }}>Applied instantly across all pages and saved automatically.</p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                {themes.map(t => (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id)}
                    style={{
                      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
                      background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                    }}
                  >
                    <div style={{
                      width: '56px', height: '38px', borderRadius: '8px',
                      background: t.vars['--app-bg'],
                      border: themeId === t.id ? `2.5px solid ${t.vars['--app-primary']}` : '2px solid var(--app-border, #e5e7eb)',
                      position: 'relative', overflow: 'hidden',
                      boxShadow: themeId === t.id ? `0 0 0 3px ${t.vars['--app-primary']}22` : 'none',
                      transition: 'border 0.15s, box-shadow 0.15s',
                    }}>
                      <div style={{ position: 'absolute', bottom: '6px', left: '6px', right: '6px', height: '5px', borderRadius: '3px', background: t.vars['--app-primary'], opacity: 0.78 }} />
                      <div style={{ position: 'absolute', top: '6px', left: '6px', width: '18px', height: '4px', borderRadius: '2px', background: t.vars['--app-accent'], opacity: 0.58 }} />
                      {themeId === t.id && (
                        <div style={{ position: 'absolute', top: '3px', right: '4px', fontSize: '0.62rem', color: t.vars['--app-primary'], fontWeight: 800 }}>✓</div>
                      )}
                    </div>
                    <span style={{ fontSize: '0.72rem', fontWeight: themeId === t.id ? 700 : 500, color: themeId === t.id ? 'var(--app-text, #1b1b1b)' : 'var(--app-muted, #6b7280)', fontFamily: FONT }}>
                      {t.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section style={SECTION}>
          <p style={SECTION_LABEL}>Notifications</p>
          <div style={CARD}>
            <div style={ROW}>
              <div style={ROW_LEFT}>
                <p style={ROW_TITLE}>Blueprint Updates</p>
                <p style={ROW_HINT}>Get notified when new blueprints match your materials</p>
              </div>
              <Toggle value={notifBlue} onChange={setNotifBlue} />
            </div>
            <div style={ROW}>
              <div style={ROW_LEFT}>
                <p style={ROW_TITLE}>Comments & Replies</p>
                <p style={ROW_HINT}>Notifications when someone replies to your posts</p>
              </div>
              <Toggle value={notifComment} onChange={setNotifComment} />
            </div>
            <div style={{ ...ROW, ...ROW_LAST }}>
              <div style={ROW_LEFT}>
                <p style={ROW_TITLE}>Newsletter</p>
                <p style={ROW_HINT}>Weekly upcycling tips and featured projects</p>
              </div>
              <Toggle value={notifNews} onChange={setNotifNews} />
            </div>
          </div>
        </section>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={handleSave}
            style={{
              background: 'var(--app-primary, #2d6a4f)', color: 'var(--app-on-primary, #fff)', border: 'none',
              borderRadius: '10px', padding: '0.65rem 2rem',
              fontSize: '0.9rem', fontWeight: 700, cursor: 'pointer',
              fontFamily: FONT,
            }}
          >
            Save Changes
          </button>
          {saved && (
            <motion.span
              style={{ fontSize: '0.85rem', color: 'var(--app-primary, #2d6a4f)', fontWeight: 600 }}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              ✓ Changes saved
            </motion.span>
          )}
        </div>
      </div>
    </PageShell>
  );
}
