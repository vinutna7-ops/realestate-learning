import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';

// ── Problem bank ───────────────────────────────────────────────────────
const PROBLEMS = [
  // ── Mortgage Math ──
  {
    id: 'mtg-1',
    category: 'Mortgage Math',
    icon: '🏠',
    color: '#2563eb',
    difficulty: 'beginner',
    title: 'Monthly Payment (Simple)',
    scenario: 'A buyer takes out a $240,000 loan at 6% annual interest for 30 years. Using the basic formula, estimate the monthly payment. (Hint: M = P × r(1+r)ⁿ / ((1+r)ⁿ−1), where r = 0.06/12 = 0.005, n = 360)',
    formula: 'M = P × [r(1+r)ⁿ] / [(1+r)ⁿ − 1]',
    formulaBreakdown: [
      'P = $240,000 (loan principal)',
      'r = 6% ÷ 12 = 0.5% per month = 0.005',
      'n = 30 years × 12 = 360 payments',
      '(1+r)ⁿ = (1.005)³⁶⁰ ≈ 6.0226',
      'M = 240,000 × [0.005 × 6.0226] / [6.0226 − 1]',
      'M = 240,000 × 0.030113 / 5.0226',
      'M = 240,000 × 0.005996 ≈ $1,439',
    ],
    answer: 1439,
    tolerance: 15,
    unit: '$/month',
    hint: 'r = monthly rate = annual rate ÷ 12. n = total months.',
    whyItMatters: 'Every investor and agent must be able to quickly estimate mortgage payments to evaluate affordability and cash flow without reaching for a phone.',
  },
  {
    id: 'mtg-2',
    category: 'Mortgage Math',
    icon: '🏠',
    color: '#2563eb',
    difficulty: 'beginner',
    title: 'Down Payment & Loan Amount',
    scenario: 'A home costs $420,000. The buyer puts 10% down. How much is the down payment, and how much is the loan?',
    formula: 'Down = Price × Down% | Loan = Price − Down',
    formulaBreakdown: [
      'Down = $420,000 × 10% = $420,000 × 0.10',
      'Down = $42,000',
      'Loan = $420,000 − $42,000',
      'Loan = $378,000',
    ],
    answer: 42000,
    tolerance: 0,
    unit: '$ down payment',
    hint: 'Down payment = price × percentage. Loan = price minus down.',
    whyItMatters: 'Understanding down payment math lets you instantly advise clients on how much cash they need to bring to closing.',
  },
  {
    id: 'mtg-3',
    category: 'Mortgage Math',
    icon: '🏠',
    color: '#2563eb',
    difficulty: 'intermediate',
    title: 'LTV Ratio',
    scenario: 'A property is appraised at $380,000. The buyer wants to borrow $304,000. What is the Loan-to-Value (LTV) ratio? Will PMI be required?',
    formula: 'LTV = Loan ÷ Appraised Value × 100',
    formulaBreakdown: [
      'LTV = $304,000 ÷ $380,000',
      'LTV = 0.80 = 80%',
      'PMI is required when LTV > 80%',
      '80% LTV → PMI is NOT required (exactly at the threshold)',
    ],
    answer: 80,
    tolerance: 0,
    unit: '% LTV',
    hint: 'LTV = (loan ÷ value) × 100. PMI kicks in above 80%.',
    whyItMatters: 'LTV determines whether PMI is required ($100–$200/mo extra cost) and whether a lender will approve the loan.',
  },
  // ── Cap Rate & NOI ──
  {
    id: 'cap-1',
    category: 'Cap Rate & NOI',
    icon: '📊',
    color: '#059669',
    difficulty: 'beginner',
    title: 'Calculate Cap Rate',
    scenario: 'A rental property generates $18,000 per year in Net Operating Income (NOI). The purchase price is $225,000. What is the cap rate?',
    formula: 'Cap Rate = NOI ÷ Property Value × 100',
    formulaBreakdown: [
      'Cap Rate = $18,000 ÷ $225,000',
      'Cap Rate = 0.08',
      'Cap Rate = 8%',
    ],
    answer: 8,
    tolerance: 0.1,
    unit: '% cap rate',
    hint: 'Cap rate = annual NOI ÷ purchase price. Multiply by 100 for the percentage.',
    whyItMatters: 'Cap rate is the universal language of real estate investors. You must be able to calculate it in your head during any deal conversation.',
  },
  {
    id: 'cap-2',
    category: 'Cap Rate & NOI',
    icon: '📊',
    color: '#059669',
    difficulty: 'intermediate',
    title: 'Calculate NOI',
    scenario: 'A duplex collects $2,400/month in rent (both units). Annual expenses: property taxes $3,600, insurance $1,200, maintenance $1,800, property management $2,880, vacancy allowance (5% of gross rent). What is the annual NOI?',
    formula: 'NOI = Gross Rent − Vacancy Loss − Operating Expenses',
    formulaBreakdown: [
      'Gross Annual Rent = $2,400 × 12 = $28,800',
      'Vacancy Loss = $28,800 × 5% = $1,440',
      'Effective Gross Income = $28,800 − $1,440 = $27,360',
      'Total Expenses = $3,600 + $1,200 + $1,800 + $2,880 = $9,480',
      'NOI = $27,360 − $9,480 = $17,880',
    ],
    answer: 17880,
    tolerance: 100,
    unit: '$ NOI/year',
    hint: 'First calculate annual rent, subtract vacancy, then subtract all operating expenses. Do NOT include mortgage payments.',
    whyItMatters: 'NOI is the foundation of every investment analysis. Banks, appraisers, and investors all use it. A wrong NOI = a wrong deal.',
  },
  {
    id: 'cap-3',
    category: 'Cap Rate & NOI',
    icon: '📊',
    color: '#059669',
    difficulty: 'intermediate',
    title: 'Back-Solve: Max Purchase Price',
    scenario: 'An investor requires a minimum 7% cap rate. A property has an NOI of $21,000/year. What is the maximum price they should pay?',
    formula: 'Max Price = NOI ÷ Cap Rate',
    formulaBreakdown: [
      'Max Price = $21,000 ÷ 0.07',
      'Max Price = $300,000',
      'If the asking price is above $300,000, the deal doesn\'t meet the 7% requirement.',
    ],
    answer: 300000,
    tolerance: 0,
    unit: '$ max price',
    hint: 'Rearrange the cap rate formula: Price = NOI ÷ cap rate (as a decimal).',
    whyItMatters: 'Back-solving is how investors set their maximum offer price. Know NOI, set your required return, instantly know your ceiling.',
  },
  // ── Cash Flow ──
  {
    id: 'cf-1',
    category: 'Cash Flow',
    icon: '💵',
    color: '#7c3aed',
    difficulty: 'beginner',
    title: 'Monthly Cash Flow',
    scenario: 'A rental property rents for $1,800/month. Monthly expenses: mortgage $950, taxes $200, insurance $100, maintenance $100. What is the monthly cash flow?',
    formula: 'Cash Flow = Rent − All Monthly Expenses',
    formulaBreakdown: [
      'Total Expenses = $950 + $200 + $100 + $100 = $1,350',
      'Cash Flow = $1,800 − $1,350',
      'Cash Flow = $450/month',
    ],
    answer: 450,
    tolerance: 0,
    unit: '$/month cash flow',
    hint: 'Add up ALL expenses including mortgage, taxes, insurance, and maintenance. Subtract from rent.',
    whyItMatters: 'Monthly cash flow determines whether a property puts money in your pocket or costs you money each month.',
  },
  {
    id: 'cf-2',
    category: 'Cash Flow',
    icon: '💵',
    color: '#7c3aed',
    difficulty: 'intermediate',
    title: 'Cash-on-Cash Return',
    scenario: 'An investor puts $40,000 into a deal (down payment + closing costs). The property generates $3,600/year in cash flow after all expenses including mortgage. What is the cash-on-cash return?',
    formula: 'CoC Return = Annual Cash Flow ÷ Total Cash Invested × 100',
    formulaBreakdown: [
      'Annual Cash Flow = $3,600',
      'Total Cash Invested = $40,000',
      'CoC = $3,600 ÷ $40,000',
      'CoC = 0.09 = 9%',
    ],
    answer: 9,
    tolerance: 0.1,
    unit: '% CoC return',
    hint: 'Divide annual cash flow by how much cash you actually put in (down + closing costs). Result × 100 = %.',
    whyItMatters: 'Cash-on-cash measures your actual return on the dollars you deployed. It\'s how investors compare deals across different leverage levels.',
  },
  {
    id: 'cf-3',
    category: 'Cash Flow',
    icon: '💵',
    color: '#7c3aed',
    difficulty: 'intermediate',
    title: 'The 1% Rule',
    scenario: 'A property costs $180,000. Rent is $1,600/month. Does it pass the 1% Rule? What monthly rent would be needed to pass?',
    formula: '1% Rule: Monthly Rent ≥ 1% of Purchase Price',
    formulaBreakdown: [
      '1% of $180,000 = $1,800/month required',
      'Actual rent = $1,600/month',
      '$1,600 < $1,800 → Does NOT pass the 1% Rule',
      'Ratio = $1,600 ÷ $180,000 = 0.89% (under 1%)',
    ],
    answer: 1800,
    tolerance: 0,
    unit: '$ required monthly rent',
    hint: 'Required rent = purchase price × 0.01 (1%). Compare to actual rent.',
    whyItMatters: 'The 1% rule is a quick first filter. Properties passing 1% more likely cash flow. It\'s not perfect, but lets you screen dozens of listings in minutes.',
  },
  // ── DTI & Affordability ──
  {
    id: 'dti-1',
    category: 'DTI & Affordability',
    icon: '🧾',
    color: '#0891b2',
    difficulty: 'beginner',
    title: 'Front-End DTI',
    scenario: 'A buyer earns $6,000/month gross. Their proposed mortgage payment (PITI) is $1,560/month. What is their front-end DTI? Will most lenders approve this?',
    formula: 'Front-End DTI = Housing Costs ÷ Gross Monthly Income × 100',
    formulaBreakdown: [
      'Front-End DTI = $1,560 ÷ $6,000',
      'Front-End DTI = 0.26 = 26%',
      'Lender maximum is typically 28%',
      '26% < 28% → APPROVED (front-end)',
    ],
    answer: 26,
    tolerance: 0.5,
    unit: '% front-end DTI',
    hint: 'Housing costs ÷ gross income × 100. Lenders want this under 28%.',
    whyItMatters: 'Front-end DTI is the first affordability gate lenders check. Knowing this lets you tell buyers upfront if a property is in their range.',
  },
  {
    id: 'dti-2',
    category: 'DTI & Affordability',
    icon: '🧾',
    color: '#0891b2',
    difficulty: 'intermediate',
    title: 'Back-End DTI',
    scenario: 'Same buyer: $6,000/month income. They have a $400 car payment, $200 student loan, $100 minimum credit card. Plus the $1,560 mortgage. What is the back-end DTI?',
    formula: 'Back-End DTI = (All Monthly Debts + Housing) ÷ Gross Income × 100',
    formulaBreakdown: [
      'Total monthly debts = $400 + $200 + $100 + $1,560 = $2,260',
      'Back-End DTI = $2,260 ÷ $6,000',
      'Back-End DTI = 0.3767 ≈ 37.7%',
      'Lender maximum is typically 43%',
      '37.7% < 43% → APPROVED (back-end)',
    ],
    answer: 37.7,
    tolerance: 0.5,
    unit: '% back-end DTI',
    hint: 'Add ALL debts including mortgage. Divide by gross income. Lenders want this under 43%.',
    whyItMatters: 'Back-end DTI is the real qualifying threshold. Student loans and car payments can disqualify buyers — you need to know this before showing homes.',
  },
  // ── GRM & Valuation ──
  {
    id: 'grm-1',
    category: 'Valuation Math',
    icon: '🏢',
    color: '#d97706',
    difficulty: 'beginner',
    title: 'Gross Rent Multiplier (GRM)',
    scenario: 'An apartment building sells for $540,000 and generates $60,000/year in gross rents. What is the GRM? Is this better or worse than a comparable building with a GRM of 10?',
    formula: 'GRM = Purchase Price ÷ Annual Gross Rent',
    formulaBreakdown: [
      'GRM = $540,000 ÷ $60,000',
      'GRM = 9',
      'Comparable GRM = 10',
      'Lower GRM = better value (fewer years of rent to pay off the price)',
      'GRM of 9 is BETTER than GRM of 10',
    ],
    answer: 9,
    tolerance: 0,
    unit: 'GRM',
    hint: 'GRM = price ÷ annual rent. Lower is better (property costs fewer "years of rent").',
    whyItMatters: 'GRM lets you compare properties in seconds without needing expense detail. It\'s a quick sanity check before doing deeper analysis.',
  },
  {
    id: 'grm-2',
    category: 'Valuation Math',
    icon: '🏢',
    color: '#d97706',
    difficulty: 'intermediate',
    title: 'Price Per Square Foot',
    scenario: 'House A sold for $385,000 and is 1,750 sq ft. House B sold for $410,000 and is 2,050 sq ft. Which is the better value per square foot, and by how much?',
    formula: 'Price/SqFt = Sale Price ÷ Square Footage',
    formulaBreakdown: [
      'House A: $385,000 ÷ 1,750 = $220/sq ft',
      'House B: $410,000 ÷ 2,050 = $200/sq ft',
      'House B costs $200/sq ft vs House A at $220/sq ft',
      'House B is $20/sq ft cheaper → Better value per square foot',
    ],
    answer: 200,
    tolerance: 2,
    unit: '$/sq ft (House B)',
    hint: 'Divide price by square footage for each. Compare the results.',
    whyItMatters: 'Price per square foot is a universal comp metric agents use daily for CMAs and price negotiations.',
  },
  {
    id: 'grm-3',
    category: 'Valuation Math',
    icon: '🏢',
    color: '#d97706',
    difficulty: 'master',
    title: 'Depreciation (Tax Shield)',
    scenario: 'An investor buys a rental property for $320,000. The land value is $40,000 (land is not depreciable). Using the residential depreciation schedule of 27.5 years, what is the annual depreciation deduction?',
    formula: 'Annual Depreciation = (Property Value − Land Value) ÷ 27.5',
    formulaBreakdown: [
      'Depreciable basis = $320,000 − $40,000 = $280,000',
      'Annual depreciation = $280,000 ÷ 27.5',
      'Annual depreciation = $10,182/year',
      'This is a paper loss that offsets rental income for tax purposes',
    ],
    answer: 10182,
    tolerance: 50,
    unit: '$/year depreciation',
    hint: 'Subtract land value first (land doesn\'t depreciate). Divide by 27.5 years for residential.',
    whyItMatters: 'Depreciation is one of the biggest tax advantages in real estate. A $10K deduction in the 24% bracket saves $2,400 in taxes annually.',
  },
  // ── Closing Costs & Prorations ──
  {
    id: 'pro-1',
    category: 'Prorations & Closing',
    icon: '📝',
    color: '#0f766e',
    difficulty: 'intermediate',
    title: 'Property Tax Proration',
    scenario: 'Annual property taxes are $3,600. Closing is on April 30. Seller has paid the full year\'s taxes in January. How much does the buyer owe the seller for the remaining 8 months (May–December)?',
    formula: 'Proration = Annual Amount × (Days/Months Remaining ÷ Total Period)',
    formulaBreakdown: [
      'Monthly tax = $3,600 ÷ 12 = $300/month',
      'Remaining months (May–Dec) = 8 months',
      'Buyer owes seller = $300 × 8 = $2,400',
      'This appears as a CREDIT to the seller on the settlement statement',
    ],
    answer: 2400,
    tolerance: 0,
    unit: '$ buyer owes seller',
    hint: 'Find monthly amount. Count remaining months after closing. Buyer owes for time they will own the property.',
    whyItMatters: 'Tax prorations appear on every closing statement. Agents must be able to explain and verify these numbers with their clients.',
  },
  {
    id: 'pro-2',
    category: 'Prorations & Closing',
    icon: '📝',
    color: '#0f766e',
    difficulty: 'intermediate',
    title: 'Seller Net Proceeds',
    scenario: 'A home sells for $485,000. The seller has a mortgage payoff of $290,000, pays 6% total agent commission, $3,200 in closing costs, and $1,800 in transfer taxes. How much does the seller net?',
    formula: 'Net = Sale Price − Mortgage Payoff − Commissions − Closing Costs − Taxes',
    formulaBreakdown: [
      'Sale Price = $485,000',
      'Commission = $485,000 × 6% = $29,100',
      'Mortgage Payoff = $290,000',
      'Closing Costs = $3,200',
      'Transfer Taxes = $1,800',
      'Total Deductions = $29,100 + $290,000 + $3,200 + $1,800 = $324,100',
      'Net Proceeds = $485,000 − $324,100 = $160,900',
    ],
    answer: 160900,
    tolerance: 0,
    unit: '$ seller net proceeds',
    hint: 'Start with sale price. Subtract: mortgage payoff, commission (% of price), closing costs, transfer taxes.',
    whyItMatters: 'Net proceeds calculations are one of the most important things a listing agent does. Getting it wrong destroys client trust.',
  },
  // ── ROI & BRRRR ──
  {
    id: 'roi-1',
    category: 'ROI & Returns',
    icon: '📈',
    color: '#dc2626',
    difficulty: 'master',
    title: 'Total ROI on a Flip',
    scenario: 'An investor buys a house for $150,000, spends $40,000 on renovations, and $8,000 in holding/closing costs. They sell for $235,000. What is their total ROI?',
    formula: 'ROI = Profit ÷ Total Investment × 100',
    formulaBreakdown: [
      'Total Investment = $150,000 + $40,000 + $8,000 = $198,000',
      'Sale proceeds = $235,000',
      'Profit = $235,000 − $198,000 = $37,000',
      'ROI = $37,000 ÷ $198,000',
      'ROI = 0.1869 ≈ 18.7%',
    ],
    answer: 18.7,
    tolerance: 0.5,
    unit: '% ROI',
    hint: 'Total investment = purchase + rehab + all other costs. Profit = sale price minus total investment. ROI = profit ÷ total investment × 100.',
    whyItMatters: 'Flippers live and die by ROI. Underestimate costs by $10K on a $200K project and ROI drops from 19% to 14%.',
  },
  {
    id: 'roi-2',
    category: 'ROI & Returns',
    icon: '📈',
    color: '#dc2626',
    difficulty: 'master',
    title: 'BRRRR: ARV & Equity',
    scenario: 'BRRRR strategy: buy a distressed property for $100,000, invest $45,000 in rehab. Comparable renovated properties (comps) sell for $200/sq ft. The property is 850 sq ft. What is the ARV, and how much equity was created?',
    formula: 'ARV = Comps ($/sqft) × Square Footage | Equity = ARV − Total Cost',
    formulaBreakdown: [
      'ARV = $200/sq ft × 850 sq ft = $170,000',
      'Total Cost = $100,000 + $45,000 = $145,000',
      'Equity Created = $170,000 − $145,000 = $25,000',
      'If refinanced at 75% LTV: loan = $127,500',
      'Cash recovered = $127,500 − $100,000 purchase = $27,500',
    ],
    answer: 170000,
    tolerance: 0,
    unit: '$ ARV',
    hint: 'ARV = price per sq ft from comps × square footage. Equity = ARV minus what you paid in total.',
    whyItMatters: 'ARV is the core calculation in BRRRR and flipping. Get it wrong and you might over-renovate or under-price.',
  },
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const CATEGORIES = [...new Set(PROBLEMS.map(p => p.category))];

export default function Calculators() {
  const { addPoints } = useApp();
  const [filterCat, setFilterCat] = useState('All');
  const [filterDiff, setFilterDiff] = useState('All');
  const [activeProblem, setActiveProblem] = useState(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [correct, setCorrect] = useState(null);
  const [sessionResults, setSessionResults] = useState([]); // { id, correct }
  const [showHint, setShowHint] = useState(false);
  const [showFormula, setShowFormula] = useState(false);

  const filtered = useMemo(() => {
    return PROBLEMS.filter(p => {
      if (filterCat !== 'All' && p.category !== filterCat) return false;
      if (filterDiff !== 'All' && p.difficulty !== filterDiff) return false;
      return true;
    });
  }, [filterCat, filterDiff]);

  function openProblem(p) {
    setActiveProblem(p);
    setUserAnswer('');
    setRevealed(false);
    setCorrect(null);
    setShowHint(false);
    setShowFormula(false);
  }

  function checkAnswer() {
    const val = parseFloat(userAnswer.replace(/[,$%]/g, ''));
    if (isNaN(val)) return;
    const isCorrect = Math.abs(val - activeProblem.answer) <= activeProblem.tolerance;
    setCorrect(isCorrect);
    setRevealed(true);
    const alreadyDone = sessionResults.find(r => r.id === activeProblem.id);
    if (!alreadyDone) {
      setSessionResults(prev => [...prev, { id: activeProblem.id, correct: isCorrect }]);
      if (isCorrect) addPoints(20);
    }
  }

  function tryAgain() {
    setUserAnswer('');
    setRevealed(false);
    setCorrect(null);
    setShowHint(false);
  }

  const sessionCorrect = sessionResults.filter(r => r.correct).length;

  const diffColor = { beginner: '#059669', intermediate: '#2563eb', master: '#7c3aed' };

  // ── Problem detail view ──
  if (activeProblem) {
    const p = activeProblem;
    return (
      <div className="mt-page">
        <div className="mt-problem-header">
          <button className="btn btn-sm btn-outline" onClick={() => setActiveProblem(null)}>← Back</button>
          <div className="mt-ph-info">
            <span className="mt-cat-tag" style={{ background: p.color + '18', color: p.color }}>{p.icon} {p.category}</span>
            <span className="mt-diff-tag" style={{ background: diffColor[p.difficulty] + '18', color: diffColor[p.difficulty] }}>{p.difficulty}</span>
          </div>
          {sessionResults.find(r => r.id === p.id) && (
            <span className="mt-done-badge">{sessionResults.find(r => r.id === p.id).correct ? '✓ Solved' : '✗ Attempted'}</span>
          )}
        </div>

        <div className="mt-problem-card">
          <h2 className="mt-problem-title">{p.title}</h2>

          <div className="mt-scenario">
            <div className="mt-scenario-label">SCENARIO</div>
            <p>{p.scenario}</p>
          </div>

          {showFormula && (
            <div className="mt-formula-box">
              <div className="mt-formula-label">FORMULA</div>
              <div className="mt-formula">{p.formula}</div>
            </div>
          )}

          {!revealed && (
            <div className="mt-input-area">
              <label className="mt-answer-label">Your Answer ({p.unit})</label>
              <div className="mt-answer-row">
                <input
                  className="mt-answer-input"
                  type="text"
                  inputMode="decimal"
                  placeholder={`Enter ${p.unit}...`}
                  value={userAnswer}
                  onChange={e => setUserAnswer(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && checkAnswer()}
                  autoFocus
                />
                <button className="btn btn-primary mt-check-btn" onClick={checkAnswer} disabled={!userAnswer}>
                  Check
                </button>
              </div>
              <div className="mt-helper-btns">
                <button className="mt-helper-btn" onClick={() => setShowFormula(f => !f)}>
                  {showFormula ? 'Hide Formula' : '📐 Show Formula'}
                </button>
                <button className="mt-helper-btn" onClick={() => setShowHint(h => !h)}>
                  {showHint ? 'Hide Hint' : '💡 Hint'}
                </button>
              </div>
              {showHint && <div className="mt-hint">{p.hint}</div>}
            </div>
          )}

          {revealed && (
            <div className={`mt-result ${correct ? 'correct' : 'wrong'}`}>
              <div className="mt-result-banner">
                <span className="mt-result-icon">{correct ? '✓' : '✗'}</span>
                <span className="mt-result-msg">{correct ? 'Correct!' : `Not quite. Answer: ${p.answer.toLocaleString()} ${p.unit}`}</span>
                {correct && <span className="mt-result-pts">+20 pts</span>}
              </div>

              <div className="mt-solution">
                <div className="mt-solution-label">STEP-BY-STEP SOLUTION</div>
                <div className="mt-formula-line">{p.formula}</div>
                {p.formulaBreakdown.map((step, i) => (
                  <div key={i} className="mt-step">
                    <span className="mt-step-num">{i + 1}</span>
                    <span className="mt-step-text">{step}</span>
                  </div>
                ))}
              </div>

              <div className="mt-why">
                <span className="mt-why-label">Why this matters:</span> {p.whyItMatters}
              </div>

              <div className="mt-result-actions">
                {!correct && <button className="btn btn-outline" onClick={tryAgain}>Try Again</button>}
                <button className="btn btn-primary" onClick={() => setActiveProblem(null)}>
                  {correct ? 'Next Problem →' : 'Back to Problems'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── Problem list view ──
  return (
    <div className="mt-page">
      <div className="mt-header">
        <div>
          <h1 className="mt-title">🧮 Math Trainer</h1>
          <p className="mt-subtitle">Work through real estate math problems by hand. Build the mental muscle — no crutches.</p>
        </div>
        {sessionResults.length > 0 && (
          <div className="mt-session-score">
            <span className="mt-ss-num">{sessionCorrect}/{sessionResults.length}</span>
            <span className="mt-ss-lbl">solved</span>
          </div>
        )}
      </div>

      <div className="mt-filters">
        <div className="mt-filter-group">
          <span className="mt-filter-label">Category</span>
          <div className="mt-filter-btns">
            {['All', ...CATEGORIES].map(c => (
              <button key={c} className={`mt-filter-btn ${filterCat === c ? 'active' : ''}`} onClick={() => setFilterCat(c)}>{c}</button>
            ))}
          </div>
        </div>
        <div className="mt-filter-group">
          <span className="mt-filter-label">Difficulty</span>
          <div className="mt-filter-btns">
            {['All', 'beginner', 'intermediate', 'master'].map(d => (
              <button
                key={d}
                className={`mt-filter-btn ${filterDiff === d ? 'active' : ''}`}
                style={filterDiff === d && d !== 'All' ? { background: diffColor[d], color: 'white', borderColor: diffColor[d] } : {}}
                onClick={() => setFilterDiff(d)}
              >
                {d.charAt(0).toUpperCase() + d.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-tip">
        💡 <strong>How to use:</strong> Read the scenario. Work it out on paper or in your head. Enter your answer, then check. The formula is there if you need it — but try without first.
      </div>

      <div className="mt-problems-grid">
        {filtered.map(p => {
          const result = sessionResults.find(r => r.id === p.id);
          return (
            <div key={p.id} className={`mt-problem-item ${result ? (result.correct ? 'solved' : 'attempted') : ''}`} onClick={() => openProblem(p)}>
              <div className="mt-pi-top">
                <span className="mt-pi-icon" style={{ background: p.color + '18', color: p.color }}>{p.icon}</span>
                <span className="mt-pi-diff" style={{ background: diffColor[p.difficulty] + '18', color: diffColor[p.difficulty] }}>{p.difficulty}</span>
                {result && <span className="mt-pi-check">{result.correct ? '✓' : '○'}</span>}
              </div>
              <div className="mt-pi-cat">{p.category}</div>
              <h3 className="mt-pi-title">{p.title}</h3>
              <p className="mt-pi-preview">{p.scenario.slice(0, 90)}…</p>
              <div className="mt-pi-unit">{p.unit}</div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="mt-empty">No problems match the current filters.</div>
        )}
      </div>
    </div>
  );
}
