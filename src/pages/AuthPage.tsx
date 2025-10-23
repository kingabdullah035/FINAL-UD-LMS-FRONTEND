import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { login, signup } from '../lib/auth';

export default function AuthPage() {
  const nav = useNavigate();
  const loc = useLocation() as any;
  const returnTo = loc.state?.from ?? '/';

  const [mode, setMode] = useState<'login'|'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg('');
    try {
      if (mode === 'login') {
        const res = await login(email, password);
        if (res?.ok || res?.status === 'ok' || true) nav(returnTo, { replace: true });
      } else {
        const res = await signup(email, password);
        if (res?.needsEmailConfirm) {
          setMsg('Check your email to confirm your account.');
        } else {
          setMsg('Account created. You can now log in.');
        }
      }
    } catch (err: any) {
      setMsg(err?.response?.data?.error ?? err?.message ?? 'Something went wrong');
    }
  }

  return (
    <section className="wrap" style={{ maxWidth: 420 }}>
      <h2>{mode === 'login' ? 'Login' : 'Create Account'}</h2>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button onClick={() => setMode('login')}>Login</button>
        <button onClick={() => setMode('signup')}>Sign up</button>
      </div>

      <form onSubmit={submit} className="form">
        <label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required /></label>
        <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required /></label>
        <button type="submit">{mode === 'login' ? 'Login' : 'Create account'}</button>
        {msg && <p style={{ marginTop: 10 }}>{msg}</p>}
      </form>
    </section>
  );
}
