import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaLock } from 'react-icons/fa';
import Particles from '@tsparticles/react';
import { loadAll } from '@tsparticles/all';

import '../styles/RegisterPage.css';

const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newPasswordError, setNewPasswordError] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [confirmNewPasswordError, setConfirmNewPasswordError] = useState('');
  const [message, setMessage] = useState('');

  const particlesInit = async (main: any) => {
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

    if (newPassword.length < 6) {
      setNewPasswordError('Password must be at least 6 characters');
      valid = false;
    } else {
      setNewPasswordError('');
    }

    if (newPassword !== confirmNewPassword) {
      setConfirmNewPasswordError('Passwords do not match');
      valid = false;
    } else {
      setConfirmNewPasswordError('');
    }

    if (!valid) return;

    setMessage(`Password has been reset for ${email}. You can now login with your new password.`);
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
        <h2 className="register-title gradient-text">Reset Your Password</h2>
        <div className="input-group">
          <FaEnvelope className="input-icon" />
          <input
            type="email"
            placeholder="Registered Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>
        {emailError && <p className="error-message">{emailError}</p>}
        
        <div className="input-group">
          <FaLock className="input-icon" />
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={e => setNewPassword(e.target.value)}
            required
          />
        </div>
        {newPasswordError && <p className="error-message">{newPasswordError}</p>}
        
        <div className="input-group">
          <FaLock className="input-icon" />
          <input
            type="password"
            placeholder="Confirm New Password"
            value={confirmNewPassword}
            onChange={e => setConfirmNewPassword(e.target.value)}
            required
          />
        </div>
        {confirmNewPasswordError && <p className="error-message">{confirmNewPasswordError}</p>}
        
        {message && <p className="success-message">{message}</p>}
        <button type="submit" className="register-button">Reset Password</button>
      </form>
    </div>
  );
};

export default ForgotPasswordPage;
