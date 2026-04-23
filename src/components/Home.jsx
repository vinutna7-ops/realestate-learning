import React from 'react';
import { useApp } from '../context/AppContext';
import { curriculum } from '../data/curriculum';
import { statesData } from '../data/states';
import { quizzes } from '../data/quizzes';

const moduleCount = curriculum.length;
const lessonCount = curriculum.reduce((acc, m) => acc + m.lessons.length, 0);
const stateCount = Object.keys(statesData).length;
const questionCount = quizzes.reduce((acc, q) => acc + q.questions.length, 0);

const features = [
  { icon: '🎓', title: `${moduleCount} Complete Modules`, desc: 'From fundamentals to agency law, legal descriptions, federal laws, and advanced investing — exam-ready coverage.' },
  { icon: '📍', title: `All ${stateCount} State Guides`, desc: 'Every U.S. state covered — real licensing hours, taxes, transfer taxes, laws, contracts, and market data.' },
  { icon: '🧠', title: 'Adaptive Quizzes', desc: 'Beginner to advanced quizzes with detailed explanations for every answer.' },
  { icon: '📈', title: 'Progress Tracking', desc: 'Track completed lessons, quiz scores, and your learning journey.' },
  { icon: '⚡', title: 'Points & Gamification', desc: 'Earn points for lessons and quizzes. Climb the mastery ladder.' },
  { icon: '📚', title: 'Glossary Included', desc: 'Every key term defined within each lesson for immediate reference.' },
];

const stats = [
  { value: `${moduleCount}`, label: 'Modules' },
  { value: `${lessonCount}+`, label: 'Lessons' },
  { value: `${stateCount}`, label: 'State Guides' },
  { value: `${questionCount}+`, label: 'Quiz Questions' },
];

export default function Home() {
  const { navigate, setupComplete, authSession, logout } = useApp();

  return (
    <div className="home-page">
      {authSession && (
        <div className="home-user-bar">
          <span className="home-user-greeting">👋 Hi, {(authSession.name).split(' ')[0]}</span>
          <button className="home-signout-btn" onClick={logout}>Sign Out</button>
        </div>
      )}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">🏛️ Professional Real Estate Education</div>
          <h1 className="hero-title">
            Master Real Estate.<br />
            <span className="gradient-text">State by State.</span>
          </h1>
          <p className="hero-subtitle">
            The most comprehensive real estate learning platform — covering everything from buying your first home
            to building a multi-million dollar portfolio. Adapted to your state's laws, taxes, and licensing requirements.
          </p>
          <div className="hero-actions">
            <button
              className="btn btn-primary btn-lg"
              onClick={() => navigate(setupComplete ? 'dashboard' : 'setup')}
            >
              {setupComplete ? '→ Go to Dashboard' : '🚀 Start Learning Free'}
            </button>
            <button className="btn btn-outline btn-lg" onClick={() => navigate('setup')}>
              Choose Your State
            </button>
          </div>
          <div className="hero-stats">
            {stats.map(s => (
              <div key={s.label} className="stat-item">
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card hero-card-1">
            <div className="hc-icon">🏠</div>
            <div>
              <div className="hc-title">Module 1</div>
              <div className="hc-sub">Real Estate Fundamentals</div>
            </div>
            <div className="hc-badge beginner">Beginner</div>
          </div>
          <div className="hero-card hero-card-2">
            <div className="hc-icon">📊</div>
            <div>
              <div className="hc-title">Quiz Score</div>
              <div className="hc-sub">Financing & Mortgages</div>
            </div>
            <div className="hc-score">92%</div>
          </div>
          <div className="hero-card hero-card-3">
            <div className="hc-icon">📍</div>
            <div>
              <div className="hc-title">Illinois Guide</div>
              <div className="hc-sub">State-Specific Laws</div>
            </div>
            <div className="hc-badge state">IL</div>
          </div>
          <div className="hero-progress-ring">
            <svg viewBox="0 0 120 120" width="120" height="120">
              <circle cx="60" cy="60" r="54" fill="none" stroke="#e2e8f0" strokeWidth="8"/>
              <circle cx="60" cy="60" r="54" fill="none" stroke="#2563eb" strokeWidth="8"
                strokeDasharray="339.3" strokeDashoffset="84.8" strokeLinecap="round"
                transform="rotate(-90 60 60)"/>
              <text x="60" y="55" textAnchor="middle" fontSize="18" fontWeight="800" fill="#1e293b">75%</text>
              <text x="60" y="72" textAnchor="middle" fontSize="9" fill="#64748b">Complete</text>
            </svg>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="section-header">
          <h2>Everything You Need to Master Real Estate</h2>
          <p>Built like a professional certification program. Feels like the best course you've ever taken.</p>
        </div>
        <div className="features-grid">
          {features.map(f => (
            <div key={f.title} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="topics-section">
        <div className="section-header">
          <h2>Full Curriculum Coverage</h2>
          <p>Every topic a real estate professional must master — nothing left out.</p>
        </div>
        <div className="topics-grid">
          {curriculum.map(m => (
            <span key={m.id} className="topic-tag">{m.icon} {m.title}</span>
          ))}
        </div>
      </section>

      <section className="states-section">
        <div className="section-header">
          <h2>All 50 States Covered</h2>
          <p>Real estate law, taxes, licensing hours, and contracts differ dramatically by state. Every state has its own complete guide.</p>
        </div>
        <div className="states-showcase">
          {Object.values(statesData).map(s => (
            <div key={s.id} className="state-showcase-card">
              <div className="state-flag">{s.flag}</div>
              <div className="state-code">{s.id}</div>
              <div className="state-name">{s.name}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Master Real Estate?</h2>
        <p>Join thousands of learners building real knowledge — not just theory.</p>
        <button
          className="btn btn-primary btn-xl"
          onClick={() => navigate('setup')}
        >
          🚀 Start Your Journey — It's Free
        </button>
        <button className="btn btn-ghost home-about-link" onClick={() => navigate('about')}>
          🕯️ Our Story
        </button>
      </section>
    </div>
  );
}
