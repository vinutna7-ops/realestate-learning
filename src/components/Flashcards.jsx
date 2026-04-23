import React, { useState, useMemo } from 'react';
import { curriculum } from '../data/curriculum';
import { useApp } from '../context/AppContext';

// Build deck from glossary terms across all lessons
function buildDeck(filterModule) {
  const cards = [];
  curriculum.forEach(module => {
    if (filterModule && module.id !== filterModule) return;
    module.lessons.forEach(lesson => {
      if (lesson.glossary) {
        lesson.glossary.forEach(item => {
          cards.push({
            id: `${module.id}-${lesson.id}-${item.term}`,
            term: item.term,
            definition: item.definition,
            module: module.title,
            moduleId: module.id,
            moduleColor: module.color,
            moduleIcon: module.icon,
          });
        });
      }
    });
  });
  return cards;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Flashcards() {
  const { currentModule } = useApp();
  const [selectedModule, setSelectedModule] = useState(currentModule || '');
  const [deck, setDeck] = useState(null);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState([]);
  const [unknown, setUnknown] = useState([]);
  const [done, setDone] = useState(false);

  const modulesWithGlossary = useMemo(() => {
    return curriculum.filter(m => m.lessons.some(l => l.glossary && l.glossary.length > 0));
  }, []);

  const totalTerms = useMemo(() => buildDeck('').length, []);

  function startSession() {
    const cards = shuffle(buildDeck(selectedModule || null));
    if (cards.length === 0) return;
    setDeck(cards);
    setIdx(0);
    setFlipped(false);
    setKnown([]);
    setUnknown([]);
    setDone(false);
  }

  function markKnown() {
    setKnown(k => [...k, deck[idx]]);
    advance();
  }

  function markUnknown() {
    setUnknown(u => [...u, deck[idx]]);
    advance();
  }

  function advance() {
    setFlipped(false);
    if (idx + 1 >= deck.length) {
      setDone(true);
    } else {
      setIdx(i => i + 1);
    }
  }

  function reviewUnknown() {
    const cards = shuffle(unknown);
    setDeck(cards);
    setIdx(0);
    setFlipped(false);
    setKnown([]);
    setUnknown([]);
    setDone(false);
  }

  function restart() {
    setDeck(null);
    setDone(false);
  }

  // Done screen
  if (done && deck) {
    const pct = Math.round((known.length / deck.length) * 100);
    return (
      <div className="fc-page">
        <div className="fc-done-card">
          <div className="fc-done-icon">{pct >= 80 ? '🎉' : pct >= 50 ? '📚' : '💪'}</div>
          <h2>Session Complete!</h2>
          <p className="fc-done-sub">{deck.length} cards reviewed</p>
          <div className="fc-done-stats">
            <div className="fc-done-stat fc-known">
              <span className="fds-num">{known.length}</span>
              <span className="fds-lbl">Got it ✓</span>
            </div>
            <div className="fc-done-stat fc-pct">
              <span className="fds-num">{pct}%</span>
              <span className="fds-lbl">Score</span>
            </div>
            <div className="fc-done-stat fc-unknown">
              <span className="fds-num">{unknown.length}</span>
              <span className="fds-lbl">Review ✗</span>
            </div>
          </div>
          <div className="fc-done-actions">
            {unknown.length > 0 && (
              <button className="btn btn-primary" onClick={reviewUnknown}>
                Review {unknown.length} Missed Cards
              </button>
            )}
            <button className="btn btn-outline" onClick={restart}>New Session</button>
          </div>
        </div>
      </div>
    );
  }

  // Active session
  if (deck) {
    const card = deck[idx];
    const progress = ((idx) / deck.length) * 100;
    return (
      <div className="fc-page">
        <div className="fc-header">
          <button className="btn btn-sm btn-outline" onClick={restart}>← Exit</button>
          <div className="fc-header-info">
            <span className="fc-module-tag" style={{ background: card.moduleColor + '20', color: card.moduleColor }}>
              {card.moduleIcon} {card.module}
            </span>
            <span className="fc-counter">{idx + 1} / {deck.length}</span>
          </div>
        </div>

        <div className="fc-progress-bar">
          <div className="fc-progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="fc-score-row">
          <span className="fc-score-known">✓ {known.length}</span>
          <span className="fc-score-unknown">✗ {unknown.length}</span>
        </div>

        <div
          className={`fc-card ${flipped ? 'is-flipped' : ''}`}
          onClick={() => setFlipped(f => !f)}
        >
          <div className="fc-card-inner">
            <div className="fc-card-front">
              <div className="fc-card-label">TERM</div>
              <div className="fc-card-term">{card.term}</div>
              <div className="fc-card-hint">tap to reveal →</div>
            </div>
            <div className="fc-card-back">
              <div className="fc-card-label">DEFINITION</div>
              <div className="fc-card-def">{card.definition}</div>
            </div>
          </div>
        </div>

        {flipped && (
          <div className="fc-actions">
            <button className="fc-btn-unknown" onClick={markUnknown}>✗ Still Learning</button>
            <button className="fc-btn-known" onClick={markKnown}>✓ Got It</button>
          </div>
        )}
        {!flipped && (
          <p className="fc-tap-hint">Tap the card to see the definition</p>
        )}
      </div>
    );
  }

  // Setup screen
  return (
    <div className="fc-page">
      <div className="fc-setup">
        <h1 className="fc-setup-title">🃏 Flashcards</h1>
        <p className="fc-setup-sub">Pick a module to study or review all {totalTerms} terms at once</p>

        <div className="fc-module-grid">
          <button
            className={`fc-module-card fc-module-all ${selectedModule === '' ? 'is-selected' : ''}`}
            onClick={() => { setSelectedModule(''); }}
          >
            <span className="fc-mc-icon">📚</span>
            <span className="fc-mc-title">All Modules</span>
            <span className="fc-mc-count">{totalTerms} terms</span>
          </button>

          {modulesWithGlossary.map(m => {
            const count = m.lessons.reduce((n, l) => n + (l.glossary ? l.glossary.length : 0), 0);
            return (
              <button
                key={m.id}
                className={`fc-module-card ${selectedModule === m.id ? 'is-selected' : ''}`}
                style={selectedModule === m.id ? { borderColor: m.color, background: m.color + '12' } : {}}
                onClick={() => setSelectedModule(m.id)}
              >
                <span className="fc-mc-icon">{m.icon}</span>
                <span className="fc-mc-title">{m.title}</span>
                <span className="fc-mc-count" style={selectedModule === m.id ? { color: m.color } : {}}>{count} terms</span>
              </button>
            );
          })}
        </div>

        <button className="btn btn-primary fc-start-btn" onClick={startSession}>
          Start Flashcards
        </button>

        <div className="fc-tip-box">
          <strong>How it works:</strong> Tap a card to flip it. Mark each term as "Got It" or "Still Learning". At the end, review missed cards until you master them all.
        </div>
      </div>
    </div>
  );
}
