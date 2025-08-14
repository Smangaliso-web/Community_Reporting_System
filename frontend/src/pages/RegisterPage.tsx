import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaLock, FaPhone, FaUserPlus } from 'react-icons/fa';
import Particles from '@tsparticles/react';
import { loadAll } from '@tsparticles/all';
import type { Engine } from '@tsparticles/engine';

import '../styles/RegisterPage.css';

const RegisterPage: React.FC = () => {
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [cellNumber, setCellNumber] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [cellNumberError, setCellNumberError] = useState('');

  const particlesInit = async (main: Engine) => {
    await loadAll(main);
  };

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let valid = true;

    if (!validateEmail(email)) {
      setEmailError('Invalid email format');
      valid = false;
    } else {
      setEmailError('');
    }

    if (cellNumber.length !== 10 || !/^\d{10}$/.test(cellNumber)) {
      setCellNumberError('Cell Number must be exactly 10 digits');
      valid = false;
    } else {
      setCellNumberError('');
    }

    if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      valid = false;
    } else {
      setPasswordError('');
    }

    if (password !== confirmPassword) {
      setConfirmPasswordError('Passwords do not match');
      valid = false;
    } else {
      setConfirmPasswordError('');
    }

    if (!valid) return;

    alert(`Registered: ${name} ${surname}`);
  };

  return (
    <div className="register-container">
      <Particles
        id="tsparticles"
        options={{
          background: {
            color: {
              value: "#001f4d",
            },
          },
          fpsLimit: 60,
          interactivity: {
            events: {
              onClick: { enable: true, mode: "push" },
              onHover: { enable: true, mode: "repulse" },
            },
            modes: {
              push: { quantity: 4 },
              repulse: { distance: 100, duration: 0.4 },
            },
          },
          fullScreen: {
            enable: true,
          },
          detectRetina: true,
          particles: {
            color: { value: "#ffffff" },
            links: {
              color: "#ffffff",
              distance: 150,
              enable: true,
              opacity: 0.5,
              width: 1,
            },
            collisions: { enable: true },
            move: {
              direction: "none",
              enable: true,
              outModes: { default: "bounce" },
              random: false,
              speed: 2,
              straight: false,
            },
            number: { value: 50 },
            opacity: { value: 0.5 },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 5 } },
          },
        }}
      />
      <form className="register-form" onSubmit={handleSubmit}>
        <h2 className="register-title gradient-text">Create Your Account</h2>
        <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
        <input type="text" placeholder="Surname" value={surname} onChange={e => setSurname(e.target.value)} required />
        <div className="input-group">
          <FaPhone className="input-icon" />
          <input
            type="tel"
            placeholder="Cell Number"
            value={cellNumber}
            onChange={e => setCellNumber(e.target.value)}
            required
          />
        </div>
        {cellNumberError && <p className="error-message">{cellNumberError}</p>}
        <div className="input-group">
          <FaEnvelope className="input-icon" />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>
        {emailError && <p className="error-message">{emailError}</p>}
        <input type="text" placeholder="Address" value={address} onChange={e => setAddress(e.target.value)} required />
        <div className="input-group">
          <FaLock className="input-icon" />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </div>
        {passwordError && <p className="error-message">{passwordError}</p>}
        <div className="input-group">
          <FaLock className="input-icon" />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            required
          />
        </div>
        {confirmPasswordError && <p className="error-message">{confirmPasswordError}</p>}
        <button type="submit" className="register-button">
          <FaUserPlus style={{ marginRight: '8px' }} />Register
        </button>
        <p className="register-login-prompt" style={{ marginTop: '1rem', textAlign: 'center' }}>
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </form>
    </div>
  );
};

export default RegisterPage;
