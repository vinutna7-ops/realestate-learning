import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { statesList } from '../data/states';

export default function Setup() {
  const { completeSetup, navigate, authSession } = useApp();
  const [selectedState, setSelectedState] = useState('');

  const handleComplete = () => {
    if (!selectedState) return;
    completeSetup(authSession.name, selectedState, authSession.email);
  };

  return (
    <div className="setup-page">
      <div className="setup-container">
        <div className="setup-progress-bar">
          <div className="setup-progress-fill" style={{ width: '100%' }} />
        </div>

        <div className="setup-step fade-in">
          <div className="setup-icon">📍</div>
          <h1>Choose Your State</h1>
          <p className="setup-subtitle">
            Hi <strong>{authSession?.name.split(' ')[0]}</strong>! Select your state to unlock state-specific laws, licensing requirements,
            taxes, and contracts tailored to where you'll be working.
          </p>

          <div className="state-select-grid">
            {statesList.map(s => (
              <button
                key={s.id}
                className={`state-select-btn ${selectedState === s.id ? 'selected' : ''}`}
                onClick={() => setSelectedState(s.id)}
              >
                <span className="ssb-code">{s.id}</span>
                <span className="ssb-name">{s.name}</span>
                {selectedState === s.id && <span className="ssb-check">✓</span>}
              </button>
            ))}
          </div>

          <div className="setup-actions">
            <button className="btn btn-ghost" onClick={() => navigate('home')}>← Back</button>
            <button
              className="btn btn-primary btn-lg"
              onClick={handleComplete}
              disabled={!selectedState}
            >
              🚀 Start Learning
            </button>
          </div>

          {selectedState && (
            <div className="state-preview">
              <strong>📍 Selected: {statesList.find(s => s.id === selectedState)?.name}</strong>
              <p>You'll see state-specific content throughout your learning experience.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
