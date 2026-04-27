import React from 'react';
import Button from '../../../components/common/button';

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

const DIVIDER_WRAP = {
  display: 'flex', alignItems: 'center', gap: '0.75rem',
  margin: '1.4rem 0 1rem', color: 'var(--app-text-muted)', fontSize: '0.78rem',
  fontFamily: FONT,
};

const DIVIDER_LINE = { flex: 1, height: '1px', background: 'var(--app-border)' };

export default function SocialLogin() {
  return (
    <>
      <div style={DIVIDER_WRAP}>
        <div style={DIVIDER_LINE} />
        <span>or continue with</span>
        <div style={DIVIDER_LINE} />
      </div>

      <Button variant="outline" full>
        <svg width="18" height="18" viewBox="0 0 48 48" style={{ flexShrink: 0 }}>
          <path fill="#4285F4" d="M47.5 24.6c0-1.6-.1-3.1-.4-4.6H24v8.7h13.2c-.6 3-2.3 5.5-4.9 7.2v6h7.9c4.6-4.3 7.3-10.6 7.3-17.3z"/>
          <path fill="#34A853" d="M24 48c6.5 0 12-2.2 16-5.8l-7.9-6c-2.2 1.5-5 2.3-8.1 2.3-6.2 0-11.5-4.2-13.4-9.9H2.5v6.2C6.5 42.5 14.7 48 24 48z"/>
          <path fill="#FBBC05" d="M10.6 28.6A14.8 14.8 0 0 1 10 24c0-1.6.3-3.1.6-4.6v-6.2H2.5A23.9 23.9 0 0 0 0 24c0 3.9.9 7.5 2.5 10.8l8.1-6.2z"/>
          <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.9 2.2 30.4 0 24 0 14.7 0 6.5 5.5 2.5 13.2l8.1 6.2C12.5 13.7 17.8 9.5 24 9.5z"/>
        </svg>
        Continue with Google
      </Button>
    </>
  );
}
