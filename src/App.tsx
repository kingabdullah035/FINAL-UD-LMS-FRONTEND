import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { logout, me } from './lib/auth';

export default function App() {
  const nav = useNavigate();
  const [email, setEmail] = useState<string|undefined>(undefined);

  useEffect(() => {
    (async () => {
      try {
        const res = await me();
        setEmail(res.authenticated ? res.email : undefined);
      } catch {
        setEmail(undefined);
      }
    })();
  }, []);

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">UD LMS Starter</div>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
        </nav>
        <div className="auth">
          {email ? (
            <>
              <span className="who">{email}</span>
              <button onClick={async () => { await logout(); setEmail(undefined); nav('/'); }}>Logout</button>
            </>
          ) : (
            <Link to="/auth"><button>Login</button></Link>
          )}
        </div>
      </header>
      <main><Outlet /></main>
    </div>
  );
}
