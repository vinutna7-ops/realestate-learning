import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { statesData, statesList } from '../data/states';

export default function StateInfo() {
  const { selectedState, navigate } = useApp();
  const [activeState, setActiveState] = useState(selectedState || 'IL');
  const [activeTab, setActiveTab] = useState('overview');

  const state = statesData[activeState];
  const tabs = ['overview', 'licensing', 'taxes', 'laws', 'contracts', 'market'];

  const tabLabels = {
    overview: '📍 Overview',
    licensing: '📜 Licensing',
    taxes: '💰 Taxes',
    laws: '⚖️ Laws',
    contracts: '📝 Contracts',
    market: '📊 Market'
  };

  return (
    <div className="state-info-page">
      <div className="state-info-header">
        <button className="back-btn" onClick={() => navigate('dashboard')}>← Back to Dashboard</button>
        <h1>📍 State-Specific Real Estate Guide</h1>
        <p>State laws, licensing requirements, taxes, and contracts differ dramatically. Know your state.</p>
      </div>

      <div className="state-switcher">
        {Object.values(statesData).map(s => (
          <button
            key={s.id}
            className={`state-sw-btn ${activeState === s.id ? 'active' : ''}`}
            onClick={() => { setActiveState(s.id); setActiveTab('overview'); }}
          >
            <span>{s.flag}</span>
            <span>{s.id}</span>
          </button>
        ))}
      </div>

      {state && (
        <div className="state-content">
          <div className="state-banner-card">
            <div className="sbc-flag">{state.flag}</div>
            <div>
              <h2>{state.name}</h2>
              <p>{state.nickname} · Capital: {state.capital}</p>
            </div>
          </div>

          <div className="state-tabs">
            {tabs.map(tab => (
              <button
                key={tab}
                className={`state-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tabLabels[tab]}
              </button>
            ))}
          </div>

          <div className="state-tab-content">
            {activeTab === 'overview' && (
              <div className="state-overview">
                <h3>🏠 Key Facts for {state.name}</h3>
                <div className="unique-facts-list">
                  {state.uniqueFacts.map((fact, i) => (
                    <div key={i} className="unique-fact-item">
                      <span className="fact-num">{i + 1}</span>
                      <span>{fact}</span>
                    </div>
                  ))}
                </div>

                <h3>📊 Quick Stats</h3>
                <div className="market-quick">
                  <div className="mq-item">
                    <strong>Median Home Price</strong>
                    <span>{state.marketStats.medianHomePrice}</span>
                  </div>
                  <div className="mq-item">
                    <strong>5-Year Appreciation</strong>
                    <span>{state.marketStats.appreciation5yr}</span>
                  </div>
                  <div className="mq-item">
                    <strong>Vacancy Rate</strong>
                    <span>{state.marketStats.rentVacancyRate}</span>
                  </div>
                </div>
                <div className="market-insight">
                  <strong>💡 Market Insight:</strong> {state.marketStats.insight}
                </div>
              </div>
            )}

            {activeTab === 'licensing' && (
              <div className="state-licensing">
                <h3>📜 Licensing Requirements in {state.name}</h3>
                <div className="license-grid">
                  <div className="license-item">
                    <div className="li-label">Pre-Education Hours</div>
                    <div className="li-value">{state.licensing.preEducationHours} hours</div>
                  </div>
                  <div className="license-item">
                    <div className="li-label">Passing Score</div>
                    <div className="li-value">{state.licensing.passingScore}</div>
                  </div>
                  <div className="license-item">
                    <div className="li-label">Application Fee</div>
                    <div className="li-value">{state.licensing.applicationFee}</div>
                  </div>
                  <div className="license-item">
                    <div className="li-label">License Renewal</div>
                    <div className="li-value">{state.licensing.licenseRenewal}</div>
                  </div>
                  <div className="license-item">
                    <div className="li-label">Continuing Education</div>
                    <div className="li-value">{state.licensing.continuingEducation}</div>
                  </div>
                </div>

                <h4>Exam Structure</h4>
                <ul className="license-list">
                  {(Array.isArray(state.licensing.examParts) ? state.licensing.examParts : [state.licensing.examParts]).map((part, i) => (
                    <li key={i}>{part}</li>
                  ))}
                </ul>

                {state.licensing.brokerRequirements && (
                  <>
                    <h4>Broker License Requirements</h4>
                    <div className="broker-req">
                      <p><strong>Experience:</strong> {state.licensing.brokerRequirements.experienceRequired}</p>
                      {state.licensing.brokerRequirements.additionalHours && (
                        <p><strong>Additional Education:</strong> {state.licensing.brokerRequirements.additionalHours}</p>
                      )}
                      {state.licensing.brokerRequirements.note && (
                        <div className="info-note">ℹ️ {state.licensing.brokerRequirements.note}</div>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}

            {activeTab === 'taxes' && (
              <div className="state-taxes">
                <h3>💰 Property Taxes in {state.name}</h3>
                <div className="tax-grid">
                  <div className="tax-item">
                    <div className="tax-label">Property Tax Rate</div>
                    <div className="tax-value">{state.taxes.propertyTaxRate}</div>
                  </div>
                  <div className="tax-item">
                    <div className="tax-label">Capital Gains Treatment</div>
                    <div className="tax-value">{state.taxes.capitalGains}</div>
                  </div>
                </div>

                <h4>Transfer Taxes</h4>
                <div className="transfer-tax-box">
                  {typeof state.taxes.transferTax === 'object' ? (
                    Object.entries(state.taxes.transferTax).map(([key, val]) => (
                      <div key={key} className="tt-row">
                        <strong>{key.charAt(0).toUpperCase() + key.slice(1)}:</strong> {val}
                      </div>
                    ))
                  ) : (
                    <div className="tt-row">{state.taxes.transferTax}</div>
                  )}
                </div>

                <h4>Exemptions & Benefits</h4>
                <ul className="exemption-list">
                  {state.taxes.exemptions.map((ex, i) => <li key={i}>{ex}</li>)}
                </ul>

                {state.taxes.note && (
                  <div className="info-note">ℹ️ {state.taxes.note}</div>
                )}
              </div>
            )}

            {activeTab === 'laws' && (
              <div className="state-laws">
                <h3>⚖️ Key Real Estate Laws in {state.name}</h3>
                <div className="laws-list">
                  {state.laws.map((law, i) => (
                    <div key={i} className="law-item">
                      <div className="law-name">{law.name}</div>
                      <div className="law-desc">{law.description}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'contracts' && (
              <div className="state-contracts">
                <h3>📝 Contract Practices in {state.name}</h3>
                <div className="contracts-grid">
                  {Object.entries(state.contracts).map(([key, val]) => (
                    <div key={key} className="contract-item">
                      <div className="ci-label">{key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}</div>
                      <div className="ci-value">{val}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'market' && (
              <div className="state-market">
                <h3>📊 {state.name} Real Estate Market</h3>
                <div className="market-stats-grid">
                  <div className="ms-card">
                    <div className="ms-label">Median Home Price</div>
                    <div className="ms-value">{state.marketStats.medianHomePrice}</div>
                  </div>
                  <div className="ms-card">
                    <div className="ms-label">5-Year Appreciation</div>
                    <div className="ms-value">{state.marketStats.appreciation5yr}</div>
                  </div>
                  <div className="ms-card">
                    <div className="ms-label">Rental Vacancy Rate</div>
                    <div className="ms-value">{state.marketStats.rentVacancyRate}</div>
                  </div>
                </div>
                <h4>Top Markets</h4>
                <div className="top-markets">
                  {state.marketStats.topMarkets.map((m, i) => (
                    <span key={m} className="market-tag">
                      {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '📍'} {m}
                    </span>
                  ))}
                </div>
                <div className="market-insight-box">
                  <strong>💡 Market Insight</strong>
                  <p>{state.marketStats.insight}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
