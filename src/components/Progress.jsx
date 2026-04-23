import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { curriculum } from '../data/curriculum';
import { quizzes } from '../data/quizzes';
import { INACTIVITY_DAYS } from '../emailjs.config';

export default function Progress() {
  const { userName, userEmail, selectedState, totalPoints, completedLessons, quizScores, navigate, getModuleProgress, resetProgress, saveEmail } = useApp();
  const [emailInput, setEmailInput] = useState(userEmail || '');
  const [emailSaved, setEmailSaved] = useState(false);

  const handleSaveEmail = () => {
    saveEmail(emailInput.trim());
    setEmailSaved(true);
    setTimeout(() => setEmailSaved(false), 2500);
  };

  const totalLessons = curriculum.reduce((a, m) => a + m.lessons.length, 0);
  const completedCount = completedLessons.length;
  const pct = Math.round((completedCount / totalLessons) * 100);
  const quizzesTaken = Object.keys(quizScores).length;
  const avgScore = quizzesTaken > 0
    ? Math.round(Object.values(quizScores).reduce((a, b) => a + b.pct, 0) / quizzesTaken)
    : 0;

  const levels = [
    { name: 'Rookie', min: 0, max: 199, icon: '🌱', color: '#059669' },
    { name: 'Learner', min: 200, max: 499, icon: '📚', color: '#2563eb' },
    { name: 'Investor', min: 500, max: 999, icon: '💰', color: '#7c3aed' },
    { name: 'Expert', min: 1000, max: 9999, icon: '🏆', color: '#d97706' },
  ];
  const currentLevel = levels.find(l => totalPoints >= l.min && totalPoints <= l.max) || levels[3];
  const nextLevel = levels[levels.indexOf(currentLevel) + 1];
  const levelPct = nextLevel
    ? Math.round(((totalPoints - currentLevel.min) / (nextLevel.min - currentLevel.min)) * 100)
    : 100;

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all your progress? This cannot be undone.')) {
      resetProgress();
    }
  };

  return (
    <div className="progress-page">
      <div className="progress-header">
        <h1>📊 Your Progress</h1>
        <p>Track your real estate mastery journey, {userName.split(' ')[0]}.</p>
      </div>

      <div className="progress-hero">
        <div className="level-progress-card">
          <div className="lpc-icon" style={{ background: currentLevel.color }}>{currentLevel.icon}</div>
          <div className="lpc-content">
            <div className="lpc-level" style={{ color: currentLevel.color }}>{currentLevel.name}</div>
            <div className="lpc-points">⭐ {totalPoints.toLocaleString()} points</div>
            {nextLevel && (
              <>
                <div className="lpc-next">Next: {nextLevel.icon} {nextLevel.name} ({nextLevel.min.toLocaleString()} pts)</div>
                <div className="lpc-bar">
                  <div className="lpc-bar-fill" style={{ width: `${levelPct}%`, background: currentLevel.color }} />
                </div>
                <div className="lpc-bar-label">{levelPct}% to next level</div>
              </>
            )}
            {!nextLevel && <div className="lpc-max">🏆 Maximum Level Achieved!</div>}
          </div>
        </div>

        <div className="progress-summary-grid">
          <div className="psm-card">
            <div className="psm-value">{completedCount}</div>
            <div className="psm-label">Lessons Completed</div>
            <div className="psm-sub">of {totalLessons} total</div>
          </div>
          <div className="psm-card">
            <div className="psm-value">{pct}%</div>
            <div className="psm-label">Curriculum Progress</div>
            <div className="psm-sub">{totalLessons - completedCount} remaining</div>
          </div>
          <div className="psm-card">
            <div className="psm-value">{quizzesTaken}</div>
            <div className="psm-label">Quizzes Completed</div>
            <div className="psm-sub">of {quizzes.length} available</div>
          </div>
          <div className="psm-card">
            <div className="psm-value">{avgScore > 0 ? avgScore + '%' : '—'}</div>
            <div className="psm-label">Average Quiz Score</div>
            <div className="psm-sub">{avgScore >= 70 ? 'Above passing' : quizzesTaken > 0 ? 'Below passing' : 'No quizzes yet'}</div>
          </div>
        </div>
      </div>

      <h2 className="section-title">📚 Module-by-Module Progress</h2>
      <div className="module-progress-list">
        {curriculum.map(module => {
          const prog = getModuleProgress(module.id, module.lessons);
          const quiz = quizzes.find(q => q.moduleId === module.id);
          const qScore = quiz ? quizScores[quiz.id] : null;

          return (
            <div key={module.id} className="mpl-item">
              <div className="mpl-icon" style={{ background: module.color + '20', color: module.color }}>
                {module.icon}
              </div>
              <div className="mpl-content">
                <div className="mpl-title">{module.title}</div>
                <div className="mpl-level" data-level={module.level}>{module.level}</div>
                <div className="mpl-bar">
                  <div className="mpl-bar-fill" style={{ width: `${prog.pct}%`, background: module.color }} />
                </div>
                <div className="mpl-stats">
                  <span>{prog.done}/{prog.total} lessons</span>
                  {qScore && (
                    <span className={qScore.pct >= 70 ? 'text-success' : 'text-danger'}>
                      Quiz: {qScore.pct}% {qScore.pct >= 70 ? '✓' : '↻'}
                    </span>
                  )}
                </div>
              </div>
              <div className="mpl-pct" style={{ color: prog.pct === 100 ? '#059669' : module.color }}>
                {prog.pct === 100 ? '✅' : `${prog.pct}%`}
              </div>
              <button
                className="btn btn-sm btn-outline"
                onClick={() => navigate('module', { currentModule: module.id })}
              >
                {prog.done === 0 ? 'Start' : prog.pct === 100 ? 'Review' : 'Continue'}
              </button>
            </div>
          );
        })}
      </div>

      {quizzesTaken > 0 && (
        <>
          <h2 className="section-title">🧠 Quiz History</h2>
          <div className="quiz-history-list">
            {quizzes.filter(q => quizScores[q.id]).map(quiz => {
              const score = quizScores[quiz.id];
              const module = curriculum.find(m => m.id === quiz.moduleId);
              const passed = score.pct >= 70;
              return (
                <div key={quiz.id} className="qhl-item">
                  <div className="qhl-icon" style={{ background: module?.color + '20', color: module?.color }}>
                    {module?.icon || '🧠'}
                  </div>
                  <div className="qhl-content">
                    <div className="qhl-title">{quiz.title}</div>
                    <div className="qhl-meta">
                      {score.score}/{score.total} correct · {quiz.difficulty}
                    </div>
                  </div>
                  <div className={`qhl-score ${passed ? 'passed' : 'failed'}`}>
                    {score.pct}%
                    <span>{passed ? 'Passed ✓' : 'Retake'}</span>
                  </div>
                  <button
                    className="btn btn-sm btn-outline"
                    onClick={() => navigate('quiz', { currentQuiz: quiz.id })}
                  >
                    ↻ Retake
                  </button>
                </div>
              );
            })}
          </div>
        </>
      )}

      <div className="email-reminder-section">
        <h3>📬 Study Reminders</h3>
        <p className="er-desc">
          Get an email reminder if you haven't studied in {INACTIVITY_DAYS}+ days.
        </p>
        <div className="er-row">
          <input
            className="form-input er-input"
            type="email"
            placeholder="your@email.com"
            value={emailInput}
            onChange={e => { setEmailInput(e.target.value); setEmailSaved(false); }}
          />
          <button
            className="btn btn-primary"
            onClick={handleSaveEmail}
            disabled={!emailInput.trim() || emailInput.trim() === userEmail}
          >
            {emailSaved ? '✅ Saved!' : 'Save'}
          </button>
        </div>
        {userEmail && (
          <p className="er-active">
            ✅ Reminders active — sending to <strong>{userEmail}</strong>
          </p>
        )}
        {!userEmail && (
          <p className="er-inactive">⚠️ No email set — reminders are off.</p>
        )}
      </div>

      <div className="progress-footer">
        <button className="btn btn-outline" onClick={() => navigate('dashboard')}>← Back to Dashboard</button>
        <button className="btn btn-danger btn-sm" onClick={handleReset}>🗑 Reset Progress</button>
      </div>
    </div>
  );
}
