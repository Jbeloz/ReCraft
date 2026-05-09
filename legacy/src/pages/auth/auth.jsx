import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import PageShell from '../../components/layout/PageShell';
import AuthCard from './components/AuthCard';
import AuthPanel from './components/AuthPanel';

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
const WRAP = { height: 'calc(100vh - 58px)', display: 'flex', fontFamily: FONT, overflow: 'hidden' };

function Auth() {
  const [tab, setTab] = useState('signin');
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const { login, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) navigate('/');
  }, [user, navigate]);

  function handleSubmit(e) {
    e.preventDefault();
    const name = tab === 'signup' ? form.name || 'Maker' : form.email.split('@')[0];
    login({ name, email: form.email });
    navigate('/');
  }

  return (
    <PageShell style={{ minHeight: 'calc(100vh - 58px)' }}>
      <div style={WRAP}>
        <AuthCard
          tab={tab}
          onTabChange={setTab}
          form={form}
          onFormChange={setForm}
          onSubmit={handleSubmit}
        />
        <AuthPanel />
      </div>
    </PageShell>
  );
}

export default Auth;
