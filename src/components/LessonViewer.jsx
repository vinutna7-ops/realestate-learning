import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useApp } from '../context/AppContext';

const HIGHLIGHT_COLORS = [
  { color: '#fde68a', label: 'Yellow' },
  { color: '#bbf7d0', label: 'Green' },
  { color: '#fecdd3', label: 'Pink' },
  { color: '#bfdbfe', label: 'Blue' },
];

function HighlightToolbar({ position, onHighlight, onClose }) {
  if (!position) return null;
  return (
    <div className="highlight-toolbar" style={{ top: position.y, left: position.x }}>
      {HIGHLIGHT_COLORS.map(({ color, label }) => (
        <button
          key={color}
          className="highlight-color-btn"
          style={{ background: color }}
          title={label}
          onMouseDown={e => { e.preventDefault(); onHighlight(color); }}
        />
      ))}
      <button className="highlight-remove-btn" onMouseDown={e => { e.preventDefault(); onClose(); }} title="Cancel">✕</button>
    </div>
  );
}
import { curriculum } from '../data/curriculum';
import { statesData } from '../data/states';

function renderContent(content) {
  const lines = content.trim().split('\n');
  const elements = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith('## ')) {
      elements.push(<h3 key={i} className="lesson-h2">{line.replace('## ', '')}</h3>);
    } else if (line.startsWith('**') && line.endsWith('**')) {
      const text = line.replace(/\*\*/g, '');
      elements.push(<p key={i} className="lesson-bold-line"><strong>{text}</strong></p>);
    } else if (line.startsWith('- ')) {
      const listItems = [line.replace('- ', '')];
      while (i + 1 < lines.length && lines[i + 1].startsWith('- ')) {
        i++;
        listItems.push(lines[i].replace('- ', ''));
      }
      elements.push(
        <ul key={i} className="lesson-list">
          {listItems.map((item, idx) => {
            const parts = item.split(/\*\*(.*?)\*\*/g);
            return (
              <li key={idx}>
                {parts.map((p, pi) => pi % 2 === 1 ? <strong key={pi}>{p}</strong> : p)}
              </li>
            );
          })}
        </ul>
      );
    } else if (line.startsWith('| ')) {
      const tableLines = [line];
      while (i + 1 < lines.length && lines[i + 1].startsWith('| ')) {
        i++;
        tableLines.push(lines[i]);
      }
      const rows = tableLines.filter(r => !r.match(/^\|[-| ]+\|$/));
      elements.push(
        <div key={i} className="lesson-table-wrap">
          <table className="lesson-table">
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri}>
                  {row.split('|').filter(c => c.trim()).map((cell, ci) => (
                    ri === 0
                      ? <th key={ci}>{cell.trim()}</th>
                      : <td key={ci}>{cell.trim()}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    } else if (line.trim()) {
      const parts = line.split(/\*\*(.*?)\*\*/g);
      elements.push(
        <p key={i} className="lesson-para">
          {parts.map((p, pi) => pi % 2 === 1 ? <strong key={pi}>{p}</strong> : p)}
        </p>
      );
    }
    i++;
  }
  return elements;
}

function StateCallout({ moduleId, lessonId, stateData }) {
  if (!stateData) return null;

  const getLandlordLaw = (laws) =>
    laws.find(l => l.name.toLowerCase().includes('landlord') || l.name.toLowerCase().includes('tenant'));

  const getAttyState = (contracts) => contracts.attorneyReview &&
    (contracts.attorneyReview.toLowerCase().includes('required') ||
     contracts.attorneyReview.toLowerCase().includes('attorney state') ||
     contracts.attorneyReview.toLowerCase().includes('mandatory'));

  const callouts = {
    licensing: () => ({
      icon: '📜',
      title: `${stateData.name} Licensing Requirements`,
      rows: [
        { label: 'Pre-License Education', value: `${stateData.licensing.preEducationHours} hours` },
        { label: 'Passing Score', value: stateData.licensing.passingScore },
        { label: 'Application Fee', value: stateData.licensing.applicationFee },
        { label: 'License Renewal', value: stateData.licensing.licenseRenewal },
        { label: 'Continuing Education', value: stateData.licensing.continuingEducation },
        stateData.licensing.brokerRequirements && {
          label: 'Broker Experience Required',
          value: stateData.licensing.brokerRequirements.experienceRequired
        }
      ].filter(Boolean),
      note: stateData.licensing.brokerRequirements?.note
    }),

    ethics: () => ({
      icon: '⚖️',
      title: `${stateData.name} License & Ethics Context`,
      rows: [
        { label: 'Continuing Education', value: stateData.licensing.continuingEducation },
        { label: 'Renewal Period', value: stateData.licensing.licenseRenewal },
      ],
      note: stateData.uniqueFacts[0]
    }),

    career: () => ({
      icon: '🚀',
      title: `Starting Your Career in ${stateData.name}`,
      rows: [
        { label: 'Hours Required', value: `${stateData.licensing.preEducationHours} pre-license hours` },
        { label: 'Exam', value: Array.isArray(stateData.licensing.examParts) ? stateData.licensing.examParts.join(' + ') : stateData.licensing.examParts },
        { label: 'Application Fee', value: stateData.licensing.applicationFee },
        { label: 'Renewal', value: stateData.licensing.licenseRenewal },
      ],
      note: stateData.licensing.brokerRequirements?.note
    }),

    contracts: () => ({
      icon: '📝',
      title: `${stateData.name} Contract Practices`,
      rows: [
        { label: 'Standard Forms', value: stateData.contracts.standardForms },
        { label: 'Attorney Review', value: stateData.contracts.attorneyReview },
        { label: 'Escrow Agent', value: stateData.contracts.escrowAgent },
        { label: 'Dual Agency', value: stateData.contracts.dualAgency },
      ],
      note: getAttyState(stateData.contracts) ? `⚠️ ${stateData.name} is an attorney state — an attorney must be involved in closings.` : null
    }),

    closing: () => ({
      icon: '🔑',
      title: `${stateData.name} Closing Process`,
      rows: [
        { label: 'Closing Practice', value: stateData.contracts.closingPractice },
        { label: 'Escrow Agent', value: stateData.contracts.escrowAgent },
        { label: 'Attorney Required', value: getAttyState(stateData.contracts) ? 'YES — Attorney closing state' : 'Not required; title company handles closing' },
      ],
      note: getAttyState(stateData.contracts) ? `⚠️ ${stateData.name} requires a licensed attorney to conduct real estate closings.` : `In ${stateData.name}, a title or escrow company typically handles the closing.`
    }),

    'buying-process': () => ({
      icon: '🏠',
      title: `Buying a Home in ${stateData.name}`,
      rows: [
        { label: 'Contract Forms', value: stateData.contracts.standardForms },
        { label: 'Attorney Review', value: stateData.contracts.attorneyReview },
        { label: 'Closing Practice', value: stateData.contracts.closingPractice },
        { label: 'Transfer Tax (Buyer)', value: typeof stateData.taxes.transferTax === 'object' ? Object.values(stateData.taxes.transferTax).join('; ') : stateData.taxes.transferTax },
      ],
      note: null
    }),

    'selling-process': () => ({
      icon: '🏷️',
      title: `Selling a Home in ${stateData.name}`,
      rows: [
        { label: 'Transfer Tax', value: typeof stateData.taxes.transferTax === 'object' ? Object.entries(stateData.taxes.transferTax).map(([k,v])=>`${k}: ${v}`).join(' | ') : stateData.taxes.transferTax },
        { label: 'Capital Gains', value: stateData.taxes.capitalGains },
        { label: 'Dual Agency', value: stateData.contracts.dualAgency },
        { label: 'Attorney Required', value: getAttyState(stateData.contracts) ? 'YES' : 'No' },
      ],
      note: null
    }),

    'taxes-legal': () => ({
      icon: '💰',
      title: `${stateData.name} Property Taxes & Key Laws`,
      rows: [
        { label: 'Property Tax Rate', value: stateData.taxes.propertyTaxRate },
        { label: 'Capital Gains', value: stateData.taxes.capitalGains },
        { label: 'Transfer Tax', value: typeof stateData.taxes.transferTax === 'object' ? Object.entries(stateData.taxes.transferTax).map(([k,v])=>`${k}: ${v}`).join('; ') : stateData.taxes.transferTax },
      ],
      note: stateData.taxes.note || null,
      laws: stateData.laws.slice(0, 3)
    }),

    financing: () => ({
      icon: '🏦',
      title: `Financing in ${stateData.name}`,
      rows: [
        { label: 'Closing Practice', value: stateData.contracts.closingPractice },
        { label: 'Escrow Agent', value: stateData.contracts.escrowAgent },
      ],
      note: `${stateData.name} median home price: ${stateData.marketStats.medianHomePrice}`
    }),

    rentals: () => {
      const ll = getLandlordLaw(stateData.laws);
      return {
        icon: '🏘️',
        title: `${stateData.name} Landlord-Tenant Law`,
        rows: ll ? [{ label: ll.name, value: ll.description }] : [],
        note: stateData.uniqueFacts.find(f => f.toLowerCase().includes('landlord') || f.toLowerCase().includes('tenant') || f.toLowerCase().includes('rent') || f.toLowerCase().includes('evict')) || null
      };
    },

    'property-management': () => {
      const ll = getLandlordLaw(stateData.laws);
      return {
        icon: '🔧',
        title: `${stateData.name} Property Management Rules`,
        rows: ll ? [{ label: ll.name, value: ll.description }] : [],
        note: `Property tax rate in ${stateData.name}: ${stateData.taxes.propertyTaxRate}`
      };
    },

    investing: () => ({
      icon: '📊',
      title: `Investing in ${stateData.name}`,
      rows: [
        { label: 'Property Tax Rate', value: stateData.taxes.propertyTaxRate },
        { label: 'Transfer Tax', value: typeof stateData.taxes.transferTax === 'object' ? Object.values(stateData.taxes.transferTax)[0] : stateData.taxes.transferTax },
        { label: 'Median Home Price', value: stateData.marketStats.medianHomePrice },
        { label: '5-Year Appreciation', value: stateData.marketStats.appreciation5yr },
        { label: 'Vacancy Rate', value: stateData.marketStats.rentVacancyRate },
        { label: 'Top Markets', value: stateData.marketStats.topMarkets.join(', ') },
      ],
      note: stateData.marketStats.insight
    }),

    'math-financial': () => ({
      icon: '🧮',
      title: `${stateData.name} Market Numbers`,
      rows: [
        { label: 'Median Home Price', value: stateData.marketStats.medianHomePrice },
        { label: '5-Year Appreciation', value: stateData.marketStats.appreciation5yr },
        { label: 'Property Tax Rate', value: stateData.taxes.propertyTaxRate },
        { label: 'Capital Gains Treatment', value: stateData.taxes.capitalGains },
      ],
      note: stateData.marketStats.insight
    }),

    commercial: () => ({
      icon: '🏢',
      title: `Commercial Real Estate in ${stateData.name}`,
      rows: [
        { label: 'Transfer Tax', value: typeof stateData.taxes.transferTax === 'object' ? Object.values(stateData.taxes.transferTax)[0] : stateData.taxes.transferTax },
        { label: 'Capital Gains', value: stateData.taxes.capitalGains },
        { label: 'Top Markets', value: stateData.marketStats.topMarkets.join(', ') },
      ],
      note: stateData.marketStats.insight
    }),

    inspections: () => {
      const disclosureLaw = stateData.laws.find(l => l.name.toLowerCase().includes('disclosure'));
      return {
        icon: '🔍',
        title: `${stateData.name} Disclosure Requirements`,
        rows: disclosureLaw ? [{ label: disclosureLaw.name, value: disclosureLaw.description }] : [],
        note: stateData.uniqueFacts.find(f => f.toLowerCase().includes('disclos') || f.toLowerCase().includes('inspect')) || null
      };
    },

    environmental: () => ({
      icon: '🌿',
      title: `Environmental Disclosures in ${stateData.name}`,
      rows: stateData.laws.filter(l =>
        l.name.toLowerCase().includes('radon') ||
        l.name.toLowerCase().includes('lead') ||
        l.name.toLowerCase().includes('flood') ||
        l.name.toLowerCase().includes('natural') ||
        l.name.toLowerCase().includes('hazard') ||
        l.name.toLowerCase().includes('permafrost') ||
        l.name.toLowerCase().includes('water')
      ).map(l => ({ label: l.name, value: l.description })),
      note: stateData.uniqueFacts.find(f =>
        f.toLowerCase().includes('flood') || f.toLowerCase().includes('fire') ||
        f.toLowerCase().includes('water') || f.toLowerCase().includes('radon') ||
        f.toLowerCase().includes('insurance')
      ) || null
    }),

    distressed: () => ({
      icon: '🏚️',
      title: `Distressed Properties in ${stateData.name}`,
      rows: [
        { label: 'Foreclosure Type', value: stateData.laws.find(l => l.name.toLowerCase().includes('foreclos'))?.name || 'See state statutes' },
        { label: 'Transfer Tax', value: typeof stateData.taxes.transferTax === 'object' ? Object.values(stateData.taxes.transferTax)[0] : stateData.taxes.transferTax },
      ],
      note: stateData.uniqueFacts[0] || null
    }),

    'agency-law': () => ({
      icon: '🤝',
      title: `Agency Law in ${stateData.name}`,
      rows: [
        { label: 'Dual Agency', value: stateData.contracts.dualAgency },
        { label: 'Attorney Closing', value: getAttyState(stateData.contracts) ? 'Yes — attorney closing state' : 'Not required' },
        { label: 'Standard Forms', value: stateData.contracts.standardForms },
      ],
      note: stateData.uniqueFacts.find(f => f.toLowerCase().includes('attorney') || f.toLowerCase().includes('agent') || f.toLowerCase().includes('agency')) || stateData.uniqueFacts[0]
    }),

    'property-ownership-title': () => ({
      icon: '📋',
      title: `Title & Ownership in ${stateData.name}`,
      rows: [
        { label: 'Attorney Required', value: getAttyState(stateData.contracts) ? 'YES — attorney closing state' : 'Not required; title company handles' },
        { label: 'Escrow Agent', value: stateData.contracts.escrowAgent },
        { label: 'Transfer Tax', value: typeof stateData.taxes.transferTax === 'object' ? Object.entries(stateData.taxes.transferTax).map(([k,v])=>`${k}: ${v}`).join(' | ') : stateData.taxes.transferTax },
      ],
      note: getAttyState(stateData.contracts) ? `⚠️ ${stateData.name} requires a licensed attorney to certify title and conduct closings.` : null
    }),

    'government-powers-zoning': () => ({
      icon: '🏛️',
      title: `Land Use & Government Powers in ${stateData.name}`,
      rows: [
        { label: 'Property Tax Rate', value: stateData.taxes.propertyTaxRate },
        { label: 'Key Land Use Law', value: stateData.laws[0]?.name || 'See state statutes' },
      ],
      note: stateData.uniqueFacts.find(f => f.toLowerCase().includes('tax') || f.toLowerCase().includes('zon') || f.toLowerCase().includes('land')) || stateData.uniqueFacts[1]
    }),

    'listing-agreements': () => ({
      icon: '📋',
      title: `Listing Practices in ${stateData.name}`,
      rows: [
        { label: 'Standard Forms', value: stateData.contracts.standardForms },
        { label: 'Dual Agency', value: stateData.contracts.dualAgency },
        { label: 'Transfer Tax (Seller)', value: typeof stateData.taxes.transferTax === 'object' ? Object.values(stateData.taxes.transferTax)[0] : stateData.taxes.transferTax },
      ],
      note: null
    }),

    'federal-real-estate-laws': () => ({
      icon: '⚖️',
      title: `${stateData.name} Fair Housing & Legal Context`,
      rows: [
        { label: 'State License Law', value: stateData.laws[0]?.name || 'See state statutes' },
        { label: 'Disclosure Requirement', value: stateData.laws.find(l => l.name.toLowerCase().includes('disclos'))?.name || 'Yes — required' },
      ],
      note: stateData.uniqueFacts.find(f => f.toLowerCase().includes('disclos') || f.toLowerCase().includes('fair') || f.toLowerCase().includes('law')) || stateData.uniqueFacts[0]
    }),

    'lease-types': () => {
      const ll = getLandlordLaw(stateData.laws);
      return {
        icon: '🏘️',
        title: `Landlord-Tenant Law in ${stateData.name}`,
        rows: ll ? [{ label: ll.name, value: ll.description }] : [{ label: 'See', value: 'State landlord-tenant statutes' }],
        note: stateData.uniqueFacts.find(f => f.toLowerCase().includes('rent') || f.toLowerCase().includes('tenant') || f.toLowerCase().includes('landlord') || f.toLowerCase().includes('evict')) || null
      };
    },

    'prorations-closing-math': () => ({
      icon: '🧮',
      title: `${stateData.name} Closing Costs & Taxes`,
      rows: [
        { label: 'Property Tax Rate', value: stateData.taxes.propertyTaxRate },
        { label: 'Transfer Tax', value: typeof stateData.taxes.transferTax === 'object' ? Object.entries(stateData.taxes.transferTax).map(([k,v])=>`${k}: ${v}`).join(' | ') : stateData.taxes.transferTax },
        { label: 'Attorney Required', value: getAttyState(stateData.contracts) ? 'YES — attorney closing state' : 'No' },
        { label: 'Closing Practice', value: stateData.contracts.closingPractice },
      ],
      note: stateData.taxes.note || null
    }),

    'property-valuation': () => ({
      icon: '📊',
      title: `${stateData.name} Market Data for CMA`,
      rows: [
        { label: 'Median Home Price', value: stateData.marketStats.medianHomePrice },
        { label: '5-Year Appreciation', value: stateData.marketStats.appreciation5yr },
        { label: 'Vacancy Rate', value: stateData.marketStats.rentVacancyRate },
        { label: 'Top Markets', value: stateData.marketStats.topMarkets.join(', ') },
      ],
      note: stateData.marketStats.insight
    }),

    'legal-descriptions': () => ({
      icon: '📐',
      title: `Legal Descriptions in ${stateData.name}`,
      rows: [
        { label: 'State', value: stateData.name },
        { label: 'Primary System', value: ['IL','IN','OH','MI','WI','MN','IA','MO','ND','SD','NE','KS','OK','TX','MT','WY','CO','NM','AZ','UT','NV','ID','WA','OR','CA','AK'].includes(stateData.id) ? 'Government Survey (Township & Range)' : ['ME','NH','VT','NY','PA','VA','NC','SC','GA','AL','TN','KY','WV','MD','DE','RI','CT','MA','NJ','FL','MS','LA','AR'].includes(stateData.id) ? 'Metes & Bounds' : 'Lot & Block (Recorded Plat)' },
        { label: 'Also Used', value: 'Lot & Block for all platted subdivisions' },
      ],
      note: null
    }),
  };

  const factory = callouts[moduleId];
  if (!factory) return null;

  const data = factory();
  const hasRows = data.rows && data.rows.length > 0;
  const hasLaws = data.laws && data.laws.length > 0;
  if (!hasRows && !hasLaws && !data.note) return null;

  return (
    <div className="state-callout-box">
      <div className="scb-header">
        <span className="scb-icon">{data.icon}</span>
        <span className="scb-title">{data.title}</span>
        <span className="scb-badge">{stateData.flag} {stateData.id}</span>
      </div>
      {hasRows && (
        <div className="scb-rows">
          {data.rows.map((r, i) => (
            <div key={i} className="scb-row">
              <span className="scb-label">{r.label}</span>
              <span className="scb-value">{r.value}</span>
            </div>
          ))}
        </div>
      )}
      {hasLaws && (
        <div className="scb-laws">
          {data.laws.map((l, i) => (
            <div key={i} className="scb-law-item">
              <strong>{l.name}:</strong> {l.description}
            </div>
          ))}
        </div>
      )}
      {data.note && <div className="scb-note">💡 {data.note}</div>}
    </div>
  );
}

export default function LessonViewer() {
  const { currentModule, currentLesson, navigate, completeLesson, isLessonComplete, selectedState } = useApp();
  const stateData = selectedState ? statesData[selectedState] : null;
  const [showGlossary, setShowGlossary] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [toolbar, setToolbar] = useState(null);
  const bodyRef = useRef(null);

  const module = curriculum.find(m => m.id === currentModule);
  const lesson = module?.lessons.find(l => l.id === currentLesson);
  const lessonIndex = module?.lessons.findIndex(l => l.id === currentLesson) ?? 0;
  const nextLesson = module?.lessons[lessonIndex + 1];
  const alreadyDone = isLessonComplete(currentModule, currentLesson);
  const highlightKey = `highlight_${currentModule}_${currentLesson}`;

  useEffect(() => {
    if (!bodyRef.current) return;
    const saved = localStorage.getItem(highlightKey);
    if (saved) bodyRef.current.innerHTML = saved;
  }, [highlightKey]);

  const saveHighlights = useCallback(() => {
    if (bodyRef.current) localStorage.setItem(highlightKey, bodyRef.current.innerHTML);
  }, [highlightKey]);

  const handleMouseUp = useCallback(() => {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed || !selection.toString().trim()) {
      setToolbar(null);
      return;
    }
    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    const bodyRect = bodyRef.current?.getBoundingClientRect();
    if (!bodyRect) return;
    setToolbar({
      x: rect.left - bodyRect.left + rect.width / 2 - 80,
      y: rect.top - bodyRect.top - 44,
    });
  }, []);

  const applyHighlight = useCallback((color) => {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) return;
    try {
      const range = selection.getRangeAt(0);
      const mark = document.createElement('mark');
      mark.style.backgroundColor = color;
      mark.style.borderRadius = '3px';
      mark.style.padding = '1px 0';
      const fragment = range.extractContents();
      mark.appendChild(fragment);
      range.insertNode(mark);
      selection.removeAllRanges();
      saveHighlights();
    } catch {}
    setToolbar(null);
  }, [saveHighlights]);

  if (!module || !lesson) return <div className="error-state">Lesson not found. <button onClick={() => navigate('dashboard')}>Go home</button></div>;

  const handleComplete = () => {
    completeLesson(currentModule, currentLesson);
    setCompleted(true);
  };

  const handleNext = () => {
    if (nextLesson) {
      navigate('lesson', { currentModule, currentLesson: nextLesson.id });
      setCompleted(false);
    } else {
      navigate('module', { currentModule });
    }
  };

  return (
    <div className="lesson-page">
      <div className="lesson-topbar">
        <button className="back-btn" onClick={() => navigate('module', { currentModule })}>
          ← Back to {module.title}
        </button>
        <div className="lesson-topbar-right">
          <span className="lesson-number">Lesson {lessonIndex + 1} of {module.lessons.length}</span>
          {(alreadyDone || completed) && <span className="lesson-done-tag">✅ Completed</span>}
        </div>
      </div>

      <article className="lesson-article">
        <div className="lesson-article-header" style={{ borderColor: module.color }}>
          <div className="lesson-module-tag" style={{ background: module.color + '20', color: module.color }}>
            {module.icon} {module.title}
          </div>
          <h1 className="lesson-title">{lesson.title}</h1>
          <div className="lesson-meta">
            <span>⏱ {lesson.duration}</span>
            <span>🎯 {lesson.keyPoints?.length} key points</span>
            <span>📖 {lesson.glossary?.length} terms</span>
          </div>
        </div>

        <div className="key-points-box" style={{ borderColor: module.color }}>
          <h4 style={{ color: module.color }}>🎯 Key Takeaways</h4>
          <ul>
            {lesson.keyPoints?.map((kp, i) => <li key={i}>{kp}</li>)}
          </ul>
        </div>

        <StateCallout moduleId={currentModule} lessonId={currentLesson} stateData={stateData} />

        <div className="lesson-body-wrap" style={{ position: 'relative' }}>
          <HighlightToolbar position={toolbar} onHighlight={applyHighlight} onClose={() => setToolbar(null)} />
          <div className="lesson-body" ref={bodyRef} onMouseUp={handleMouseUp}>
            {renderContent(lesson.content)}
          </div>
        </div>

        {lesson.glossary && lesson.glossary.length > 0 && (
          <div className="glossary-section">
            <button
              className="glossary-toggle"
              onClick={() => setShowGlossary(!showGlossary)}
              style={{ color: module.color }}
            >
              {showGlossary ? '▼' : '▶'} 📚 Glossary ({lesson.glossary.length} terms)
            </button>
            {showGlossary && (
              <div className="glossary-grid">
                {lesson.glossary.map(g => (
                  <div key={g.term} className="glossary-item">
                    <div className="glossary-term" style={{ color: module.color }}>{g.term}</div>
                    <div className="glossary-def">{g.definition}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </article>

      <div className="lesson-footer">
        {!alreadyDone && !completed ? (
          <div className="lesson-complete-prompt">
            <p>Finished reading this lesson?</p>
            <button className="btn btn-success btn-lg" onClick={handleComplete}>
              ✅ Mark as Complete (+50 pts)
            </button>
          </div>
        ) : (
          <div className="lesson-completed-state">
            <div className="lesson-complete-banner">
              <span>🎉</span>
              <div>
                <strong>Lesson Complete!</strong>
                <p>{completed ? 'You earned +50 points!' : 'You\'ve already completed this lesson.'}</p>
              </div>
            </div>
            <div className="lesson-nav-actions">
              {nextLesson ? (
                <button className="btn btn-primary btn-lg" onClick={handleNext}>
                  Next: {nextLesson.title} →
                </button>
              ) : (
                <button className="btn btn-primary btn-lg" onClick={() => navigate('module', { currentModule })}>
                  🏆 Module Complete! View Summary →
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
