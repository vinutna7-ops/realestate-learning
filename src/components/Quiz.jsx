import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { quizzes, getRajivInsult } from '../data/quizzes';
import { curriculum } from '../data/curriculum';

function QuizIntro({ quiz, module, onStart, onBack }) {
  return (
    <div className="quiz-intro">
      <button className="back-btn" onClick={onBack}>← Back</button>
      <div className="quiz-intro-card">
        <div className="qi-icon">{module?.icon || '🧠'}</div>
        <h1>{quiz.title}</h1>
        <p>{quiz.description}</p>
        <div className="qi-stats">
          <div className="qi-stat">
            <div className="qi-stat-num">{quiz.questions.length}</div>
            <div className="qi-stat-lbl">Questions</div>
          </div>
          <div className="qi-stat">
            <div className="qi-stat-num">{Math.round(quiz.timeLimit / 60)}m</div>
            <div className="qi-stat-lbl">Time Limit</div>
          </div>
          <div className="qi-stat">
            <div className="qi-stat-num capitalize">{quiz.difficulty}</div>
            <div className="qi-stat-lbl">Difficulty</div>
          </div>
          <div className="qi-stat">
            <div className="qi-stat-num">+{quiz.questions.length * 10}</div>
            <div className="qi-stat-lbl">Max Points</div>
          </div>
        </div>
        <div className="qi-rules">
          <h4>📋 Quiz Rules</h4>
          <ul>
            <li>Answer all {quiz.questions.length} multiple-choice questions</li>
            <li>Each question has one correct answer</li>
            <li>Detailed explanation provided after each answer</li>
            <li>Timer counts down from {Math.round(quiz.timeLimit / 60)} minutes</li>
            <li>70%+ score is considered passing</li>
          </ul>
        </div>
        <button className="btn btn-primary btn-xl" onClick={onStart}>
          🚀 Start Quiz
        </button>
      </div>
    </div>
  );
}

function QuizResults({ quiz, answers, score, total, onRetake, onBack }) {
  const pct = Math.round((score / total) * 100);
  const passed = pct >= 70;

  return (
    <div className="quiz-results">
      <div className={`results-banner ${passed ? 'passed' : 'failed'}`}>
        <div className="results-icon">{passed ? '🏆' : '📚'}</div>
        <h1>{passed ? 'Great job!' : 'Keep studying!'}</h1>
        <div className="results-score">{pct}%</div>
        <p>{score} out of {total} correct</p>
        {!passed && <p className="results-tip">Score 70% or higher to pass. Review your answers below!</p>}
      </div>

      <div className="results-review">
        <h2>Answer Review</h2>
        {quiz.questions.map((q, idx) => {
          const selected = answers[q.id];
          const correct = q.correct;
          const isCorrect = selected === correct;

          return (
            <div key={q.id} className={`review-item ${isCorrect ? 'correct' : 'incorrect'}`}>
              <div className="review-header">
                <span className="review-num">Q{idx + 1}</span>
                <span className="review-status">{isCorrect ? '✅ Correct' : '❌ Incorrect'}</span>
              </div>
              <p className="review-question">{q.text}</p>
              <div className="review-options">
                {Object.entries(q.options).map(([key, val]) => (
                  <div
                    key={key}
                    className={`review-option ${key === correct ? 'correct-opt' : ''} ${key === selected && !isCorrect ? 'wrong-opt' : ''}`}
                  >
                    <span className="opt-key">{key}</span>
                    <span>{val}</span>
                    {key === correct && <span className="opt-correct-mark">✓ Correct</span>}
                    {key === selected && !isCorrect && <span className="opt-wrong-mark">Your answer</span>}
                  </div>
                ))}
              </div>
              {!isCorrect && (
                <div className="rajiv-insult">
                  💬 {getRajivInsult()}
                </div>
              )}
              <div className="review-explanation">
                <strong>💡 Explanation:</strong> {q.explanation}
              </div>
            </div>
          );
        })}
      </div>

      <div className="results-actions">
        <button className="btn btn-outline btn-lg" onClick={onBack}>← Back to Module</button>
        <button className="btn btn-primary btn-lg" onClick={onRetake}>↻ Retake Quiz</button>
      </div>
    </div>
  );
}

