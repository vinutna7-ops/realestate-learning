import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { curriculum } from '../data/curriculum';
import { quizzes } from '../data/quizzes';
import { statesData } from '../data/states';

// ── Category config ────────────────────────────────────────────
const CATEGORIES = [
  { id: 'foundations',  icon: '🧠', label: 'Foundations',           color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe', desc: 'Core concepts, vocabulary, and property types. Start here.' },
  { id: 'legal',        icon: '⚖️', label: 'Legal & State-Specific', color: '#7c3aed', bg: '#f5f3ff', border: '#ddd6fe', desc: 'Agency law, contracts, disclosures, licensing, fair housing, and government powers.' },
  { id: 'transactions', icon: '🏠', label: 'Transactions',           color: '#059669', bg: '#f0fdf4', border: '#bbf7d0', desc: 'Buying, selling, offers, negotiation, title, escrow, and closing.' },
  { id: 'financing',    icon: '💰', label: 'Financing',              color: '#0891b2', bg: '#ecfeff', border: '#a5f3fc', desc: 'Mortgages, credit, interest rates, amortization, and down payment strategies.' },
  { id: 'analysis',     icon: '🔍', label: 'Property Analysis',      color: '#d97706', bg: '#fffbeb', border: '#fde68a', desc: 'Valuation, CMA, inspections, appraisals, environmental issues, and deal math.' },
  { id: 'investing',    icon: '🏢', label: 'Investing',              color: '#dc2626', bg: '#fef2f2', border: '#fecaca', desc: 'Rental properties, flipping, BRRRR, commercial, REITs, STR, and distressed assets.' },
  { id: 'financials',   icon: '📊', label: 'Financials & Taxes',     color: '#0f766e', bg: '#f0fdfa', border: '#99f6e4', desc: 'Tax benefits, depreciation, capital gains, cash flow, and ROI.' },
  { id: 'operations',   icon: '🏘️', label: 'Operations',            color: '#7c3aed', bg: '#faf5ff', border: '#e9d5ff', desc: 'Property management, leasing, tenant laws, maintenance, and NOI optimization.' },
  { id: 'careers',      icon: '🧑‍💼', label: 'Careers',             color: '#6366f1', bg: '#eef2ff', border: '#c7d2fe', desc: 'Becoming an agent, broker, investor, or property manager. Build your business.' },
  { id: 'market',       icon: '📈', label: 'Market Knowledge',       color: '#f59e0b', bg: '#fffbeb', border: '#fcd34d', desc: 'Market cycles, pricing strategy, supply & demand, and reading economic indicators.' },
  { id: 'skills',       icon: '🛠️', label: 'Skills & Business',      color: '#ec4899', bg: '#fdf2f8', border: '#fbcfe8', desc: 'Negotiation, marketing, lead generation, PropTech, and building your brand.' },
];

// ── Module → Category mapping ──────────────────────────────────
const CATEGORY_MAP = {
  // Foundations
  fundamentals: 'foundations',
  'property-types': 'foundations',
  terminology: 'foundations',
  // Legal
  'agency-law': 'legal',
  licensing: 'legal',
  ethics: 'legal',
  'federal-real-estate-laws': 'legal',
  contracts: 'legal',
  'contracts-advanced': 'legal',
  'property-disclosures': 'legal',
  'property-ownership-title': 'legal',
  'government-powers-zoning': 'legal',
  'legal-descriptions': 'legal',
  'listing-agreements': 'legal',
  'license-law': 'legal',
  'lease-types': 'legal',
  // Transactions
  'buying-process': 'transactions',
  'selling-process': 'transactions',
  closing: 'transactions',
  'transfer-alienation': 'transactions',
  negotiation: 'transactions',
  // Financing
  financing: 'financing',
  'credit-rates': 'financing',
  'prorations-closing-math': 'financing',
  'real-estate-math': 'financing',
  // Analysis
  'property-valuation': 'analysis',
  inspections: 'analysis',
  'deal-analysis': 'analysis',
  'environmental-issues': 'analysis',
  // Investing
  investing: 'investing',
  rentals: 'investing',
  'flipping-brrrr': 'investing',
  commercial: 'investing',
  'passive-investing': 'investing',
  'short-term-rentals': 'investing',
  'distressed-properties': 'investing',
  'new-construction': 'investing',
  'international-real-estate': 'investing',
  // Financials
  'taxes-legal': 'financials',
  // Operations
  'property-management': 'operations',
  'pm-investor': 'operations',
  // Careers
  'real-estate-career': 'careers',
  // Market
  'market-knowledge': 'market',
  // Skills
  'technology-marketing': 'skills',
  marketing: 'skills',
};

export default function Dashboard() {
  const { userName, selectedState, totalPoints, completedLessons, quizScores, navigate, getModuleProgress, logout } = useApp();
  const [activeCategory, setActiveCategory] = useState(null);

  const stateInfo = selectedState ? statesData[selectedState] : null;
  const totalLessons = curriculum.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedCount = completedLessons.length;
  const overallPct = Math.round((completedCount / totalLessons) * 100);
  const quizzesTaken = Object.keys(quizScores).length;
  const avgScore = quizzesTaken > 0
    ? Math.round(Object.values(quizScores).reduce((a, b) => a + b.pct, 0) / quizzesTaken)
    : 0;

  const greetingHour = new Date().getHours();
  const greeting = greetingHour < 12 ? 'Good morning' : greetingHour < 17 ? 'Good afternoon' : 'Good evening';

  const levelBadge = totalPoints < 200 ? { label: 'Rookie', icon: '🌱', color: '#059669' }
    : totalPoints < 500 ? { label: 'Learner', icon: '📚', color: '#2563eb' }
    : totalPoints < 1000 ? { label: 'Investor', icon: '💰', color: '#7c3aed' }
    : { label: 'Expert', icon: '🏆', color: '#d97706' };

  // Group modules by category
  const modulesByCategory = {};
  CATEGORIES.forEach(c => { modulesByCategory[c.id] = []; });
  curriculum.forEach(m => {
    const cat = CATEGORY_MAP[m.id] || 'foundations';
    if (modulesByCategory[cat]) modulesByCategory[cat].push(m);
  });

  const categoriesToShow = activeCategory
    ? CATEGORIES.filter(c => c.id === activeCategory)
    : CATEGORIES;

  return (
    <div className="dashboard-page">
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <p className="dashboard-greeting">
            {greeting}, <strong>{userName.split(' ')[0]}</strong> 👋
            <button className="dashboard-signout" onClick={logout}>Sign Out</button>
          </p>
          <h1 className="dashboard-title">Your Learning Dashboard</h1>
          {stateInfo && (
            <div className="state-banner">
              <span>{stateInfo.flag}</span>
              <span>Learning path: <strong>{stateInfo.name}</strong></span>
              <button className="link-btn" onClick={() => navigate('state-info')}>View State Guide →</button>
            </div>
          )}
        </div>
        <div className="level-card">
          <div className="level-icon" style={{ background: levelBadge.color }}>{levelBadge.icon}</div>
          <div>
            <div className="level-label">Current Level</div>
            <div className="level-name" style={{ color: levelBadge.color }}>{levelBadge.label}</div>
            <div className="level-points">⭐ {totalPoints.toLocaleString()} points</div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-bar">
        <div className="stat-card">
          <div className="stat-num">{overallPct}%</div>
          <div className="stat-lbl">Overall Progress</div>
          <div className="stat-sub">{completedCount}/{totalLessons} lessons</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{quizzesTaken}</div>
          <div className="stat-lbl">Quizzes Taken</div>
          <div className="stat-sub">of {quizzes.length} available</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{avgScore > 0 ? avgScore + '%' : '—'}</div>
          <div className="stat-lbl">Avg Quiz Score</div>
          <div className="stat-sub">{quizzesTaken > 0 ? 'across all quizzes' : 'no quizzes yet'}</div>
        </div>
        <div className="stat-card">
          <div className="stat-num">{totalPoints.toLocaleString()}</div>
          <div className="stat-lbl">Total Points</div>
          <div className="stat-sub">keep earning more!</div>
        </div>
      </div>

      {completedCount > 0 && (
        <div className="overall-progress-bar-wrap">
          <div className="overall-progress-label">
            <span>Overall Curriculum Progress</span>
            <span>{overallPct}%</span>
          </div>
          <div className="overall-progress-bar">
            <div className="overall-progress-fill" style={{ width: `${overallPct}%` }} />
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="dash-quick-actions">
        <button className="dqa-btn" onClick={() => navigate('career-path')}>
          <span>🎯</span><span>Career Paths</span>
        </button>
        <button className="dqa-btn" onClick={() => navigate('flashcards')}>
          <span>🃏</span><span>Flashcards</span>
        </button>
        <button className="dqa-btn" onClick={() => navigate('calculators')}>
          <span>🧮</span><span>Math Trainer</span>
        </button>
        <button className="dqa-btn" onClick={() => navigate('simulation')}>
          <span>🎮</span><span>Simulator</span>
        </button>
        <button className="dqa-btn" onClick={() => navigate('practice-exam')}>
          <span>📝</span><span>Practice Exam</span>
        </button>
        <button className="dqa-btn" onClick={() => navigate('state-info')}>
          <span>📍</span><span>State Guide</span>
        </button>
        <button className="dqa-btn" onClick={() => navigate('progress')}>
          <span>📊</span><span>My Progress</span>
        </button>
      </div>

      {/* Category filter */}
      <div className="cat-filter-wrap">
        <div className="cat-filter">
          <button
            className={`cat-filter-btn ${activeCategory === null ? 'active' : ''}`}
            onClick={() => setActiveCategory(null)}
          >
            All Topics
          </button>
          {CATEGORIES.map(c => {
            const mods = modulesByCategory[c.id] || [];
            if (mods.length === 0) return null;
            const done = mods.filter(m => getModuleProgress(m.id, m.lessons).pct === 100).length;
            return (
              <button
                key={c.id}
                className={`cat-filter-btn ${activeCategory === c.id ? 'active' : ''}`}
                style={activeCategory === c.id ? { borderColor: c.color, color: c.color, background: c.bg } : {}}
                onClick={() => setActiveCategory(activeCategory === c.id ? null : c.id)}
              >
                {c.icon} {c.label}
                {done > 0 && <span className="cat-filter-done">{done}/{mods.length}</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category sections */}
      {categoriesToShow.map(cat => {
        const mods = modulesByCategory[cat.id] || [];
        if (mods.length === 0) return null;
        const done = mods.filter(m => getModuleProgress(m.id, m.lessons).pct === 100).length;
        const pct = Math.round((done / mods.length) * 100);

        return (
          <div key={cat.id} className="cat-section">
            <div className="cat-section-header" style={{ borderLeftColor: cat.color }}>
              <span className="csh-icon" style={{ background: cat.color }}>{cat.icon}</span>
              <div className="csh-info">
                <h2 style={{ color: cat.color }}>{cat.label}</h2>
                <p>{cat.desc}</p>
              </div>
              <div className="csh-progress">
                <svg viewBox="0 0 56 56" width="56" height="56">
                  <circle cx="28" cy="28" r="22" fill="none" stroke="#e2e8f0" strokeWidth="5"/>
                  <circle cx="28" cy="28" r="22" fill="none" stroke={cat.color} strokeWidth="5"
                    strokeDasharray={`${2 * Math.PI * 22}`}
                    strokeDashoffset={`${2 * Math.PI * 22 * (1 - pct / 100)}`}
                    strokeLinecap="round" transform="rotate(-90 28 28)"/>
                  <text x="28" y="32" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1e293b">{pct}%</text>
                </svg>
                <span className="csh-count">{done}/{mods.length}</span>
              </div>
            </div>

            <div className="modules-grid">
              {mods.map(module => {
                const prog = getModuleProgress(module.id, module.lessons);
                const quiz = quizzes.find(q => q.moduleId === module.id);
                const quizScore = quiz ? quizScores[quiz.id] : null;
                return (
                  <div key={module.id} className="module-card" style={{ '--module-color': module.color }}>
                    <div className="module-card-header">
                      <div className="module-icon-wrap" style={{ background: module.color + '20', color: module.color }}>
                        {module.icon}
                      </div>
                      <div className="module-level-badge" data-level={module.level}>{module.level}</div>
                    </div>
                    <h3 className="module-card-title">{module.title}</h3>
                    <p className="module-card-desc">{module.description}</p>
                    <div className="module-progress">
                      <div className="module-progress-bar">
                        <div className="module-progress-fill" style={{ width: `${prog.pct}%`, background: module.color }} />
                      </div>
                      <span className="module-progress-text">{prog.done}/{prog.total}</span>
                    </div>
                    {quizScore && (
                      <div className="module-quiz-score" style={{ color: quizScore.pct >= 70 ? '#059669' : '#dc2626' }}>
                        Quiz: {quizScore.pct}% {quizScore.pct >= 70 ? '✓' : '↻'}
                      </div>
                    )}
                    <div className="module-card-actions">
                      <button
                        className="btn btn-primary btn-sm"
                        style={{ background: module.color }}
                        onClick={() => navigate('module', { currentModule: module.id })}
                      >
                        {prog.done === 0 ? 'Start' : prog.pct === 100 ? 'Review' : 'Continue'}
                      </button>
                      {quiz && (
                        <button className="btn btn-outline btn-sm" onClick={() => navigate('quiz', { currentQuiz: quiz.id })}>
                          {quizScore ? '↻ Quiz' : '📝 Quiz'}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
