import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';

// ── Helpers ────────────────────────────────────────────────────

function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

function fmt(n) {
  const abs = Math.abs(n);
  const sign = n < 0 ? '-' : '';
  if (abs >= 1000000) return sign + '$' + (abs / 1000000).toFixed(2) + 'M';
  if (abs >= 1000)    return sign + '$' + Math.round(abs / 1000) + 'K';
  return sign + '$' + Math.round(abs).toLocaleString();
}

function fmtFull(n) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
}

function calcMonthlyPayment(principal, annualRate, years = 30) {
  const r = annualRate / 100 / 12;
  const n = years * 12;
  if (r === 0) return principal / n;
  return principal * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

// ── Game Data ──────────────────────────────────────────────────

const YEARS = 10;
const START_CASH = 75000;
const START_RATE = 6.5;

const MARKET_CONDITIONS = {
  hot:     { label: 'Hot Market 🔥',    color: '#ef4444', bgColor: '#fef2f2', appMult: 1.8,  dealQ: 0.85, rentMult: 1.08,  desc: 'Prices surging. Rents strong but deals are scarce.' },
  normal:  { label: 'Stable Market 📈', color: '#2563eb', bgColor: '#eff6ff', appMult: 1.0,  dealQ: 1.0,  rentMult: 1.03,  desc: 'Steady appreciation. Good for long-term investing.' },
  cooling: { label: 'Cooling Market 🌡️',color: '#d97706', bgColor: '#fffbeb', appMult: 0.3,  dealQ: 1.25, rentMult: 0.98,  desc: 'Prices softening. Motivated sellers, great buying opportunity.' },
  crash:   { label: 'Market Crash 📉',  color: '#7c3aed', bgColor: '#f5f3ff', appMult: -0.8, dealQ: 1.6,  rentMult: 0.88,  desc: 'Prices falling hard. Buy cheap if you have cash.' },
};

const PROPERTY_TEMPLATES = [
  {
    type: 'sfr-houston', icon: '🏠', name: 'Starter Single-Family Home', location: 'Houston, TX',
    priceRange: [285000, 300000], rentRange: [1900, 2200], baseApp: 0.038,
    desc: '3bed/2bath. Houston is the #1 US city for job growth. No state income tax. Strong blue-collar renter base. High cash flow potential for new investors.'
  },
  {
    type: 'ranch-phoenix', icon: '🏡', name: 'Suburban Ranch Home', location: 'Phoenix, AZ',
    priceRange: [370000, 395000], rentRange: [2200, 2600], baseApp: 0.044,
    desc: '3bed/2bath. Phoenix is the #1 Sun Belt migration destination. Warm weather, low taxes. Rents rising 8%+ per year. Inventory stays tight year-round.'
  },
  {
    type: 'mobile-vegas', icon: '🏕️', name: 'Mobile Home', location: 'Las Vegas, NV',
    priceRange: [90000, 105000], rentRange: [800, 1000], baseApp: 0.026,
    desc: 'Lowest entry price in a major metro. No state income tax. Vegas hospitality workers = steady renters. High cap rate play, lower long-term appreciation.'
  },
  {
    type: 'fixer-chicago', icon: '🔨', name: 'Fixer Upper', location: 'Chicago, IL',
    priceRange: [185000, 210000], rentRange: [1400, 1700], baseApp: 0.05,
    needsWork: true,
    desc: 'Chicago bungalow priced below market. Needs kitchen + bath updates. ARV after $45K rehab: ~$310K. BRRRR candidate in appreciating neighborhood.'
  },
  {
    type: 'flip-nashville', icon: '🔨', name: 'Fix-and-Flip Opportunity', location: 'Nashville, TN',
    priceRange: [215000, 245000], rentRange: [1600, 2000], baseApp: 0.062,
    needsWork: true,
    desc: 'Nashville is booming — one of the hottest US markets. Distressed bungalow near The Gulch. ARV post-reno: ~$380K. Music City keeps drawing new residents.'
  },
  {
    type: 'th-denver', icon: '🏗️', name: 'Townhome', location: 'Denver, CO',
    priceRange: [490000, 525000], rentRange: [2800, 3300], baseApp: 0.036,
    desc: '3bed/2.5bath in LoHi neighborhood. Young professional hub. Outdoor lifestyle + tech jobs drive massive in-migration. HOA covers snow removal + exterior.'
  },
  {
    type: 'newcon-austin', icon: '🏠', name: 'New Construction Home', location: 'Austin, TX',
    priceRange: [540000, 580000], rentRange: [3000, 3700], baseApp: 0.042,
    desc: 'Brand new 4bed/3bath. Tesla Gigafactory, Apple, and Dell nearby. Zero deferred maintenance. Tech workers pay top dollar. No state income tax.'
  },
  {
    type: 'sfr-miami', icon: '🏡', name: 'Suburban Home', location: 'Miami, FL',
    priceRange: [580000, 625000], rentRange: [3200, 3900], baseApp: 0.041,
    desc: '4bed in Coral Gables. No state income tax. International buyer demand + massive domestic in-migration post-2020. Warm climate drives year-round demand.'
  },
  {
    type: 'duplex-chicago', icon: '🏘️', name: 'Duplex Rental Property', location: 'Chicago, IL',
    priceRange: [420000, 450000], rentRange: [3400, 4000], baseApp: 0.030,
    desc: 'Two 2bed/1bath units in Logan Square. House hack — live in one, tenant covers 60–80% of your mortgage. Chicago is the house-hack capital of the Midwest.'
  },
  {
    type: '4unit-nyc', icon: '🏢', name: 'Multi-Family (4-Unit)', location: 'Brooklyn, NY',
    priceRange: [1400000, 1600000], rentRange: [12000, 16000], baseApp: 0.025,
    desc: '4-unit brownstone in Bed-Stuy. 4 × 3bed units at $3,000–$4,000/mo each. NYC appreciation driven by land scarcity. Last size for residential financing.'
  },
  {
    type: 'duplex-atlanta', icon: '🏘️', name: 'Duplex', location: 'Atlanta, GA',
    priceRange: [420000, 455000], rentRange: [3600, 4400], baseApp: 0.039,
    desc: 'Both units 3bed/2bath in Old Fourth Ward. Delta, Coca-Cola, CNN HQ city. Strong in-migration from NYC and LA. Landlord-friendly Georgia state law.'
  },
  {
    type: 'apt-miami', icon: '🏬', name: 'Small Apartment Building', location: 'Miami, FL',
    priceRange: [1100000, 1200000], rentRange: [10000, 13500], baseApp: 0.030,
    desc: '8-unit in Little Havana. International buyers + no state income tax + STR upside. Valued by NOI/cap rate, not comps. Commercial financing required.'
  },
  {
    type: 'condo-seattle', icon: '🏙️', name: 'Condo', location: 'Seattle, WA',
    priceRange: [480000, 520000], rentRange: [2800, 3400], baseApp: 0.032,
    desc: '2bed/1bath near Capitol Hill. Amazon, Microsoft, Boeing workers flood the rental market. Walk score 95+. HOA covers exterior + water + trash.'
  },
  {
    type: 'highrise-miami', icon: '🌆', name: 'High-Rise Condo', location: 'Miami, FL',
    priceRange: [620000, 680000], rentRange: [4000, 5200], baseApp: 0.036,
    desc: 'Floor 24, Brickell financial district. Ocean + skyline views. No state income tax. STR via Airbnb averages $350+/night peak season. HOA fees are significant.'
  },
  {
    type: 'retail-nyc', icon: '🏪', name: 'Retail Commercial Property', location: 'New York City, NY',
    priceRange: [1800000, 2000000], rentRange: [14000, 20000], baseApp: 0.018,
    desc: 'Ground-floor retail on high foot-traffic corridor. NNN lease — tenant pays all expenses. NYC foot traffic unmatched globally. Long-term leases lock in income.'
  },
  {
    type: 'industrial-dallas', icon: '🏭', name: 'Industrial Warehouse', location: 'Dallas, TX',
    priceRange: [1100000, 1200000], rentRange: [7500, 10500], baseApp: 0.022,
    desc: '22,000 sq ft near I-35. NNN lease with e-commerce tenant. Dallas is the #2 US industrial market. No state income tax. Strong demand, sub-3% vacancy.'
  },
  {
    type: 'office-la', icon: '🏢', name: 'Small Office Building', location: 'Los Angeles, CA',
    priceRange: [1500000, 1650000], rentRange: [9000, 13000], baseApp: 0.020,
    desc: '5,000 sq ft, 4 suites near Santa Monica. Entertainment + tech tenants. CA market faces remote-work headwinds but LA land is irreplaceable. Value-add play.'
  },
  {
    type: 'luxury-scottsdale', icon: '🏰', name: 'Luxury Single-Family Home', location: 'Scottsdale, AZ',
    priceRange: [1400000, 1550000], rentRange: [7000, 9500], baseApp: 0.032,
    desc: '5bed/5bath with pool and golf course views. Corporate relocation + remote-work wealthy tenants. Scottsdale luxury exploded with California migration.'
  },
  {
    type: 'vacation-orlando', icon: '🏖️', name: 'Vacation Home', location: 'Orlando, FL',
    priceRange: [480000, 530000], rentRange: [4500, 6500], baseApp: 0.031,
    desc: 'Disney World corridor. Orlando is the #1 Airbnb market in the US. 75M+ annual visitors. No state income tax. Professional management companies handle all operations.'
  },
  {
    type: 'student-la', icon: '🎓', name: 'Student Rental Property', location: 'Los Angeles, CA',
    priceRange: [890000, 960000], rentRange: [5500, 7000], baseApp: 0.028,
    desc: '5-bedroom near USC. Rent by room at $1,100–$1,400/room. LA rents are structural — even students pay near-NYC prices. Parent co-signers guarantee payment.'
  },
];

const GLOBAL_EVENTS = [
  // Good
  { id: 'jobs',        good: true,  icon: '🏭', headline: 'Major employer announces 2,000 new jobs in the area.', rentEffect: 0.07, valueEffect: 0.05, tip: 'Job growth drives rental demand. Properties near job centers command premium rents.' },
  { id: 'lowstock',    good: true,  icon: '📉', headline: 'Housing inventory hits 10-year lows across the metro.', valueEffect: 0.07, tip: 'Low supply is the #1 driver of price appreciation. Less inventory = more competition per property.' },
  { id: 'school',      good: true,  icon: '🏫', headline: 'Top-rated school district designation awarded to area.', rentEffect: 0.05, valueEffect: 0.08, tip: 'School ratings are a top factor in home values. Families pay significant premiums to access good schools.' },
  { id: 'rateDrop',    good: true,  icon: '💳', headline: 'Fed cuts interest rates by 0.5% — mortgages cheaper.', rateEffect: -0.5, valueEffect: 0.04, tip: 'Lower rates reduce monthly payments, qualifying more buyers and pushing prices up. Great time to refinance.' },
  { id: 'rateDrop2',   good: true,  icon: '💳', headline: 'Fed cuts rates again — 30-year mortgage now below 6%.', rateEffect: -0.75, valueEffect: 0.05, tip: 'Rate drops create refinancing opportunities. Lower debt service improves cash-on-cash returns.' },
  { id: 'infrastr',    good: true,  icon: '🚆', headline: 'New transit line approved — stops near your properties.', rentEffect: 0.06, valueEffect: 0.09, tip: 'Transit access is one of the most reliable value drivers. "Drive until you qualify" reverses when transit improves.' },
  { id: 'gentrify',    good: true,  icon: '🎨', headline: 'Neighborhood revitalization plan announced. Restaurants and shops opening.', rentEffect: 0.08, valueEffect: 0.10, tip: 'Gentrification creates strong appreciation but also displacement concerns. Early investors capture the most upside.' },
  { id: 'taxcut',      good: true,  icon: '🏛️', headline: 'City offers property tax abatement for residential landlords.', perPropCash: 500, tip: 'Tax abatements directly improve NOI and cash flow. Track local policy — it can change your returns significantly.' },
  { id: 'zoning',      good: true,  icon: '📋', headline: 'City upzones residential areas — more units allowed per lot.', valueEffect: 0.06, tip: 'Zoning changes can dramatically increase land value by allowing higher-density development.' },
  { id: 'population',  good: true,  icon: '👥', headline: 'Metro area population growth at highest rate in a decade.', rentEffect: 0.05, valueEffect: 0.04, tip: 'Population growth is the foundational driver of real estate demand. Follow people, not trends.' },
  // Bad
  { id: 'recession',   good: false, icon: '📉', headline: 'Recession declared. Unemployment rising, vacancy up.', rentEffect: -0.08, valueEffect: -0.05, tip: 'Recessions hurt rents and values. Investors with cash reserves and low debt weather recessions best.' },
  { id: 'rateRise',    good: false, icon: '💸', headline: 'Fed raises rates sharply to fight 8% inflation.', rateEffect: 0.75, valueEffect: -0.04, tip: 'Rising rates compress cap rates and reduce buyer pool. Sellers must lower prices to compensate.' },
  { id: 'rateRise2',   good: false, icon: '💸', headline: 'Second Fed rate hike this year — financing costs surge.', rateEffect: 1.0, valueEffect: -0.05, tip: 'When rates rise faster than rents, cash flow suffers. This is when leveraged investors get squeezed.' },
  { id: 'taxes',       good: false, icon: '🏛️', headline: 'City raises property taxes 18% to fund budget shortfall.', perPropCash: -600, tip: 'Property taxes vary widely by location and can change annually. Always verify current tax bills before buying.' },
  { id: 'insurance',   good: false, icon: '📋', headline: 'Insurance premiums surge 25% due to climate claims.', perPropCash: -450, tip: 'Insurance costs have risen dramatically in many markets. In coastal/wildfire areas, get insurance quotes BEFORE closing.' },
  { id: 'oversupply',  good: false, icon: '🏗️', headline: '5,000 new apartment units open downtown — vacancy rising.', rentEffect: -0.06, tip: 'Oversupply drives down rents and increases vacancy. Monitor building permit data to anticipate new supply.' },
  { id: 'employer',    good: false, icon: '🏭', headline: 'Major employer closes local headquarters — 3,000 jobs lost.', rentEffect: -0.09, valueEffect: -0.06, tip: 'Single-employer markets are high-risk. Diversified local economies provide more stable real estate fundamentals.' },
  { id: 'rentcontrol', good: false, icon: '🏛️', headline: 'City council passes strict rent control ordinance.', rentEffect: -0.04, tip: 'Rent control limits your ability to raise rents to market. It also reduces supply as landlords convert or sell.' },
  { id: 'flood',       good: false, icon: '🌊', headline: 'Major flooding event hits region. Flood insurance required.', perPropCash: -800, valueEffect: -0.03, tip: 'Always check FEMA flood maps before buying. Flood insurance can cost $2,000–$5,000/year and is not optional in flood zones.' },
  { id: 'highway',     good: false, icon: '🛣️', headline: 'New highway bypass reroutes traffic away from neighborhood.', valueEffect: -0.04, tip: 'Infrastucture changes can hurt as well as help. A bypass that removes traffic can hurt commercial corridors significantly.' },
];

const PROPERTY_EVENTS = [
  // Good
  { id: 'renewal',    good: true,  icon: '⭐', headline: 'Your tenant renewed for 2 more years at +10% rent!', rentEffect: 0.1,  tip: 'Long-term quality tenants are gold. Every year without turnover saves you 1–2 months of vacancy cost.' },
  { id: 'appreciate', good: true,  icon: '📈', headline: 'Your neighborhood appreciated 8% above market average.', valueEffect: 0.08, tip: 'Location-driven appreciation compounds over time. This is why "buy the worst house on the best street" works.' },
  { id: 'abovemarket',good: true,  icon: '💰', headline: 'New tenant signed at 12% above your previous rent — market moved up.', rentEffect: 0.12, tip: 'Rents reset to market at every tenant turnover. Vacancy is painful but it\'s your chance to mark rents to market.' },
  { id: 'section8',   good: true,  icon: '🏛️', headline: 'Section 8 tenant signed — guaranteed rent from HUD every month.', rentEffect: 0.05, tip: 'Section 8 (HCV) vouchers guarantee rent payment. Inspections are stricter, but collections risk is near zero.' },
  { id: 'rezoned',    good: true,  icon: '📋', headline: 'Your parcel was rezoned to allow an ADU — land value jumped.', valueEffect: 0.12, tip: 'Accessory Dwelling Units (ADUs) can add significant value and rental income. Check local zoning before buying.' },
  { id: 'equity',     good: true,  icon: '🏆', headline: 'Your property appraised $30K above purchase price — strong equity position.', valueEffect: 0.08, tip: 'Appraisal appreciation builds equity you can access through a cash-out refinance for the BRRRR strategy.' },
  // Bad
  { id: 'vacancy',    good: false, icon: '🚪', headline: 'Tenant moved out unexpectedly — 2 months of vacancy.', vacancyMonths: 2, tip: 'Budget 5–8% of gross rent for vacancy. Professional screening reduces turnover frequency.' },
  { id: 'eviction',   good: false, icon: '⚖️', headline: 'Non-paying tenant required formal eviction — 3 months lost rent plus legal fees.', cashHit: 5500, tip: 'Evictions cost $3,000–$10,000+ in lost rent and legal fees. Screen tenants rigorously to avoid this.' },
  { id: 'hvac',       good: false, icon: '🔧', headline: 'HVAC system failed. Emergency replacement required.', cashHit: 9500,  tip: 'Budget $100–$150/unit/month in CapEx reserves. HVAC ($8–15K), roof ($8–20K), and water heater are the big three.' },
  { id: 'roof',       good: false, icon: '🏚️', headline: 'Roof is leaking badly. Full replacement needed.', cashHit: 15000, tip: 'Always get a roof inspection before closing. Replace it before it becomes an emergency — emergency repairs cost 30% more.' },
  { id: 'damage',     good: false, icon: '😤', headline: 'Tenant caused extensive damage beyond deposit.', cashHit: 6500,  tip: 'Document move-in condition with photos. Security deposit laws vary by state — some cap deposits at 1 month rent.' },
  { id: 'plumbing',   good: false, icon: '💧', headline: 'Major plumbing failure. Pipe replacement required.', cashHit: 8000,  tip: 'Older homes with galvanized pipe are time bombs. Budget for plumbing updates when buying pre-1980 properties.' },
  { id: 'foundation', good: false, icon: '🏗️', headline: 'Foundation settling discovered during inspection — structural repairs needed.', cashHit: 22000, tip: 'Foundation issues are the most expensive repair in real estate. Never skip a professional inspection.' },
  { id: 'mold',       good: false, icon: '🍃', headline: 'Mold discovered after tenant complaint. Remediation required.', cashHit: 7500,  tip: 'Mold remediation + lost rent + temporary housing for tenant. Prevent it with proper ventilation and prompt leak repairs.' },
  { id: 'electrical', good: false, icon: '⚡', headline: 'Electrical panel failed code inspection — full upgrade required.', cashHit: 6000,  tip: 'Older panels (Zinsco, Federal Pacific, knob-and-tube) are safety hazards and insurance liabilities. Check before buying.' },
];

function pickConditionForYear(year, prev) {
  // Weighted: more likely to continue or shift one step
  const weights = { hot: 20, normal: 40, cooling: 25, crash: 15 };
  const pool = [];
  Object.entries(weights).forEach(([k, w]) => { for (let i = 0; i < w; i++) pool.push(k); });
  return pool[rand(0, pool.length - 1)];
}

function generateListings(year, condition, interestRate, count = 4) {
  const mc = MARKET_CONDITIONS[condition];
  const listings = [];
  const used = new Set();
  let attempts = 0;
  while (listings.length < count && attempts < 30) {
    attempts++;
    const tmpl = PROPERTY_TEMPLATES[rand(0, PROPERTY_TEMPLATES.length - 1)];
    const key = tmpl.type;
    if (used.has(key)) continue;
    used.add(key);

    const basePrice = rand(tmpl.priceRange[0], tmpl.priceRange[1]);
    const yearInflation = Math.pow(1 + tmpl.baseApp, year - 1);
    const price = Math.round(basePrice * yearInflation / mc.dealQ);
    const rent = Math.round(rand(tmpl.rentRange[0], tmpl.rentRange[1]) * (1 + (year - 1) * 0.025) * mc.rentMult);
    const down = Math.round(price * 0.2);
    const loanAmt = price - down;
    const monthlyPmt = Math.round(calcMonthlyPayment(loanAmt, interestRate));
    const annualRent = rent * 12;
    const annualExpenses = Math.round(price * 0.025); // taxes+ins+maint
    const annualMortgage = monthlyPmt * 12;
    const cashFlow = annualRent - annualExpenses - annualMortgage;
    const capRate = ((annualRent - annualExpenses) / price * 100).toFixed(1);
    const grm = (price / annualRent).toFixed(1); // Gross Rent Multiplier
    listings.push({
      id: `l-${year}-${listings.length}-${Date.now()}`,
      ...tmpl,
      price, rent, down, loanAmt, monthlyPmt,
      cashFlow, capRate, grm,
      interestRate,
    });
  }
  return listings;
}

function generateEvents(year, portfolio) {
  const events = [];
  // 1-2 global events
  const shuffled = [...GLOBAL_EVENTS].sort(() => Math.random() - 0.5);
  events.push(shuffled[0]);
  if (Math.random() > 0.45) events.push(shuffled[1]);
  // 0-1 property event if player owns something
  if (portfolio.length > 0 && Math.random() > 0.3) {
    const evt = PROPERTY_EVENTS[rand(0, PROPERTY_EVENTS.length - 1)];
    const target = portfolio[rand(0, portfolio.length - 1)];
    events.push({ ...evt, targetId: target.id, targetName: target.displayName || target.name });
  }
  return events;
}

function scoreLabel(netWorth) {
  if (netWorth >= 1500000) return { grade: 'S', label: 'Real Estate Mogul 🏆', color: '#f59e0b' };
  if (netWorth >= 1000000) return { grade: 'A', label: 'Million Dollar Investor 💎', color: '#2563eb' };
  if (netWorth >= 600000)  return { grade: 'B', label: 'Seasoned Investor 📈', color: '#059669' };
  if (netWorth >= 300000)  return { grade: 'C', label: 'Steady Builder 🏠', color: '#d97706' };
  if (netWorth >= 150000)  return { grade: 'D', label: 'Still Learning 📚', color: '#64748b' };
  return { grade: 'F', label: 'Needs Work 😅', color: '#ef4444' };
}

// ── Main Component ─────────────────────────────────────────────

export default function Simulation() {
  const { navigate } = useApp();
  const [screen, setScreen] = useState('intro'); // intro | game | yearend | gameover
  const [tab, setTab] = useState('market');      // market | portfolio

  // Game state
  const [year, setYear]           = useState(1);
  const [cash, setCash]           = useState(START_CASH);
  const [portfolio, setPortfolio] = useState([]);
  const [rate, setRate]           = useState(START_RATE);
  const [condition, setCondition] = useState('normal');
  const [listings, setListings]   = useState([]);
  const [events, setEvents]       = useState([]);
  const [actions, setActions]     = useState({});  // propId -> 'hold'|'sell'|'improve'|'refi'
  const [history, setHistory]     = useState([]);
  const [summary, setSummary]     = useState(null);
  const [toast, setToast]         = useState(null);
  const [eventsRead, setEventsRead] = useState(false);

  const netWorth = useMemo(() =>
    cash + portfolio.reduce((s, p) => s + p.currentValue - (p.mortgage || 0), 0),
    [cash, portfolio]
  );

  function showToast(msg, type = 'info') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  // ── Start game ──
  function startGame() {
    const firstListings = generateListings(1, 'normal', START_RATE);
    const firstEvents = generateEvents(1, []);
    setYear(1);
    setCash(START_CASH);
    setPortfolio([]);
    setRate(START_RATE);
    setCondition('normal');
    setListings(firstListings);
    setEvents(firstEvents);
    setActions({});
    setHistory([]);
    setSummary(null);
    setEventsRead(false);
    setTab('news');
    setScreen('game');
  }

  // ── Buy property ──
  function buyProperty(listing, financed) {
    const cost = financed ? listing.down : listing.price;
    if (cost > cash) { showToast("Not enough cash for this purchase.", 'bad'); return; }
    const owned = {
      id: `own-${Date.now()}`,
      name: listing.name,
      location: listing.location,
      displayName: `${listing.icon} ${listing.name}${listing.location ? ` (${listing.location})` : ''}`,
      type: listing.type,
      icon: listing.icon,
      needsWork: listing.needsWork,
      price: listing.price,
      currentValue: listing.price,
      rent: listing.rent,
      mortgage: financed ? listing.loanAmt : 0,
      monthlyPmt: financed ? listing.monthlyPmt : 0,
      loanRate: listing.interestRate,
      baseApp: listing.baseApp,
      yearBought: year,
      improvements: 0,
    };
    setCash(p => p - cost);
    setPortfolio(p => [...p, owned]);
    setListings(p => p.filter(l => l.id !== listing.id));
    showToast(`Purchased ${owned.displayName}!`, 'good');
  }

  // ── End year ──
  function endYear() {
    const log = [];
    let newCash = cash;
    let newPortfolio = portfolio.map(p => ({ ...p }));
    let newRate = rate;

    // Apply global events
    events.forEach(evt => {
      if (evt.targetId) return; // property event handled below
      if (evt.rateEffect) newRate = parseFloat(Math.min(11, Math.max(3.5, rate + evt.rateEffect)).toFixed(2));
      if (evt.perPropCash && portfolio.length > 0) {
        const hit = evt.perPropCash * portfolio.length;
        newCash += hit;
        log.push({ text: evt.headline, amount: hit, bad: true });
      }
      if (evt.rentEffect) {
        newPortfolio = newPortfolio.map(p => ({ ...p, rent: Math.round(p.rent * (1 + evt.rentEffect)) }));
        log.push({ text: evt.headline, amount: null, note: `Rents ${evt.rentEffect > 0 ? 'up' : 'down'} ${Math.abs(evt.rentEffect * 100).toFixed(0)}%`, bad: evt.rentEffect < 0 });
      }
      if (evt.valueEffect) {
        newPortfolio = newPortfolio.map(p => ({ ...p, currentValue: Math.round(p.currentValue * (1 + evt.valueEffect)) }));
      }
    });

    // Apply property-specific events
    events.forEach(evt => {
      if (!evt.targetId) return;
      const idx = newPortfolio.findIndex(p => p.id === evt.targetId);
      if (idx < 0) return;
      const p = newPortfolio[idx];
      if (evt.cashHit) {
        newCash -= evt.cashHit;
        log.push({ text: `${evt.headline} (${p.displayName})`, amount: -evt.cashHit, bad: true });
      }
      if (evt.vacancyMonths) {
        const lost = p.rent * evt.vacancyMonths;
        newCash -= lost;
        log.push({ text: `${evt.headline} (${p.displayName})`, amount: -lost, bad: true });
      }
      if (evt.rentEffect) {
        newPortfolio[idx] = { ...p, rent: Math.round(p.rent * (1 + evt.rentEffect)) };
      }
      if (evt.valueEffect) {
        newPortfolio[idx] = { ...newPortfolio[idx], currentValue: Math.round(p.currentValue * (1 + evt.valueEffect)) };
      }
    });

    // Natural appreciation
    const mc = MARKET_CONDITIONS[condition];
    newPortfolio = newPortfolio.map(p => {
      const appRate = p.baseApp * mc.appMult;
      return { ...p, currentValue: Math.round(p.currentValue * (1 + appRate)) };
    });

    // Apply portfolio actions
    const sellIds = new Set(Object.entries(actions).filter(([,v]) => v === 'sell').map(([k]) => k));
    const improveIds = new Set(Object.entries(actions).filter(([,v]) => v === 'improve').map(([k]) => k));
    const refiIds = new Set(Object.entries(actions).filter(([,v]) => v === 'refi').map(([k]) => k));

    // Improvements
    improveIds.forEach(id => {
      const idx = newPortfolio.findIndex(p => p.id === id);
      if (idx < 0 || newCash < 15000) return;
      newCash -= 15000;
      newPortfolio[idx] = {
        ...newPortfolio[idx],
        rent: newPortfolio[idx].rent + 225,
        currentValue: Math.round(newPortfolio[idx].currentValue * 1.06),
        improvements: (newPortfolio[idx].improvements || 0) + 1,
      };
      log.push({ text: `Improved ${newPortfolio[idx].displayName} (+$225/mo rent, +6% value)`, amount: -15000, bad: false, neutral: true });
    });

    // Cash-out refinances
    refiIds.forEach(id => {
      const idx = newPortfolio.findIndex(p => p.id === id);
      if (idx < 0) return;
      const p = newPortfolio[idx];
      const newLoanAmt = Math.round(p.currentValue * 0.75);
      if (newLoanAmt <= (p.mortgage || 0)) { showToast(`Not enough equity to refi ${p.displayName}.`, 'bad'); return; }
      const cashOut = newLoanAmt - (p.mortgage || 0);
      const newPmt = Math.round(calcMonthlyPayment(newLoanAmt, newRate));
      newCash += cashOut;
      newPortfolio[idx] = { ...p, mortgage: newLoanAmt, monthlyPmt: newPmt, loanRate: newRate };
      log.push({ text: `Cash-out refi on ${p.displayName} at ${newRate}%`, amount: cashOut, bad: false });
    });

    // Annual rental cash flow (non-sold properties)
    let totalRentIncome = 0;
    let totalDebt = 0;
    newPortfolio.forEach(p => {
      if (sellIds.has(p.id)) return;
      const annualRent = p.rent * 12;
      const expenses = Math.round(p.currentValue * 0.025); // taxes+ins+maint
      const annualDebt = (p.monthlyPmt || 0) * 12;
      totalRentIncome += annualRent - expenses;
      totalDebt += annualDebt;
    });
    const netCF = totalRentIncome - totalDebt;
    if (portfolio.filter(p => !sellIds.has(p.id)).length > 0) {
      log.push({ text: 'Net rental income (rent − operating expenses − mortgage)', amount: netCF, bad: netCF < 0 });
    }
    newCash += netCF;

    // Mortgage paydown (equity building)
    newPortfolio = newPortfolio.map(p => {
      if (sellIds.has(p.id) || !p.mortgage) return p;
      const annualInterest = p.mortgage * (p.loanRate / 100);
      const annualPmt = (p.monthlyPmt || 0) * 12;
      const principalPaid = Math.max(0, annualPmt - annualInterest);
      return { ...p, mortgage: Math.max(0, p.mortgage - principalPaid) };
    });

    // Sell properties
    sellIds.forEach(id => {
      const prop = newPortfolio.find(p => p.id === id);
      if (!prop) return;
      const salePrice = prop.currentValue;
      const costs = Math.round(salePrice * 0.07);
      const equity = salePrice - costs - (prop.mortgage || 0);
      newCash += equity;
      log.push({ text: `Sold ${prop.displayName} (${fmt(salePrice)} − 7% costs − mortgage)`, amount: equity, bad: equity < 0 });
    });
    newPortfolio = newPortfolio.filter(p => !sellIds.has(p.id));

    // Prepare next year
    const nextYear = year + 1;
    const nextCondition = pickConditionForYear(nextYear, condition);

    const finalNetWorth = newCash + newPortfolio.reduce((s, p) => s + p.currentValue - (p.mortgage || 0), 0);
    const newHistory = [...history, { year, netWorth: finalNetWorth, cash: newCash, properties: newPortfolio.length }];

    // If last year, go to game over
    if (year >= YEARS) {
      setCash(newCash);
      setPortfolio(newPortfolio);
      setHistory(newHistory);
      setRate(newRate);
      setSummary({ year, log, netWorth: finalNetWorth, netCF });
      setScreen('gameover');
      return;
    }

    // Generate next year's listings and events
    const nextListings = generateListings(nextYear, nextCondition, newRate);
    const nextEvents = generateEvents(nextYear, newPortfolio);

    // Save state
    setCash(newCash);
    setPortfolio(newPortfolio);
    setHistory(newHistory);
    setRate(newRate);
    setYear(nextYear);
    setCondition(nextCondition);
    setListings(nextListings);
    setEvents(nextEvents);
    setActions({});
    setEventsRead(false);
    setSummary({ year, log, netWorth: finalNetWorth, nextCondition, netCF });
    setScreen('yearend');
  }

  function continueToNextYear() {
    setTab('news');
    setScreen('game');
  }

  function setAction(propId, action) {
    setActions(prev => ({ ...prev, [propId]: action }));
  }

  // ── Screens ────────────────────────────────────────────────────

  // INTRO
  if (screen === 'intro') {
    return (
      <div className="sim-page">
        <div className="sim-intro">
          <div className="sim-intro-hero">
            <div className="sim-intro-icon">🏘️</div>
            <h1 className="sim-intro-title">Real Estate Investment Simulator</h1>
            <p className="sim-intro-sub">
              Make real investment decisions over 10 simulated years. Buy properties, collect rent,
              handle market crashes, and build wealth — or learn what <em>not</em> to do.
            </p>
          </div>
          <div className="sim-intro-rules">
            <div className="sim-intro-rule"><span className="sir-icon">💰</span><div><strong>Start with $75,000</strong><span>Your seed capital to begin investing</span></div></div>
            <div className="sim-intro-rule"><span className="sir-icon">📅</span><div><strong>10 Years of Decisions</strong><span>Each turn = 1 year in your investing career</span></div></div>
            <div className="sim-intro-rule"><span className="sir-icon">🎲</span><div><strong>Random Market Events</strong><span>Rate hikes, crashes, tenant issues — just like real life</span></div></div>
            <div className="sim-intro-rule"><span className="sir-icon">🔑</span><div><strong>Buy, Improve, Sell, Refi</strong><span>Use every tool in the investor's playbook</span></div></div>
            <div className="sim-intro-rule"><span className="sir-icon">🏆</span><div><strong>Maximize Net Worth</strong><span>Aim for $1M+ to earn Mogul status</span></div></div>
          </div>
          <div className="sim-intro-actions">
            <button className="btn btn-primary btn-xl" onClick={startGame}>Start Simulation 🚀</button>
            <button className="btn btn-ghost btn-lg" onClick={() => navigate('dashboard')}>← Back</button>
          </div>
        </div>
      </div>
    );
  }

  // YEAR END SUMMARY
  if (screen === 'yearend' && summary) {
    const nextMC = MARKET_CONDITIONS[summary.nextCondition || 'normal'];
    return (
      <div className="sim-page">
        <div className="sim-yearend">
          <div className="sim-ye-header">
            <h2>Year {summary.year} Complete</h2>
            <div className="sim-ye-nw">Net Worth: <strong>{fmtFull(summary.netWorth)}</strong></div>
          </div>
          <div className="sim-ye-log">
            {summary.log.map((item, i) => (
              <div key={i} className={`sim-ye-item ${item.neutral ? 'neutral' : item.bad ? 'bad' : 'good'}`}>
                <span className="syi-text">{item.text}</span>
                {item.amount !== null && item.amount !== undefined && (
                  <span className="syi-amount">{item.amount >= 0 ? '+' : ''}{fmt(item.amount)}</span>
                )}
                {item.note && <span className="syi-note">{item.note}</span>}
              </div>
            ))}
            {summary.log.length === 0 && (
              <div className="sim-ye-empty">No major events this year. Steady as she goes.</div>
            )}
          </div>
          {summary.year < YEARS && (
            <div className="sim-ye-next">
              <div className="sim-ye-forecast" style={{ borderColor: nextMC.color, background: nextMC.bgColor }}>
                <span style={{ color: nextMC.color, fontWeight: 700 }}>Year {summary.year + 1} Forecast: {nextMC.label}</span>
                <p>{nextMC.desc}</p>
              </div>
              <button className="btn btn-primary btn-lg" onClick={continueToNextYear}>
                Continue to Year {summary.year + 1} →
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // GAME OVER
  if (screen === 'gameover') {
    const score = scoreLabel(netWorth);
    return (
      <div className="sim-page">
        <div className="sim-gameover">
          <div className="sim-go-grade" style={{ background: score.color }}>
            <span>{score.grade}</span>
          </div>
          <h2 className="sim-go-title">{score.label}</h2>
          <p className="sim-go-nw">Final Net Worth: <strong>{fmtFull(netWorth)}</strong></p>
          <p className="sim-go-sub">You turned $75,000 into {fmtFull(netWorth)} over 10 years ({netWorth > 75000 ? '+' : ''}{Math.round((netWorth - 75000) / 75000 * 100)}% return)</p>

          <div className="sim-go-chart">
            {history.map((h, i) => {
              const maxNW = Math.max(...history.map(x => x.netWorth), 1);
              const height = Math.max(8, Math.round((h.netWorth / maxNW) * 120));
              return (
                <div key={i} className="sim-go-bar-wrap" title={`Year ${h.year}: ${fmtFull(h.netWorth)}`}>
                  <div className="sim-go-bar" style={{ height: height + 'px', background: h.netWorth >= 0 ? '#2563eb' : '#ef4444' }} />
                  <span className="sim-go-bar-label">Y{h.year}</span>
                </div>
              );
            })}
          </div>

          <div className="sim-go-stats">
            <div className="sim-go-stat"><span>{portfolio.length}</span><label>Properties Owned</label></div>
            <div className="sim-go-stat"><span>{fmtFull(Math.max(0, cash))}</span><label>Cash on Hand</label></div>
            <div className="sim-go-stat"><span>{history.filter(h => h.properties > 0).length}</span><label>Years with Properties</label></div>
          </div>

          <div className="sim-go-actions">
            <button className="btn btn-primary btn-lg" onClick={startGame}>Play Again</button>
            <button className="btn btn-outline btn-lg" onClick={() => navigate('dashboard')}>Back to Dashboard</button>
          </div>
        </div>
      </div>
    );
  }

  // MAIN GAME SCREEN
  const mc = MARKET_CONDITIONS[condition];

  return (
    <div className="sim-page">
      {toast && <div className={`sim-toast sim-toast-${toast.type}`}>{toast.msg}</div>}

      {/* Header */}
      <div className="sim-header">
        <div className="sim-hdr-left">
          <div className="sim-year-badge">Year {year} of {YEARS}</div>
          <div className="sim-market-badge" style={{ background: mc.bgColor, color: mc.color, borderColor: mc.color }}>
            {mc.label}
          </div>
        </div>
        <div className="sim-hdr-stats">
          <div className="sim-stat-chip">
            <span className="ssc-label">Cash</span>
            <span className="ssc-value" style={{ color: cash < 10000 ? '#ef4444' : '#059669' }}>{fmt(cash)}</span>
          </div>
          <div className="sim-stat-chip">
            <span className="ssc-label">Properties</span>
            <span className="ssc-value">{portfolio.length}</span>
          </div>
          <div className="sim-stat-chip">
            <span className="ssc-label">Net Worth</span>
            <span className="ssc-value nw" style={{ color: netWorth >= START_CASH ? '#059669' : '#ef4444' }}>{fmt(netWorth)}</span>
          </div>
          <div className="sim-stat-chip">
            <span className="ssc-label">Rate</span>
            <span className="ssc-value">{rate.toFixed(2)}%</span>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="sim-progress-bar">
        <div className="sim-progress-fill" style={{ width: `${((year - 1) / YEARS) * 100}%` }} />
      </div>

      {/* Tabs */}
      <div className="sim-tabs">
        <button className={`sim-tab ${tab === 'news' ? 'active' : ''}`} onClick={() => { setTab('news'); setEventsRead(true); }}>
          📰 News {!eventsRead && tab !== 'news' && <span className="sim-tab-dot" />}
        </button>
        <button className={`sim-tab ${tab === 'market' ? 'active' : ''}`} onClick={() => { setTab('market'); setEventsRead(true); }}>
          🏠 Market ({listings.length})
        </button>
        <button className={`sim-tab ${tab === 'portfolio' ? 'active' : ''}`} onClick={() => { setTab('portfolio'); setEventsRead(true); }}>
          💼 Portfolio ({portfolio.length})
        </button>
      </div>

      {/* Tab Content */}
      <div className="sim-content">

        {/* NEWS TAB */}
        {tab === 'news' && (
          <div className="sim-news">
            <div className="sim-news-header">
              <h3>Year {year} Market Report</h3>
              <div className="sim-market-card" style={{ background: mc.bgColor, borderColor: mc.color }}>
                <span style={{ color: mc.color, fontWeight: 700, fontSize: 16 }}>{mc.label}</span>
                <p style={{ color: '#475569', marginTop: 4 }}>{mc.desc}</p>
              </div>
            </div>
            <div className="sim-events">
              {events.map((evt, i) => (
                <div key={i} className={`sim-event-card ${evt.good ? 'good' : 'bad'}`}>
                  <span className="sec-icon">{evt.icon}</span>
                  <div className="sec-body">
                    <p className="sec-headline">{evt.headline}{evt.targetName ? ` (${evt.targetName})` : ''}</p>
                    <p className="sec-tip">💡 {evt.tip}</p>
                  </div>
                  <span className={`sec-badge ${evt.good ? 'good' : 'bad'}`}>{evt.good ? 'Opportunity' : 'Risk'}</span>
                </div>
              ))}
            </div>
            <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => { setTab('market'); setEventsRead(true); }}>
              View Properties →
            </button>
          </div>
        )}

        {/* MARKET TAB */}
        {tab === 'market' && (
          <div className="sim-market">
            <p className="sim-section-desc">
              {listings.length} properties available this year. Finance with 20% down or buy all cash.
            </p>
            <div className="sim-metric-legend">
              <span className="sml-title">📊 Key Metrics Guide:</span>
              <span className="sml-item"><strong>Cap Rate</strong> = NOI ÷ Price (unlevered return; 6–8% is good)</span>
              <span className="sml-item"><strong>GRM</strong> = Price ÷ Annual Rent (lower = better value)</span>
              <span className="sml-item"><strong>1% Rule</strong> = Monthly rent ≥ 1% of price (quick cash flow screen)</span>
              <span className="sml-item"><strong>Fin. Cash Flow</strong> = Monthly rent − expenses − mortgage payment</span>
            </div>
            {listings.length === 0 && (
              <div className="sim-empty-state">🏚️ No more listings available this year.</div>
            )}
            <div className="sim-listings">
              {listings.map(l => {
                const canCash = cash >= l.price;
                const canFinance = cash >= l.down;
                const monthlyIncome = l.rent - Math.round(l.price * 0.025 / 12);
                const finCashFlow = monthlyIncome - l.monthlyPmt;
                const onePctRule = ((l.rent / l.price) * 100).toFixed(2);
                const onePctPass = parseFloat(onePctRule) >= 1.0;
                return (
                  <div key={l.id} className={`sim-listing-card ${l.needsWork ? 'distressed' : ''}`}>
                    {l.needsWork && <div className="sim-distress-badge">🔨 Needs Work — Below Market Price</div>}
                    <div className="slc-header">
                      <span className="slc-icon">{l.icon}</span>
                      <div>
                        <h4 className="slc-name">{l.name}</h4>
                        {l.location && <div className="slc-location">📍 {l.location}</div>}
                        <span className="slc-price">{fmtFull(l.price)}</span>
                      </div>
                    </div>
                    {l.desc && <p className="slc-desc">{l.desc}</p>}
                    <div className="slc-metrics">
                      <div className="slc-metric"><span>Monthly Rent</span><strong>{fmt(l.rent)}</strong></div>
                      <div className="slc-metric"><span>Cap Rate</span><strong>{l.capRate}%</strong></div>
                      <div className="slc-metric"><span>GRM</span><strong>{l.grm}x</strong></div>
                      <div className="slc-metric">
                        <span>Fin. Cash Flow</span>
                        <strong style={{ color: finCashFlow >= 0 ? '#059669' : '#ef4444' }}>
                          {finCashFlow >= 0 ? '+' : ''}{fmt(finCashFlow)}/mo
                        </strong>
                      </div>
                    </div>
                    <div className="slc-rule-row">
                      <span className={`slc-rule-badge ${onePctPass ? 'pass' : 'fail'}`}>
                        {onePctPass ? '✅' : '❌'} 1% Rule: {onePctRule}%
                      </span>
                      <span className="slc-rule-tip">{onePctPass ? 'Passes cash flow screen' : 'Below 1% — harder to cash flow'}</span>
                    </div>
                    <div className="slc-finance">
                      <div className="slc-option">
                        <strong>Finance (20% down)</strong>
                        <span>Down: {fmt(l.down)} · {fmt(l.monthlyPmt)}/mo at {l.interestRate}% · 30 yr</span>
                      </div>
                    </div>
                    <div className="slc-actions">
                      <button
                        className="btn btn-primary btn-sm"
                        disabled={!canFinance}
                        onClick={() => buyProperty(l, true)}
                        title={!canFinance ? `Need ${fmt(l.down)} cash` : ''}
                      >
                        Finance ({fmt(l.down)} down)
                      </button>
                      <button
                        className="btn btn-outline btn-sm"
                        disabled={!canCash}
                        onClick={() => buyProperty(l, false)}
                        title={!canCash ? `Need ${fmt(l.price)} cash` : ''}
                      >
                        All Cash ({fmt(l.price)})
                      </button>
                    </div>
                    {!canFinance && <p className="slc-cant-afford">Need {fmt(l.down - cash)} more to finance this property</p>}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* PORTFOLIO TAB */}
        {tab === 'portfolio' && (
          <div className="sim-portfolio">
            {portfolio.length === 0 ? (
              <div className="sim-empty-state">
                <p>You don't own any properties yet.</p>
                <button className="btn btn-primary" onClick={() => setTab('market')}>Browse Market →</button>
              </div>
            ) : (
              <>
                <div className="sim-portfolio-summary">
                  <div className="sps-item"><span>Monthly Rent</span><strong>{fmt(portfolio.reduce((s,p) => s + p.rent, 0))}</strong></div>
                  <div className="sps-item"><span>Monthly Debt</span><strong style={{color:'#ef4444'}}>{fmt(portfolio.reduce((s,p) => s + (p.monthlyPmt||0), 0))}</strong></div>
                  <div className="sps-item"><span>Total Equity</span><strong style={{color:'#059669'}}>{fmt(portfolio.reduce((s,p) => s + p.currentValue - (p.mortgage||0), 0))}</strong></div>
                </div>
                <div className="sim-owned-list">
                  {portfolio.map(p => {
                    const equity = p.currentValue - (p.mortgage || 0);
                    const gain = p.currentValue - p.price;
                    const gainPct = ((gain / p.price) * 100).toFixed(1);
                    const annualRent = p.rent * 12;
                    const annualExpenses = Math.round(p.currentValue * 0.025);
                    const annualDebt = (p.monthlyPmt || 0) * 12;
                    const cashFlow = annualRent - annualExpenses - annualDebt;
                    const currentAction = actions[p.id] || 'hold';
                    const canRefi = equity > 0 && (p.mortgage || 0) < p.currentValue * 0.75;
                    const refiCashOut = Math.round(p.currentValue * 0.75) - (p.mortgage || 0);
                    return (
                      <div key={p.id} className="sim-owned-card">
                        <div className="soc-header">
                          <span className="soc-icon">{p.icon}</span>
                          <div className="soc-info">
                            <h4>{p.icon} {p.name}</h4>
                            {p.location && <div className="soc-location">📍 {p.location}</div>}
                            <span className="soc-since">Bought Year {p.yearBought} · {p.improvements > 0 ? `${p.improvements} improvement${p.improvements > 1 ? 's' : ''}` : 'No improvements'}</span>
                          </div>
                          <div className="soc-value">
                            <span>{fmtFull(p.currentValue)}</span>
                            <span className={`soc-gain ${gain >= 0 ? 'pos' : 'neg'}`}>{gain >= 0 ? '+' : ''}{gainPct}%</span>
                          </div>
                        </div>
                        <div className="soc-metrics">
                          <div className="soc-metric"><span>Rent/mo</span><strong>{fmt(p.rent)}</strong></div>
                          <div className="soc-metric"><span>Mortgage/mo</span><strong style={{color:'#ef4444'}}>{p.monthlyPmt ? fmt(p.monthlyPmt) : '—'}</strong></div>
                          <div className="soc-metric"><span>Equity</span><strong>{fmt(equity)}</strong></div>
                          <div className="soc-metric">
                            <span>Yr Cash Flow</span>
                            <strong style={{color: cashFlow >= 0 ? '#059669' : '#ef4444'}}>{cashFlow >= 0 ? '+' : ''}{fmt(cashFlow)}</strong>
                          </div>
                        </div>
                        <div className="soc-actions">
                          <button className={`sim-action-btn ${currentAction === 'hold' ? 'active' : ''}`} onClick={() => setAction(p.id, 'hold')}>Hold</button>
                          <button className={`sim-action-btn ${currentAction === 'sell' ? 'active sell' : ''}`} onClick={() => setAction(p.id, 'sell')}>
                            Sell ({fmt(Math.round(p.currentValue * 0.93) - (p.mortgage || 0))})
                          </button>
                          <button
                            className={`sim-action-btn ${currentAction === 'improve' ? 'active' : ''} ${cash < 15000 ? 'disabled' : ''}`}
                            onClick={() => cash >= 15000 ? setAction(p.id, 'improve') : showToast('Need $15K to improve', 'bad')}
                            title="Spend $15K to add $225/mo rent and +6% value"
                          >
                            Improve (-$15K)
                          </button>
                          {canRefi && (
                            <button
                              className={`sim-action-btn ${currentAction === 'refi' ? 'active' : ''}`}
                              onClick={() => setAction(p.id, 'refi')}
                              title={`Cash-out refi at 75% LTV: pull out ~${fmt(refiCashOut)}`}
                            >
                              Refi (+{fmt(refiCashOut)})
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* End Year Button */}
      <div className="sim-footer">
        <div className="sim-footer-hint">
          {year < YEARS ? `${YEARS - year} year${YEARS - year !== 1 ? 's' : ''} remaining` : 'Final year — make it count!'}
        </div>
        <button className="btn btn-primary btn-lg sim-end-btn" onClick={endYear}>
          End Year {year} {year === YEARS ? '🏁' : '→'}
        </button>
      </div>
    </div>
  );
}