export default function Quiz() {
  const { currentQuiz, navigate, saveQuizScore, currentModule } = useApp();
  const quiz = quizzes.find(q => q.id === currentQuiz);
  const module = quiz ? curriculum.find(m => m.id === quiz.moduleId) : null;

  const [phase, setPhase] = useState('intro');
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(quiz?.timeLimit || 600);
  const timerRef = useRef(null);

  useEffect(() => {
    if (phase === 'quiz') {
      timerRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) { clearInterval(timerRef.current); finishQuiz(); return 0; }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [phase]);

  if (!quiz) return <div className="error-state">Quiz not found. <button onClick={() => navigate('dashboard')}>Go home</button></div>;

  const question = quiz.questions[currentQ];
  const formatTime = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const backTarget = currentModule ? 'module' : 'dashboard';

  const finishQuiz = () => {
    clearInterval(timerRef.current);
    const finalAnswers = { ...answers };
    const score = quiz.questions.filter(q => finalAnswers[q.id] === q.correct).length;
    saveQuizScore(quiz.id, score, quiz.questions.length);
    setPhase('results');
  };

  const handleSelect = (key) => {
    if (revealed) return;
    setSelected(key);
  };

  const handleReveal = () => {
    if (!selected) return;
    setAnswers(prev => ({ ...prev, [question.id]: selected }));
    setRevealed(true);
  };

  const handleNext = () => {
    if (currentQ + 1 < quiz.questions.length) {
      setCurrentQ(c => c + 1);
      setSelected(null);
      setRevealed(false);
    } else {
      finishQuiz();
    }
  };

  const handleStart = () => {
    setPhase('quiz');
    setCurrentQ(0);
    setAnswers({});
    setSelected(null);
    setRevealed(false);
    setTimeLeft(quiz.timeLimit);
  };

  const handleRetake = () => {
    setPhase('intro');
    setCurrentQ(0);
    setAnswers({});
    setSelected(null);
    setRevealed(false);
    setTimeLeft(quiz.timeLimit);
  };

  if (phase === 'intro') {
    return <QuizIntro quiz={quiz} module={module} onStart={handleStart} onBack={() => navigate(backTarget, { currentModule: quiz.moduleId })} />;
  }

  if (phase === 'results') {
    const score = quiz.questions.filter(q => answers[q.id] === q.correct).length;
    return (
      <QuizResults
        quiz={quiz}
        answers={answers}
        score={score}
        total={quiz.questions.length}
        onRetake={handleRetake}
        onBack={() => navigate(backTarget, { currentModule: quiz.moduleId })}
      />
    );
  }

  const progressPct = Math.round(((currentQ) / quiz.questions.length) * 100);
  const isCorrect = revealed && selected === question.correct;
  const isWrong = revealed && selected !== question.correct;

  return (
    <div className="quiz-page">
      <div className="quiz-topbar">
        <div className="quiz-progress-wrap">
          <div className="quiz-progress-bar">
            <div className="quiz-progress-fill" style={{ width: `${progressPct}%`, background: module?.color || '#2563eb' }} />
          </div>
          <span className="quiz-progress-text">Question {currentQ + 1} of {quiz.questions.length}</span>
        </div>
        <div className={`quiz-timer ${timeLeft < 60 ? 'timer-urgent' : ''}`}>
          ⏱ {formatTime(timeLeft)}
        </div>
      </div>

      <div className="quiz-main">
        <div className="quiz-question-card">
          <div className="quiz-q-number">
            Question {currentQ + 1}
            <span className="quiz-difficulty-tag" data-level={quiz.difficulty}>{quiz.difficulty}</span>
          </div>
          <h2 className="quiz-question-text">{question.text}</h2>

          <div className="quiz-options">
            {Object.entries(question.options).map(([key, val]) => {
              let optClass = 'quiz-option';
              if (selected === key && !revealed) optClass += ' selected';
              if (revealed && key === question.correct) optClass += ' correct';
              if (revealed && selected === key && key !== question.correct) optClass += ' wrong';
              return (
                <button key={key} className={optClass} onClick={() => handleSelect(key)} disabled={revealed}>
                  <span className="opt-letter">{key}</span>
                  <span className="opt-text">{val}</span>
                  {revealed && key === question.correct && <span className="opt-result-icon">✓</span>}
                  {revealed && selected === key && key !== question.correct && <span className="opt-result-icon">✗</span>}
                </button>
              );
            })}
          </div>

          {!revealed ? (
            <button
              className="btn btn-primary btn-lg quiz-submit-btn"
              onClick={handleReveal}
              disabled={!selected}
              style={{ background: module?.color }}
            >
              Submit Answer
            </button>
          ) : (
            <div className="quiz-feedback">
              <div className={`feedback-banner ${isCorrect ? 'feedback-correct' : 'feedback-wrong'}`}>
                <span className="feedback-icon">{isCorrect ? '🎉' : '❌'}</span>
                <div>
                  <strong>{isCorrect ? 'Correct!' : 'Not quite right.'}</strong>
                  {isWrong && (
                    <div className="rajiv-feedback">{getRajivInsult()}</div>
                  )}
                </div>
              </div>
              <div className="explanation-box">
                <strong>💡 Explanation:</strong>
                <p>{question.explanation}</p>
              </div>
              <button className="btn btn-primary btn-lg" onClick={handleNext} style={{ background: module?.color }}>
                {currentQ + 1 < quiz.questions.length ? 'Next Question →' : '🏆 See Results'}
              </button>
            </div>
          )}
        </div>

        <div className="quiz-sidebar">
          <div className="quiz-score-tracker">
            <h4>Current Score</h4>
            <div className="score-display">
              {quiz.questions.slice(0, currentQ + (revealed ? 1 : 0)).map((q, i) => {
                const ans = i < currentQ ? answers[q.id] : (revealed ? answers[q.id] : null);
                const wasCurrent = i === currentQ && revealed;
                const res = wasCurrent ? selected : ans;
                const isC = res === q.correct;
                return (
                  <span key={q.id} className={`score-dot ${ans || wasCurrent ? (isC ? 'dot-correct' : 'dot-wrong') : 'dot-pending'}`} />
                );
              })}
              {quiz.questions.slice(currentQ + (revealed ? 1 : 0)).map((q) => (
                <span key={q.id} className="score-dot dot-pending" />
              ))}
            </div>
            <div className="score-stats">
              <span className="score-correct">
                ✓ {quiz.questions.filter(q => answers[q.id] === q.correct).length} correct
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
