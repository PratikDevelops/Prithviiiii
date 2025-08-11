import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { useNavigate, Link } from 'react-router-dom';

const Login = ({ setRole }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [buttonHovered, setButtonHovered] = useState(false);
  const [fadeIn, setFadeIn] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    // Trigger fade-in effect on mount
    setFadeIn(true);
  }, []);

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);
      setRole(res.data.role);

      if (res.data.role === 'teacher') navigate('/teacher');
      else navigate('/student');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  const styles = {
    page: {
      height: '100vh',
      width: '100vw',
      backgroundColor: '#fff',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      padding: 20,
      boxSizing: 'border-box',
      overflow: 'auto',
    },
    card: {
      width: '100%',
      maxWidth: 420,
      backgroundColor: '#fff',
      borderRadius: 12,
      boxShadow: '0 12px 30px rgba(0,0,0,0.12)',
      padding: '48px 40px 40px',
      boxSizing: 'border-box',
      textAlign: 'center',
      opacity: fadeIn ? 1 : 0,
      transform: fadeIn ? 'translateY(0)' : 'translateY(15px)',
      transition: 'opacity 0.6s ease, transform 0.6s ease',
      userSelect: 'none',
    },
    title: {
      marginBottom: 32,
      fontSize: 30,
      fontWeight: '800',
      color: '#222',
      letterSpacing: '0.02em',
    },
    inputWrapper: {
      position: 'relative',
      marginBottom: 22,
      textAlign: 'left',
    },
    inputIcon: {
      position: 'absolute',
      top: '50%',
      left: 14,
      transform: 'translateY(-50%)',
      fontSize: 20,
      color: '#888',
      pointerEvents: 'none',
      userSelect: 'none',
    },
    input: {
      width: '100%',
      padding: '14px 14px 14px 44px',
      borderRadius: 10,
      border: '1.7px solid #ddd',
      fontSize: 17,
      transition: 'border-color 0.35s ease, box-shadow 0.35s ease',
      outline: 'none',
      boxSizing: 'border-box',
      color: '#333',               // text color
      backgroundColor: '#fff',     // white background
    },
    inputFocus: {
      borderColor: '#007bff',
      boxShadow: '0 0 8px rgba(0, 123, 255, 0.45)',
    },
    showPassToggle: {
      position: 'absolute',
      top: '50%',
      right: 14,
      transform: 'translateY(-50%)',
      background: 'none',
      border: 'none',
      fontSize: 14,
      color: '#007bff',
      cursor: 'pointer',
      userSelect: 'none',
      padding: 0,
      fontWeight: '600',
    },
    button: {
      width: '100%',
      padding: 16,
      borderRadius: 12,
      border: 'none',
      backgroundImage:
        'linear-gradient(135deg, #0066ff 0%, #0050cc 100%)',
      color: '#fff',
      fontSize: 20,
      fontWeight: '800',
      cursor: 'pointer',
      transition: 'background-image 0.4s ease, box-shadow 0.4s ease',
      userSelect: 'none',
      boxShadow: '0 6px 18px rgba(0,102,255,0.5)',
    },
    buttonHover: {
      backgroundImage:
        'linear-gradient(135deg, #004bb5 0%, #003d80 100%)',
      boxShadow: '0 8px 24px rgba(0,77,128,0.75)',
    },
    signupText: {
      marginTop: 28,
      fontSize: 16,
      color: '#444',
    },
    link: {
      color: '#007bff',
      textDecoration: 'underline',
      cursor: 'pointer',
      fontWeight: '600',
    },
    error: {
      marginTop: 20,
      color: 'crimson',
      fontWeight: '700',
      fontSize: 15,
      userSelect: 'text',
    },
    // Responsive tweak (optional)
    '@media (max-width: 480px)': {
      card: {
        padding: '32px 24px 32px',
      },
      title: {
        fontSize: 26,
      },
      input: {
        fontSize: 16,
        padding: '12px 12px 12px 42px',
      },
      button: {
        fontSize: 18,
        padding: 14,
      },
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Login</h2>
        <form onSubmit={handleSubmit} noValidate>
          <div style={styles.inputWrapper}>
            <span style={styles.inputIcon} aria-hidden="true">📧</span>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              style={{
                ...styles.input,
                ...(emailFocused ? styles.inputFocus : {}),
              }}
              onFocus={() => setEmailFocused(true)}
              onBlur={() => setEmailFocused(false)}
              aria-label="Email"
            />
          </div>
          <div style={styles.inputWrapper}>
            <span style={styles.inputIcon} aria-hidden="true">🔒</span>
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              style={{
                ...styles.input,
                ...(passwordFocused ? styles.inputFocus : {}),
              }}
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
              aria-label="Password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={styles.showPassToggle}
              tabIndex={-1}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          <button
            type="submit"
            style={{
              ...styles.button,
              ...(buttonHovered ? styles.buttonHover : {}),
            }}
            onMouseEnter={() => setButtonHovered(true)}
            onMouseLeave={() => setButtonHovered(false)}
            aria-label="Log in"
          >
            Login
          </button>
        </form>
        <p style={styles.signupText}>
          Don't have an account?{' '}
          <Link to="/signup" style={styles.link}>
            Signup here
          </Link>
        </p>
        {error && <p style={styles.error}>{error}</p>}
      </div>
    </div>
  );
};

export default Login;
