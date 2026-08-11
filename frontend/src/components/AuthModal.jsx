import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './AuthModal.css';

const emptyLogin = { email: '', password: '' };
const emptySignup = { name: '', email: '', company: '', role: '', password: '' };

export default function AuthModal() {
  const { authModalOpen, setAuthModalOpen, login, signup, logout, oauthLogin, user, isAuthenticated } = useAuth();
  const [mode, setMode] = useState('login');
  const [loginForm, setLoginForm] = useState(emptyLogin);
  const [signupForm, setSignupForm] = useState(emptySignup);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authModalOpen) return;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setAuthModalOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [authModalOpen, setAuthModalOpen]);

  if (!authModalOpen) return null;

  const handleLogin = async (event) => {
    event.preventDefault();
    setError('');
    try {
      await login(loginForm.email, loginForm.password);
      setLoginForm(emptyLogin);
    } catch (err) {
      setError(err.message || 'Unable to log in');
    }
  };

  const handleSignup = async (event) => {
    event.preventDefault();
    setError('');
    try {
      await signup(signupForm.name, signupForm.email, signupForm.company, signupForm.role, signupForm.password);
      setSignupForm(emptySignup);
    } catch (err) {
      setError(err.message || 'Unable to sign up');
    }
  };

  return (
    <div className="auth-modal-backdrop" onClick={() => setAuthModalOpen(false)}>
      <div className="auth-modal" onClick={(event) => event.stopPropagation()}>
        <button className="auth-modal-close" onClick={() => setAuthModalOpen(false)} aria-label="Close account panel">
          ×
        </button>

        <div className="auth-modal-head">
          <p className="t-label">Customer access</p>
          <h3 className="t-title">{isAuthenticated ? 'Your account' : mode === 'login' ? 'Welcome back' : 'Create an account'}</h3>
          <p className="auth-modal-copy">
            {isAuthenticated
              ? 'Manage your profile, saved services, and order history from one place.'
              : 'Use the same account for cart, wishlist, and order updates.'}
          </p>
        </div>

        {isAuthenticated && user ? (
          <div className="auth-modal-profile">
            <div className="auth-modal-profile-card">
              <div className="auth-modal-avatar">{user.name?.charAt(0) || 'U'}</div>
              <div>
                <h4>{user.name}</h4>
                <p>{user.email}</p>
              </div>
            </div>
            <div className="auth-modal-summary">
              <div>
                <span className="t-mono">Company</span>
                <strong>{user.company}</strong>
              </div>
              <div>
                <span className="t-mono">Role</span>
                <strong>{user.role}</strong>
              </div>
            </div>
            <button className="btn btn-secondary" onClick={logout}>Logout</button>
          </div>
        ) : (
          <>
            <div className="auth-modal-tabs">
              <button className={`auth-modal-tab ${mode === 'login' ? 'active' : ''}`} onClick={() => setMode('login')}>
                Login
              </button>
              <button className={`auth-modal-tab ${mode === 'signup' ? 'active' : ''}`} onClick={() => setMode('signup')}>
                Sign up
              </button>
            </div>

            <div className="auth-modal-socials">
              <button type="button" className="btn btn-ghost" onClick={() => oauthLogin('google')}>
                Continue with Google
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => oauthLogin('github')}>
                Continue with GitHub
              </button>
            </div>

            {error ? <div className="auth-modal-error">{error}</div> : null}

            {mode === 'login' ? (
              <form className="auth-modal-form" onSubmit={handleLogin}>
                <label>
                  <span>Email</span>
                  <input type="email" value={loginForm.email} onChange={(event) => setLoginForm((prev) => ({ ...prev, email: event.target.value }))} required />
                </label>
                <label>
                  <span>Password</span>
                  <input type="password" value={loginForm.password} onChange={(event) => setLoginForm((prev) => ({ ...prev, password: event.target.value }))} required />
                </label>
                <button className="btn btn-primary" type="submit">Log in</button>
              </form>
            ) : (
              <form className="auth-modal-form" onSubmit={handleSignup}>
                <label>
                  <span>Name</span>
                  <input value={signupForm.name} onChange={(event) => setSignupForm((prev) => ({ ...prev, name: event.target.value }))} required />
                </label>
                <label>
                  <span>Email</span>
                  <input type="email" value={signupForm.email} onChange={(event) => setSignupForm((prev) => ({ ...prev, email: event.target.value }))} required />
                </label>
                <label>
                  <span>Password</span>
                  <input type="password" value={signupForm.password} onChange={(event) => setSignupForm((prev) => ({ ...prev, password: event.target.value }))} required />
                </label>
                <label>
                  <span>Company</span>
                  <input value={signupForm.company} onChange={(event) => setSignupForm((prev) => ({ ...prev, company: event.target.value }))} />
                </label>
                <label>
                  <span>Role</span>
                  <input value={signupForm.role} onChange={(event) => setSignupForm((prev) => ({ ...prev, role: event.target.value }))} />
                </label>
                <button className="btn btn-accent" type="submit">Create account</button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}
