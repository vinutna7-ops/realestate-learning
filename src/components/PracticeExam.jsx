import React, { useState, useEffect, useMemo } from 'react';
import { quizzes } from '../data/quizzes';
import { quizExtras } from '../data/quizExtras';
import { curriculum } from '../data/curriculum';
import { useApp } from '../context/AppContext';

const EXAM_SIZE = 50;
const TIME_LIMIT = 60 * 60; // 60 minutes in seconds

const MODULE_MAP = {};
curriculum.forEach(m => { MODULE_MAP[m.id] = m; });

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function normalizeQuestion(question, moduleId, quizId) {
  const optionsArray = Object.values(question.options);
  return {
    ...question,
    question: question.text,
    options: optionsArray,
    answer: question.options[question.correct],
    _module: moduleId,
    _quiz: quizId,
  };
}

function buildExam(size, filterModuleId) {
  const allQ = [];
  quizzes.forEach(q => {
    if (filterModuleId && q.moduleId !== filterModuleId) return;
    q.questions.forEach(question => {
      allQ.push(normalizeQuestion(question, q.moduleId, q.id));
    });
    if (filterModuleId && quizExtras[q.moduleId]) {
      quizExtras[q.moduleId].forEach(question => {
        allQ.push(normalizeQuestion(question, q.moduleId, q.id));
      });
    }
  });
  return shuffle(allQ).slice(0, Math.min(size, allQ.length));
}

function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

