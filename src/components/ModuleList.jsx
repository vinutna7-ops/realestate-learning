import React from 'react';
import { useApp } from '../context/AppContext';
import { curriculum } from '../data/curriculum';
import { quizzes } from '../data/quizzes';

function hasGlossary(module) {
  return module.lessons.some(l => l.glossary && l.glossary.length > 0);
}
function glossaryCount(module) {
  return module.lessons.reduce((n, l) => n + (l.glossary ? l.glossary.length : 0), 0);
}

export default function ModuleList() {
  const { currentModule, navigate, isLessonComplete, quizScores, getModuleProgress } = useApp();
  const module = curriculum.find(m => m.id === currentModule);

  if (!module) return <div className="error-state">Module not found. <button onClick={() => navigate('dashboard')}>Go back</button></div>;

  const quiz = quizzes.find(q => q.moduleId === currentModule);
  const quizScore = quiz ? quizScores[quiz.id] : null;
  const prog = getModuleProgress(module.id, module.lessons);

  return (
    <div className="module-list-page">
      <button className="back-btn" onClick={() => navigate('dashboard')}>← Back to Dashboard</button>

      <div className="module-hero" style={{ borderColor: module.color }}>
        <div className="module-hero-icon" style={{ background: module.color + '20', color: module.color }}>
          {module.icon}
        </div>
        <div className="module-hero-content">
          <div className="module-level-tag" data-level={module.level}>{module.level}</div>
          <h1>{module.title}</h1>
          <p>{module.description}</p>
          <div className="module-hero-stats">
            <span>📖 {module.lessons.length} lessons</span>
            <span>✅ {prog.done} completed</span>
            <span>📊 {prog.pct}% done</span>
          </div>
        </div>
        <div className="module-hero-progress">
          <svg viewBox="0 0 80 80" width="80" height="80">
            <circle cx="40" cy="40" r="35" fill="none" stroke="#e2e8f0" strokeWidth="6"/>
            <circle cx="40" cy="40" r="35" fill="none" stroke={module.color} strokeWidth="6"
              strokeDasharray={`${2 * Math.PI * 35}`}
              strokeDashoffset={`${2 * Math.PI * 35 * (1 - prog.pct / 100)}`}
              strokeLinecap="round" transform="rotate(-90 40 40)"/>
            <text x="40" y="44" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1e293b">
              {prog.pct}%
            </text>
          </svg>
        </div>
      </div>

      <div className="module-lessons-list">
        <h2>Lessons in This Module</h2>
        {module.lessons.map((lesson, idx) => {
          const done = isLessonComplete(module.id, lesson.id);
          const prevDone = idx === 0 || isLessonComplete(module.id, module.lessons[idx - 1].id);
          return (
            <div
              key={lesson.id}
              className={`lesson-row ${done ? 'completed' : ''} ${!prevDone ? 'locked' : ''}`}
              onClick={() => prevDone && navigate('lesson', { currentModule: module.id, currentLesson: lesson.id })}
            >
              <div className="lesson-row-number" style={{ background: done ? '#059669' : module.color + '20', color: done ? 'white' : module.color }}>
                {done ? '✓' : idx + 1}
              </div>
              <div className="lesson-row-content">
                <div className="lesson-row-title">{lesson.title}</div>
                <div className="lesson-row-meta">
                  <span>⏱ {lesson.duration}</span>
                  <span>💎 {lesson.keyPoints?.length || 0} key points</span>
                  <span>📖 {lesson.glossary?.length || 0} glossary terms</span>
                </div>
              </div>
              <div className="lesson-row-action">
                {!prevDone ? (
                  <span className="lesson-locked">🔒</span>
                ) : done ? (
                  <span className="lesson-done-badge">Complete</span>
                ) : (
                  <span className="lesson-start-badge" style={{ color: module.color }}>Start →</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {quiz && (
        <div className="module-quiz-section">
          <div className="quiz-promo-card" style={{ borderColor: module.color }}>
            <div className="quiz-promo-icon">🧠</div>
            <div className="quiz-promo-content">
              <h3>{quiz.title}</h3>
              <p>
                {quiz.questions.length} questions · {quiz.difficulty} difficulty ·{' '}
                {Math.round(quiz.timeLimit / 60)} minutes
              </p>
              {quizScore && (
                <div className="quiz-score-display" style={{ color: quizScore.pct >= 70 ? '#059669' : '#dc2626' }}>
                  Last score: <strong>{quizScore.pct}%</strong> ({quizScore.score}/{quizScore.total} correct)
                  {quizScore.pct >= 70 ? ' ✅' : ' — Try again!'}
                </div>
              )}
            </div>
            <button
              className="btn btn-primary"
              style={{ background: module.color }}
              onClick={() => navigate('quiz', { currentQuiz: quiz.id })}
            >
              {quizScore ? '↻ Retake Quiz' : '📝 Take Quiz'}
            </button>
          </div>
        </div>
      )}

      <div className="module-tools-section">
        <h2>Study Tools</h2>
        <div className="module-tools-grid">
          {hasGlossary(module) && (
            <button
              className="module-tool-card"
              style={{ borderColor: module.color }}
              onClick={() => navigate('flashcards', { currentModule: module.id })}
            >
              <span className="mtc-icon">🃏</span>
              <span className="mtc-title">Flashcards</span>
              <span className="mtc-sub">{glossaryCount(module)} terms</span>
            </button>
          )}
          {quiz && (
            <button
              className="module-tool-card"
              style={{ borderColor: module.color }}
              onClick={() => navigate('practice-exam', { currentModule: module.id })}
            >
              <span className="mtc-icon">📝</span>
              <span className="mtc-title">Practice Exam</span>
              <span className="mtc-sub">{quiz.questions.length} questions</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
