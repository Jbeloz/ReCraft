import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/common/button';
import Input from '../../../components/common/input';
import SocialLogin from './SocialLogin';

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

const CARD = {
  width: '480px', minWidth: '320px', padding: '3rem 3.5rem',
  display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'var(--app-surface)',
  overflowY: 'auto',
};

const LOGO = {
  fontSize: '1.5rem', fontWeight: 900, color: 'var(--app-primary)',
  textDecoration: 'none', letterSpacing: '-0.02em', marginBottom: '0.25rem',
};

const TAGLINE = { fontSize: '0.82rem', color: 'var(--app-text-muted)', margin: '0 0 2rem' };

const TABS_ROW = { display: 'flex', borderBottom: '2px solid var(--app-border)', marginBottom: '1.8rem' };

const TAB_BASE = {
  flex: 1, padding: '0.65rem 0', background: 'none', border: 'none',
  fontSize: '0.9rem', fontWeight: 600, color: 'var(--app-text-muted)', cursor: 'pointer',
  borderBottom: '2px solid transparent', marginBottom: '-2px', fontFamily: FONT,
};

const TAB_ACTIVE = { color: 'var(--app-primary)', borderBottomColor: 'var(--app-primary)' };

const FORM = { display: 'flex', flexDirection: 'column', gap: '1.1rem' };

const FORGOT_WRAP = { textAlign: 'right', marginTop: '-0.5rem' };

const FORGOT_LINK = { fontSize: '0.78rem', color: 'var(--app-text-muted)', textDecoration: 'none' };

const SWITCH_P = { textAlign: 'center', marginTop: '1.5rem', fontSize: '0.82rem', color: 'var(--app-text-muted)' };

const SWITCH_BTN = {
  background: 'none', border: 'none', color: 'var(--app-primary)', fontWeight: 700,
  cursor: 'pointer', fontSize: '0.82rem', padding: 0, fontFamily: FONT,
};

export default function AuthCard({ tab, onTabChange, form, onFormChange, onSubmit }) {
  return (
    <div style={CARD}>
      <Link to="/" style={LOGO}>ReCraft</Link>
      <p style={TAGLINE}>Turn waste into wonders</p>

      <div style={TABS_ROW}>
        <button
          style={{ ...TAB_BASE, ...(tab === 'signin' ? TAB_ACTIVE : {}) }}
          onClick={() => onTabChange('signin')}
        >Sign In</button>
        <button
          style={{ ...TAB_BASE, ...(tab === 'signup' ? TAB_ACTIVE : {}) }}
          onClick={() => onTabChange('signup')}
        >Sign Up</button>
      </div>

      <form style={FORM} onSubmit={onSubmit}>
        {tab === 'signup' && (
          <Input
            label="Full Name"
            type="text"
            placeholder="e.g. Jess Lopez"
            value={form.name}
            onChange={e => onFormChange({ ...form, name: e.target.value })}
            required
          />
        )}
        <Input
          label="Email"
          type="email"
          placeholder="you@email.com"
          value={form.email}
          onChange={e => onFormChange({ ...form, email: e.target.value })}
          required
        />
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          value={form.password}
          onChange={e => onFormChange({ ...form, password: e.target.value })}
          required
        />
        {tab === 'signup' && (
          <Input
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            value={form.confirm}
            onChange={e => onFormChange({ ...form, confirm: e.target.value })}
            required
          />
        )}
        {tab === 'signin' && (
          <div style={FORGOT_WRAP}>
            <a href="#!" style={FORGOT_LINK}>Forgot password?</a>
          </div>
        )}
        <Button type="submit" full>
          {tab === 'signin' ? 'Sign In' : 'Create Account'}
        </Button>
      </form>

      <SocialLogin />

      <p style={SWITCH_P}>
        {tab === 'signin'
          ? <><span>New to ReCraft? </span><button type="button" style={SWITCH_BTN} onClick={() => onTabChange('signup')}>Create an account</button></>
          : <><span>Already have an account? </span><button type="button" style={SWITCH_BTN} onClick={() => onTabChange('signin')}>Sign in</button></>
        }
      </p>
    </div>
  );
}
