import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Serif+Display&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: #0f0f0f;
  }

  .page {
    display: flex;
    height: 100vh;
    width: 100vw;
    overflow: hidden;
  }

  /* LEFT PANEL */
  .left {
    flex: 1;
    background: #111111;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 48px;
    overflow: hidden;
  }

  .left::before {
    content: '';
    position: absolute;
    width: 520px;
    height: 520px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255,75,43,0.12) 0%, transparent 70%);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }

  .left::after {
    content: '';
    position: absolute;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    border: 1.5px solid rgba(255,255,255,0.06);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }

  .circle-outline {
    position: absolute;
    width: 480px;
    height: 480px;
    border-radius: 50%;
    border: 1px solid rgba(255,255,255,0.04);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }

  .left-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    z-index: 2;
  }

  .left-logo-icon {
    width: 32px;
    height: 32px;
    background: linear-gradient(135deg, #ff4b2b, #ff8c42);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .left-logo-icon svg {
    width: 18px;
    height: 18px;
    fill: white;
  }

  .left-logo-text {
    font-size: 20px;
    font-weight: 600;
    color: #ffffff;
    letter-spacing: -0.3px;
  }

  .left-hero {
    z-index: 2;
    position: relative;
  }

  .left-tag {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 100px;
    padding: 6px 14px;
    font-size: 12px;
    color: rgba(255,255,255,0.5);
    margin-bottom: 24px;
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }

  .left-tag span {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #ff4b2b;
    display: inline-block;
  }

  .left-title {
    font-family: 'DM Serif Display', serif;
    font-size: 54px;
    line-height: 1.1;
    color: #ffffff;
    margin-bottom: 20px;
    letter-spacing: -1px;
  }

  .left-title em {
    font-style: normal;
    background: linear-gradient(135deg, #ff4b2b 0%, #ff8c42 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .left-sub {
    font-size: 15px;
    color: rgba(255,255,255,0.4);
    line-height: 1.6;
    max-width: 340px;
    font-weight: 300;
  }

  .phone-mockup {
    position: absolute;
    bottom: -20px;
    right: -40px;
    width: 200px;
    opacity: 0.85;
    z-index: 3;
  }

  .phone-card {
    background: #1c1c1e;
    border-radius: 28px;
    padding: 20px;
    border: 1px solid rgba(255,255,255,0.07);
    box-shadow: 0 40px 80px rgba(0,0,0,0.6);
  }

  .phone-balance {
    font-size: 28px;
    font-weight: 600;
    color: #fff;
    margin-bottom: 4px;
    letter-spacing: -0.5px;
  }

  .phone-label {
    font-size: 11px;
    color: rgba(255,255,255,0.3);
    text-transform: uppercase;
    letter-spacing: 0.8px;
    margin-bottom: 16px;
  }

  .bars {
    display: flex;
    align-items: flex-end;
    gap: 5px;
    height: 52px;
  }

  .bar {
    flex: 1;
    border-radius: 4px;
    background: rgba(255,75,43,0.3);
  }

  .bar.active {
    background: linear-gradient(to top, #ff4b2b, #ff8c42);
  }

  .left-footer {
    z-index: 2;
    display: flex;
    gap: 24px;
  }

  .stat {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .stat-num {
    font-size: 22px;
    font-weight: 600;
    color: #fff;
    letter-spacing: -0.5px;
  }

  .stat-label {
    font-size: 12px;
    color: rgba(255,255,255,0.3);
    text-transform: uppercase;
    letter-spacing: 0.6px;
  }

  /* RIGHT PANEL */
  .right {
    width: 480px;
    background: #ffffff;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 60px 52px;
    position: relative;
  }

  .right-top {
    position: absolute;
    top: 40px;
    right: 48px;
    font-size: 13px;
    color: #94a3b8;
    font-weight: 400;
  }

  .right-top a {
    color: #ff4b2b;
    font-weight: 600;
    text-decoration: none;
    margin-left: 4px;
  }

  .right-title {
    font-family: 'DM Serif Display', serif;
    font-size: 38px;
    color: #0f172a;
    margin-bottom: 8px;
    letter-spacing: -0.5px;
  }

  .right-sub {
    font-size: 14px;
    color: #94a3b8;
    margin-bottom: 40px;
    font-weight: 400;
  }

  .form-group {
    margin-bottom: 20px;
  }

  .form-label {
    display: block;
    font-size: 12px;
    font-weight: 600;
    color: #475569;
    margin-bottom: 8px;
    text-transform: uppercase;
    letter-spacing: 0.6px;
  }

  .input-wrap {
    position: relative;
  }

  .form-input {
    width: 100%;
    padding: 14px 18px;
    font-size: 14px;
    font-family: 'DM Sans', sans-serif;
    border: 1.5px solid #e2e8f0;
    border-radius: 12px;
    outline: none;
    transition: all 0.2s ease;
    color: #0f172a;
    background: #f8fafc;
    font-weight: 400;
  }

  .form-input::placeholder {
    color: #cbd5e1;
  }

  .form-input:focus {
    border-color: #ff4b2b;
    background: #ffffff;
    box-shadow: 0 0 0 4px rgba(255,75,43,0.08);
  }

  .form-input.has-right {
    padding-right: 52px;
  }

  .input-icon {
    position: absolute;
    right: 16px;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    cursor: pointer;
    color: #94a3b8;
    display: flex;
    align-items: center;
    transition: color 0.2s;
    padding: 0;
  }

  .input-icon:hover { color: #ff4b2b; }

  .forgot {
    text-align: right;
    margin-top: 8px;
  }

  .forgot a {
    font-size: 12px;
    color: #94a3b8;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.2s;
  }

  .forgot a:hover { color: #ff4b2b; }

  .btn-submit {
    width: 100%;
    padding: 15px;
    background: linear-gradient(135deg, #ff4b2b, #ff8c42);
    color: white;
    border: none;
    border-radius: 12px;
    font-size: 15px;
    font-weight: 600;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: all 0.25s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    letter-spacing: 0.2px;
    margin-top: 8px;
    margin-bottom: 28px;
    box-shadow: 0 8px 24px rgba(255,75,43,0.25);
  }

  .btn-submit:hover {
    transform: translateY(-1px);
    box-shadow: 0 12px 32px rgba(255,75,43,0.35);
  }

  .btn-submit:active { transform: translateY(0); }

  .divider {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 28px;
  }

  .divider-line {
    flex: 1;
    height: 1px;
    background: #e2e8f0;
  }

  .divider-text {
    font-size: 12px;
    color: #cbd5e1;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .social-btns {
    display: flex;
    gap: 12px;
    margin-bottom: 36px;
  }

  .social-btn {
    flex: 1;
    padding: 12px;
    background: #f8fafc;
    border: 1.5px solid #e2e8f0;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    font-size: 13px;
    font-weight: 500;
    font-family: 'DM Sans', sans-serif;
    color: #475569;
    cursor: pointer;
    transition: all 0.2s;
  }

  .social-btn:hover {
    border-color: #cbd5e1;
    background: #ffffff;
    box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  }

  .signup-row {
    text-align: center;
    font-size: 13px;
    color: #94a3b8;
  }

  .signup-row a {
    color: #ff4b2b;
    font-weight: 600;
    text-decoration: none;
    margin-left: 4px;
  }

  .signup-row a:hover { text-decoration: underline; }

  @media (max-width: 900px) {
    .left { display: none; }
    .right { width: 100%; }
  }
`;

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Login submitted:', { username, password });
    };

    const barHeights = [28, 42, 22, 52, 35, 48, 30, 44, 38];

    return (
        <>
            <style>{styles}</style>
            <div className="page">
                {/* LEFT PANEL */}
                <div className="left">
                    <div className="circle-outline" />

                    <div className="left-logo">
                        <div className="left-logo-icon">
                            <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" /></svg>
                        </div>
                        <span className="left-logo-text">Payoneer</span>
                    </div>

                    <div className="left-hero">
                        <div className="left-tag"><span />Global Payments</div>
                        <div className="left-title">Manage<br /><em>your money</em><br />simply.</div>
                        <div className="left-sub">Online payment solutions for freelancers, businesses, and professionals worldwide.</div>
                    </div>

                    {/* Phone Mockup */}
                    <div style={{ position: 'absolute', bottom: 110, right: 48, zIndex: 3 }}>
                        <div className="phone-card">
                            <div className="phone-label">Total Balance</div>
                            <div className="phone-balance">$897.00</div>
                            <div className="bars">
                                {barHeights.map((h, i) => (
                                    <div key={i} className={`bar${i === 3 || i === 5 ? ' active' : ''}`} style={{ height: h }} />
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="left-footer">
                        <div className="stat"><div className="stat-num">200+</div><div className="stat-label">Countries</div></div>
                        <div className="stat"><div className="stat-num">$5B+</div><div className="stat-label">Processed</div></div>
                        <div className="stat"><div className="stat-num">4M+</div><div className="stat-label">Users</div></div>
                    </div>
                </div>

                {/* RIGHT PANEL */}
                <div className="right">
                    <div className="right-top">
                        No account?<a href="#" onClick={(e) => { e.preventDefault(); console.log('sign up'); }}>Sign Up</a>
                    </div>

                    <div className="right-title">Welcome back.</div>
                    <div className="right-sub">Please login to your account to continue.</div>

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Username</label>
                            <div className="input-wrap">
                                <input
                                    className="form-input"
                                    type="text"
                                    placeholder="Enter your username"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <div className="input-wrap">
                                <input
                                    className={`form-input has-right`}
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                                <button className="input-icon" type="button" onClick={() => setShowPassword(!showPassword)}>
                                    {showPassword ? (
                                        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
                                            <line x1="1" y1="1" x2="23" y2="23" />
                                        </svg>
                                    ) : (
                                        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                            <circle cx="12" cy="12" r="3" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                            <div className="forgot">
                                <a href="#" onClick={(e) => { e.preventDefault(); console.log('forgot password'); }}>Forgot Password?</a>
                            </div>
                        </div>

                        <button className="btn-submit" type="submit">
                            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                            Sign In
                        </button>
                    </form>

                    <div className="divider">
                        <div className="divider-line" />
                        <span className="divider-text">or continue with</span>
                        <div className="divider-line" />
                    </div>

                    <div className="social-btns">
                        <button className="social-btn">
                            <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
                            Google
                        </button>
                        <button className="social-btn">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                            Facebook
                        </button>
                    </div>

                    <div className="signup-row">
                        Don't have an account?
                        <a href="#" onClick={(e) => { e.preventDefault(); console.log('sign up'); }}>Create one</a>
                    </div>
                </div>
            </div>
        </>
    );
}