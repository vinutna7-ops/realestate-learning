import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { currentView, userName, setupComplete, totalPoints, navigate, selectedState, logout, authSession } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);


  const navLinks = [
    { view: 'dashboard', label: 'Dashboard', icon: '🏠' },
    { view: 'career-path', label: 'Career Paths', icon: '🎯' },
    { view: 'calculators', label: 'Math Trainer', icon: '🧮' },
    { view: 'simulation', label: 'Simulator', icon: '🎮' },
    { view: 'progress', label: 'Progress', icon: '📊' },
    { view: 'state-info', label: 'State Guide', icon: '📍' },
    { view: 'about', label: 'About', icon: '🕯️' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <button className="navbar-brand" onClick={() => navigate('dashboard')}>
          <span className="brand-icon">🏛️</span>
          <span className="brand-text">RealEstate</span>
        </button>
        <button className="navbar-signout" onClick={logout}>Sign Out</button>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {setupComplete && navLinks.map(link => (
            <button
              key={link.view}
              className={`nav-link ${currentView === link.view ? 'active' : ''}`}
              onClick={() => { navigate(link.view); setMenuOpen(false); }}
            >
              <span>{link.icon}</span> {link.label}
            </button>
          ))}
        </div>

        <div className="navbar-user">
          {setupComplete && (
            <div className="points-badge">
              <span className="points-icon">⭐</span>
              <span>{totalPoints.toLocaleString()} pts</span>
            </div>
          )}
          {authSession && (
            <div className="user-chip">
              <span className="user-avatar">
                {(userName || authSession.name).charAt(0).toUpperCase()}
              </span>
              <span className="user-name">
                {(userName || authSession.name).split(' ')[0]}
              </span>
              {selectedState && <span className="state-tag">{selectedState}</span>}
            </div>
          )}
        </div>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  );
}