export default function PracticeExam() {
  const { addPoints, currentModule } = useApp();
  const [mode, setMode] = useState('setup'); // setup | exam | review
  const [selectedModule, setSelectedModule] = useState(currentModule || '');
  const [examSize, setExamSize] = useState(EXAM_SIZE);
  const [timed, setTimed] = useState(true);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [current, setCurrent] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [flagged, setFlagged] = useState(new Set());
  const [submitted, setSubmitted] = useState(false);

  const totalQ = useMemo(() => {
    let n = 0;
    quizzes.forEach(q => { n += q.questions.length; });
    return n;
  }, []);

  const availableQ = useMemo(() => {
    if (!selectedModule) return totalQ;
    const quiz = quizzes.find(q => q.moduleId === selectedModule);
    return quiz ? quiz.questions.length : 0;
  }, [selectedModule, totalQ]);

  useEffect(() => {
    if (mode !== 'exam' || !timed || submitted) return;
    if (timeLeft <= 0) { submitExam(); return; }
    const t = setTimeout(() => setTimeLeft(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [mode, timed, timeLeft, submitted]);

  function startExam() {
    const qs = buildExam(examSize, selectedModule || null);
    setQuestions(qs);
    setAnswers({});
    setCurrent(0);
    setTimeLeft(examSize * 72); // ~72 seconds per question
    setFlagged(new Set());
    setSubmitted(false);
    setMode('exam');
  }

  function selectAnswer(qIdx, choice) {
    if (submitted) return;
    setAnswers(a => ({ ...a, [qIdx]: choice }));
  }

  function toggleFlag(qIdx) {
    setFlagged(f => {
      const n = new Set(f);
      n.has(qIdx) ? n.delete(qIdx) : n.add(qIdx);
      return n;
    });
  }

  function submitExam() {
    if (submitted) return;
    setSubmitted(true);
    const correct = questions.filter((q, i) => answers[i] === q.answer).length;
    const pct = Math.round((correct / questions.length) * 100);
    if (pct >= 70) addPoints(100);
    setMode('review');
  }

  // Setup
  if (mode === 'setup') {
    const actualSize = Math.min(examSize, availableQ);
    return (
      <div className="pe-page">
        <div className="pe-setup">
          <h1 className="pe-setup-title">📝 Practice Exam</h1>
          <p className="pe-setup-sub">Choose a module or test across all {totalQ} questions</p>

          <div className="pe-module-grid">
            <button
              className={`pe-module-card pe-module-all ${selectedModule === '' ? 'is-selected' : ''}`}
              onClick={() => setSelectedModule('')}
            >
              <span className="pe-mc-icon">📚</span>
              <span className="pe-mc-title">All Modules</span>
              <span className="pe-mc-count">{totalQ} questions</span>
            </button>
            {quizzes.map(q => {
              const mod = MODULE_MAP[q.moduleId];
              const color = mod ? mod.color : '#64748b';
              const icon = mod ? mod.icon : '📝';
              const isSelected = selectedModule === q.moduleId;
              return (
                <button
                  key={q.moduleId}
                  className={`pe-module-card ${isSelected ? 'is-selected' : ''}`}
                  style={isSelected ? { borderColor: color, background: color + '12' } : {}}
                  onClick={() => setSelectedModule(q.moduleId)}
                >
                  <span className="pe-mc-icon">{icon}</span>
                  <span className="pe-mc-title">{q.title.replace(' Quiz', '')}</span>
                  <span className="pe-mc-count" style={isSelected ? { color } : {}}>{q.questions.length} questions</span>
                </button>
              );
            })}
          </div>

          <div className="pe-setup-form">
            <div className="pe-field">
              <label className="pe-label">Number of Questions</label>
              <div className="pe-size-btns">
                {[10, 25, 50, availableQ].filter((n, i, arr) => arr.indexOf(n) === i && n <= availableQ).map(n => (
                  <button
                    key={n}
                    className={`pe-size-btn ${examSize === n ? 'active' : ''}`}
                    onClick={() => setExamSize(n)}
                  >
                    {n === availableQ && n !== 10 && n !== 25 && n !== 50 ? 'All' : n}
                  </button>
                ))}
              </div>
            </div>

            <div className="pe-field">
              <label className="pe-label">Timed Mode</label>
              <div className="pe-toggle-row">
                <button
                  className={`pe-toggle-btn ${timed ? 'active' : ''}`}
                  onClick={() => setTimed(true)}
                >
                  ⏱ Timed
                </button>
                <button
                  className={`pe-toggle-btn ${!timed ? 'active' : ''}`}
                  onClick={() => setTimed(false)}
                >
                  📖 Untimed
                </button>
              </div>
            </div>

            <div className="pe-info-box">
              <div>Questions: <strong>{actualSize}</strong></div>
              {timed && <div>Time: <strong>{formatTime(actualSize * 72)}</strong></div>}
              <div>Passing Score: <strong>70%</strong></div>
              <div>Reward: <strong>100 pts if passed</strong></div>
            </div>

            <button className="btn btn-primary pe-start-btn" onClick={startExam}>
              Begin Practice Exam
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Review
  if (mode === 'review') {
    const correct = questions.filter((q, i) => answers[i] === q.answer).length;
    const pct = Math.round((correct / questions.length) * 100);
    const passed = pct >= 70;
    return (
      <div className="pe-page">
        <div className="pe-review">
          <div className={`pe-result-banner ${passed ? 'passed' : 'failed'}`}>
            <div className="pe-result-icon">{passed ? '🎉' : '📚'}</div>
            <h2>{passed ? 'Passed!' : 'Keep Studying'}</h2>
            <div className="pe-result-score">{pct}%</div>
            <p>{correct} / {questions.length} correct</p>
            {passed && <p className="pe-points-earned">+100 points earned!</p>}
          </div>

          <div className="pe-review-actions">
            <button className="btn btn-primary" onClick={() => setMode('setup')}>New Exam</button>
          </div>

          <h3 className="pe-review-heading">Answer Review</h3>
          {questions.map((q, i) => {
            const userAnswer = answers[i];
            const isCorrect = userAnswer === q.answer;
            return (
              <div key={i} className={`pe-review-item ${isCorrect ? 'correct' : 'wrong'}`}>
                <div className="pe-review-q">
                  <span className="pe-review-num">{i + 1}</span>
                  <span className="pe-review-status">{isCorrect ? '✓' : '✗'}</span>
                  <span className="pe-review-text">{q.question}</span>
                </div>
                <div className="pe-review-choices">
                  {q.options.map(opt => (
                    <div
                      key={opt}
                      className={`pe-review-choice ${
                        opt === q.answer ? 'is-correct' :
                        opt === userAnswer && !isCorrect ? 'is-wrong' : ''
                      }`}
                    >
                      {opt === q.answer ? '✓' : opt === userAnswer && !isCorrect ? '✗' : '○'} {opt}
                    </div>
                  ))}
                </div>
                {q.explanation && (
                  <div className="pe-review-exp">{q.explanation}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Exam
  const q = questions[current];
  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / questions.length) * 100;
  const timeWarning = timed && timeLeft < 300;

  return (
    <div className="pe-page">
      <div className="pe-exam-header">
        <div className="pe-exam-left">
          <span className="pe-q-counter">{current + 1} / {questions.length}</span>
          <span className="pe-answered">{answeredCount} answered</span>
        </div>
        <div className="pe-exam-right">
          {timed && (
            <span className={`pe-timer ${timeWarning ? 'warning' : ''}`}>
              ⏱ {formatTime(timeLeft)}
            </span>
          )}
          <button className="btn btn-sm btn-danger" onClick={submitExam}>
            Submit Exam
          </button>
        </div>
      </div>

      <div className="pe-progress-bar">
        <div className="pe-progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="pe-question-area">
        <div className="pe-question-top">
          <span className="pe-q-num">Q{current + 1}.</span>
          <button
            className={`pe-flag-btn ${flagged.has(current) ? 'flagged' : ''}`}
            onClick={() => toggleFlag(current)}
          >
            {flagged.has(current) ? '🚩 Flagged' : '⚑ Flag'}
          </button>
        </div>
        <p className="pe-question-text">{q.question}</p>

        <div className="pe-options">
          {q.options.map(opt => (
            <button
              key={opt}
              className={`pe-option ${answers[current] === opt ? 'selected' : ''}`}
              onClick={() => selectAnswer(current, opt)}
            >
              <span className="pe-option-dot" />
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="pe-nav">
        <button
          className="btn btn-outline btn-sm"
          disabled={current === 0}
          onClick={() => setCurrent(c => c - 1)}
        >
          ← Prev
        </button>

        <div className="pe-dot-nav">
          {questions.map((_, i) => (
            <button
              key={i}
              className={`pe-dot ${answers[i] !== undefined ? 'answered' : ''} ${flagged.has(i) ? 'flagged' : ''} ${i === current ? 'active' : ''}`}
              onClick={() => setCurrent(i)}
              title={`Q${i + 1}${flagged.has(i) ? ' (flagged)' : ''}`}
            />
          ))}
        </div>

        {current < questions.length - 1 ? (
          <button
            className="btn btn-primary btn-sm"
            onClick={() => setCurrent(c => c + 1)}
          >
            Next →
          </button>
        ) : (
          <button className="btn btn-primary btn-sm" onClick={submitExam}>
            Submit
          </button>
        )}
      </div>
    </div>
  );
}
