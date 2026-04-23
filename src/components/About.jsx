import React from 'react';
import { useApp } from '../context/AppContext';

export default function About() {
  const { navigate, setupComplete } = useApp();

  return (
    <div className="about-page">

      <div className="about-hero">
        <div className="about-hero-content">
          <div className="about-badge">🏡 Our Story</div>
          <h1>Built with purpose.<br /><span className="gradient-text">In memory of a legacy.</span></h1>
          <p className="about-hero-sub">
            RealEstate is more than a learning platform — it's a tribute to a man who understood
            the power of owning your own piece of the world.
          </p>
        </div>
      </div>

      <div className="about-body">

        <div className="about-card about-card-dedication">
          <div className="acd-candle">🕯️</div>
          <div className="acd-text">
            <h2>In Loving Memory of Abraham Sudhaker Pulavarti</h2>
            <p>
              This platform is dedicated to my grandfather, Abraham Sudhaker Pulavarti — a man who
              owned homes in many different places throughout his life. He understood something most
              people never learn: that real property is not just an asset, it's security, freedom,
              and something you can pass down to the people you love.
            </p>
            <p>
              He may be gone, but the legacy he built and the love he had for home lives on in
              every lesson of this app.
            </p>
            <p className="acd-rest">Rest in peace, Grandpa. This one's for you.</p>
          </div>
        </div>

        <div className="about-split">
          <div className="about-card about-card-david">
            <div className="abt-avatar">DK</div>
            <h2>Made by David Kolagani</h2>
            <p>
              I'm David Kolagani, the developer behind RealEstate. I built this platform from the
              ground up — every lesson, every quiz, every state guide — because I believe that
              financial education shouldn't be locked behind expensive courses or hard-to-find resources.
            </p>
            <p>
              Real estate is one of the most powerful ways to build wealth, and I wanted to make
              understanding it accessible to everyone, no matter where they're starting from.
            </p>
          </div>

          <div className="about-card about-card-dad">
            <div className="abt-icon">💡</div>
            <h2>Inspired by My Dad</h2>
            <p>
              The spark for this project came from my father, Rajiv Kolagani. Watching him navigate
              real estate — the research, the decisions, the process — made me realize how much
              there is to learn, and how little of it is taught clearly.
            </p>
            <p>
              He didn't just inspire me to build this. He inspired me to build something worth being
              proud of.
            </p>
          </div>
        </div>

        <div className="about-card about-card-mission">
          <h2>🎯 The Mission</h2>
          <p>
            RealEstate was built to give every person — whether they want to pass their licensing
            exam, buy their first home, or build a real estate portfolio — a real education. Not
            watered-down tips. Not generic advice. Actual knowledge, state by state, lesson by lesson.
          </p>
          <div className="about-mission-points">
            <div className="amp-item">
              <span className="amp-icon">📚</span>
              <span>Exam-level curriculum covering every topic on the national licensing exam</span>
            </div>
            <div className="amp-item">
              <span className="amp-icon">📍</span>
              <span>All 50 states with real licensing requirements, taxes, and laws</span>
            </div>
            <div className="amp-item">
              <span className="amp-icon">🧠</span>
              <span>Quizzes that actually test understanding, not just memorization</span>
            </div>
            <div className="amp-item">
              <span className="amp-icon">🏆</span>
              <span>Free — because knowledge shouldn't have a paywall</span>
            </div>
          </div>
        </div>

        <div className="about-footer-actions">
          <button
            className="btn btn-primary btn-lg"
            onClick={() => navigate(setupComplete ? 'dashboard' : 'setup')}
          >
            {setupComplete ? '→ Back to Dashboard' : '🚀 Start Learning'}
          </button>
          <button className="btn btn-outline btn-lg" onClick={() => navigate('home')}>
            ← Home
          </button>
        </div>

      </div>
    </div>
  );
}
