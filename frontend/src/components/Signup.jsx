import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { useNavigate } from 'react-router-dom';

const Signup = ({ setRole }) => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student' });
  const [error, setError] = useState('');
  const [focusedField, setFocusedField] = useState('');
  const [buttonHovered, setButtonHovered] = useState(false);
  const [fadeIn, setFadeIn] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    setFadeIn(true);
  }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/auth/register', form);

      const res = await api.post('/auth/login', { email: form.email, password: form.password });

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);
      setRole(res.data.role);

      if (res.data.role === 'teacher') navigate('/teacher');
      else navigate('/student');
    } catch (err) {
      setError(err.response?.data?.error || 'Signup failed');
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
    select: {
      width: '100%',
      padding: '14px 16px',
      borderRadius: 10,
      border: '1.7px solid #ddd',
      fontSize: 17,
      outline: 'none',
      cursor: 'pointer',
      color: '#333',
      backgroundColor: '#fff',
      transition: 'border-color 0.35s ease, box-shadow 0.35s ease',
      boxSizing: 'border-box',
    },
    selectFocus: {
      borderColor: '#007bff',
      boxShadow: '0 0 8px rgba(0, 123, 255, 0.45)',
    },
    button: {
      width: '100%',
      padding: 16,
      borderRadius: 12,
      border: 'none',
      backgroundImage: 'linear-gradient(135deg, #0066ff 0%, #0050cc 100%)',
      color: '#fff',
      fontSize: 20,
      fontWeight: '800',
      cursor: 'pointer',
      transition: 'background-image 0.4s ease, box-shadow 0.4s ease',
      userSelect: 'none',
      boxShadow: '0 6px 18px rgba(0,102,255,0.5)',
      marginTop: 8,
    },
    buttonHover: {
      backgroundImage: 'linear-gradient(135deg, #004bb5 0%, #003d80 100%)',
      boxShadow: '0 8px 24px rgba(0,77,128,0.75)',
    },
    signupText: {
      marginTop: 28,
      fontSize: 16,
      color: '#444',
    },
    error: {
      marginTop: 20,
      color: 'crimson',
      fontWeight: '700',
      fontSize: 15,
      userSelect: 'text',
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Signup</h2>
        <form onSubmit={handleSubmit} noValidate>
          <div style={styles.inputWrapper}>
            <span style={styles.inputIcon} aria-hidden="true">👤</span>
            <input
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              required
              style={{
                ...styles.input,
                ...(focusedField === 'name' ? styles.inputFocus : {}),
              }}
              onFocus={() => setFocusedField('name')}
              onBlur={() => setFocusedField('')}
              aria-label="Name"
            />
          </div>
          <div style={styles.inputWrapper}>
            <span style={styles.inputIcon} aria-hidden="true">📧</span>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
              style={{
                ...styles.input,
                ...(focusedField === 'email' ? styles.inputFocus : {}),
              }}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField('')}
              aria-label="Email"
            />
          </div>
          <div style={styles.inputWrapper}>
            <span style={styles.inputIcon} aria-hidden="true">🔒</span>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
              style={{
                ...styles.input,
                ...(focusedField === 'password' ? styles.inputFocus : {}),
              }}
              onFocus={() => setFocusedField('password')}
              onBlur={() => setFocusedField('')}
              aria-label="Password"
            />
          </div>
          <div style={styles.inputWrapper}>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              style={{
                ...styles.select,
                ...(focusedField === 'role' ? styles.selectFocus : {}),
              }}
              onFocus={() => setFocusedField('role')}
              onBlur={() => setFocusedField('')}
              aria-label="Role"
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>
          </div>
          <button
            type="submit"
            style={{
              ...styles.button,
              ...(buttonHovered ? styles.buttonHover : {}),
            }}
            onMouseEnter={() => setButtonHovered(true)}
            onMouseLeave={() => setButtonHovered(false)}
            aria-label="Sign up"
          >
            Signup
          </button>
          {error && <p style={styles.error}>{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default Signup;
