import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { curriculum } from '../data/curriculum';

// Build a module lookup map: id → { title, icon, color, description }
const MODULE_MAP = {};
curriculum.forEach(m => { MODULE_MAP[m.id] = m; });

const CAREERS = [
  {
    id: 'agent',
    icon: '🏠',
    title: 'Licensed Real Estate Agent',
    tagline: 'Help buyers and sellers close deals. Earn commission on every transaction.',
    category: 'sales',
    color: '#2563eb',
    salary: '$45,000 – $120,000/year',
    timeline: '3–6 months to first paycheck',
    demand: 'High',
    steps: [
      {
        phase: 1,
        title: 'Build Your Foundation',
        duration: '2–3 weeks',
        description: 'Before touching a license application, understand how the industry works. Learn the vocabulary, the players, and the property types you\'ll be selling.',
        actions: [
          'Learn what real estate is and how the market works',
          'Understand property types: residential, commercial, land',
          'Master the vocabulary agents use every day',
        ],
        modules: ['fundamentals', 'property-types', 'terminology'],
      },
      {
        phase: 2,
        title: 'Complete Pre-License Education',
        duration: '4–12 weeks',
        description: 'Every state requires 40–150 hours of pre-license coursework. Study agency law, contracts, fair housing, and state-specific rules.',
        actions: [
          'Understand agency relationships and fiduciary duties',
          'Study contract law, listing agreements, and buyer rep',
          'Learn federal fair housing, RESPA, and disclosure laws',
          'Know your state\'s license requirements',
        ],
        modules: ['agency-law', 'contracts', 'listing-agreements', 'license-law', 'federal-real-estate-laws', 'ethics'],
      },
      {
        phase: 3,
        title: 'Pass the State License Exam',
        duration: '1–2 weeks prep + exam day',
        description: 'The exam covers national real estate law and state-specific content. Most exams are 100–150 questions. You need ~75% to pass.',
        actions: [
          'Study legal descriptions, ownership types, and title',
          'Review government powers: eminent domain, police power, zoning',
          'Practice prorations and closing math',
          'Take practice exams until you score 85%+',
        ],
        modules: ['legal-descriptions', 'property-ownership-title', 'government-powers-zoning', 'prorations-closing-math', 'property-disclosures'],
      },
      {
        phase: 4,
        title: 'Choose a Brokerage & Get Sponsored',
        duration: '1–2 weeks',
        description: 'New agents must work under a licensed broker for 1–3 years depending on the state. Your brokerage provides mentorship, tools, and E&O insurance.',
        actions: [
          'Research brokerages: commission splits, training, culture',
          'Interview at 3–5 brokerages before deciding',
          'Understand broker supervision requirements',
        ],
        modules: ['real-estate-career', 'license-law'],
      },
      {
        phase: 5,
        title: 'Learn the Transaction Process',
        duration: '2–3 weeks',
        description: 'Before your first client, know every step of the buying and selling process. Walk through a deal from listing to closing in your mind.',
        actions: [
          'Understand the full buying process: pre-approval through closing',
          'Learn the selling process: listing, pricing, showing, negotiating',
          'Know what happens at closing: costs, prorations, title transfer',
        ],
        modules: ['buying-process', 'selling-process', 'closing', 'negotiation'],
      },
      {
        phase: 6,
        title: 'Master Marketing & Lead Generation',
        duration: 'Ongoing',
        description: 'Real estate is a sales business. Your income depends on finding clients. Build your personal brand and lead pipeline from day one.',
        actions: [
          'Set up your digital presence: website, social, Zillow profile',
          'Build a sphere of influence and ask for referrals',
          'Learn CMA (Comparative Market Analysis) for pricing conversations',
        ],
        modules: ['technology-marketing', 'marketing', 'property-valuation', 'market-knowledge'],
      },
    ],
  },

  {
    id: 'broker',
    icon: '🏢',
    title: 'Real Estate Broker',
    tagline: 'Run your own brokerage. Earn from your agents\' deals plus your own.',
    category: 'sales',
    color: '#7c3aed',
    salary: '$80,000 – $250,000+/year',
    timeline: '2–4 years from agent licensure',
    demand: 'Moderate',
    steps: [
      {
        phase: 1,
        title: 'Get Your Agent License First',
        duration: '3–6 months',
        description: 'Every broker starts as an agent. You need 1–3 years of active experience and additional education before you can sit for the broker exam.',
        actions: [
          'Complete all steps in the Licensed Agent career path',
          'Build a real transaction track record (most states: 2+ years, 20+ deals)',
        ],
        modules: ['fundamentals', 'agency-law', 'contracts', 'license-law', 'ethics'],
      },
      {
        phase: 2,
        title: 'Deepen Your Legal & Compliance Knowledge',
        duration: '4–8 weeks',
        description: 'Brokers are responsible for the actions of every agent they supervise. You must know compliance, trust accounts, and professional conduct at a deep level.',
        actions: [
          'Master broker supervision and disciplinary standards',
          'Learn trust account management: commingling, conversion',
          'Study advanced contract types: option contracts, land contracts',
        ],
        modules: ['license-law', 'contracts-advanced', 'property-ownership-title', 'transfer-alienation'],
      },
      {
        phase: 3,
        title: 'Master the Full Transaction Spectrum',
        duration: '4–6 weeks',
        description: 'Brokers handle disputes, review agent contracts, and oversee complex deals. Know financing, valuation, and closing inside and out.',
        actions: [
          'Understand all financing options agents bring to you',
          'Review property valuation methods for every property type',
          'Know closing math, prorations, and title issues cold',
        ],
        modules: ['financing', 'credit-rates', 'property-valuation', 'prorations-closing-math', 'inspections'],
      },
      {
        phase: 4,
        title: 'Study Brokerage Business Operations',
        duration: '3–4 weeks',
        description: 'Running a brokerage means hiring agents, managing commission splits, handling E&O claims, and building a culture. Learn the business side.',
        actions: [
          'Learn how to recruit, train, and retain agents',
          'Understand commission structures: splits, caps, 100% models',
          'Plan your brokerage business model before launching',
        ],
        modules: ['real-estate-career', 'technology-marketing', 'marketing'],
      },
      {
        phase: 5,
        title: 'Pass the Broker Exam',
        duration: '4–8 weeks of prep',
        description: 'The broker exam is harder than the agent exam. It focuses on brokerage management, supervision, and advanced legal scenarios.',
        actions: [
          'Complete required broker pre-license education (60–150 hours)',
          'Study disclosure requirements, fair housing violations, liability',
          'Pass the state broker exam (typically 70–75% pass threshold)',
        ],
        modules: ['federal-real-estate-laws', 'property-disclosures', 'legal-descriptions', 'government-powers-zoning'],
      },
    ],
  },

  {
    id: 'investor-bh',
    icon: '💰',
    title: 'Buy & Hold Rental Investor',
    tagline: 'Build a rental portfolio that pays you every month — forever.',
    category: 'investing',
    color: '#059669',
    salary: '$500 – $5,000+/month per property in cash flow',
    timeline: 'First property in 3–12 months',
    demand: 'Always',
    steps: [
      {
        phase: 1,
        title: 'Learn the Fundamentals of Investing',
        duration: '2–3 weeks',
        description: 'Before spending a dollar, understand the strategies, metrics, and mindset of real estate investors.',
        actions: [
          'Study the major investment strategies: buy & hold, BRRRR, flipping',
          'Learn the core metrics: cap rate, NOI, cash-on-cash, GRM',
          'Understand why real estate creates wealth (appreciation + cash flow + tax)',
        ],
        modules: ['investing', 'fundamentals', 'terminology'],
      },
      {
        phase: 2,
        title: 'Master Investment Math',
        duration: '2–3 weeks',
        description: 'Every deal lives or dies by the numbers. You must be able to analyze a property in 5 minutes and know if it makes sense.',
        actions: [
          'Calculate NOI, cap rate, and cash-on-cash return by hand',
          'Run a full deal analysis: gross rent → vacancy → expenses → NOI → cash flow',
          'Apply the 1% rule and 70% rule as quick filters',
        ],
        modules: ['deal-analysis', 'real-estate-math', 'property-valuation'],
      },
      {
        phase: 3,
        title: 'Understand Financing Options',
        duration: '2 weeks',
        description: 'Leverage is what separates real estate from every other investment. Learn how to use other people\'s money to scale.',
        actions: [
          'Study conventional, FHA, and portfolio loans',
          'Understand DSCR loans for investors (no income verification)',
          'Learn how to calculate DTI, LTV, and whether a deal qualifies for financing',
        ],
        modules: ['financing', 'credit-rates', 'prorations-closing-math'],
      },
      {
        phase: 4,
        title: 'Learn Landlord Operations',
        duration: '2–3 weeks',
        description: 'Owning is different from managing. Learn tenant screening, leases, maintenance systems, and how to protect your investment.',
        actions: [
          'Study tenant screening: credit, background, income verification',
          'Learn lease types and what must be in every lease',
          'Build systems for maintenance, rent collection, and vacancies',
        ],
        modules: ['rentals', 'property-management', 'lease-types'],
      },
      {
        phase: 5,
        title: 'Understand Taxes & Wealth Building',
        duration: '1–2 weeks',
        description: 'Tax strategy can double your effective return. Depreciation, 1031 exchanges, and cost segregation are your legal tax weapons.',
        actions: [
          'Learn depreciation: how a paper loss shelters real income',
          'Understand 1031 exchanges: defer capital gains indefinitely',
          'Study how to structure your business (LLC, S-corp, etc.)',
        ],
        modules: ['taxes-legal', 'investing'],
      },
      {
        phase: 6,
        title: 'Analyze & Buy Your First Property',
        duration: '1–6 months to find the right deal',
        description: 'Run 100 deals before you make one offer. Know your market, your numbers, and your criteria before you start making offers.',
        actions: [
          'Set your buy-box: location, price range, property type, minimum cash flow',
          'Underwrite at least 50 deals before making your first offer',
          'Inspect everything, negotiate the price, and close with confidence',
        ],
        modules: ['buying-process', 'negotiation', 'inspections', 'closing', 'market-knowledge'],
      },
    ],
  },

  {
    id: 'flipper',
    icon: '🔨',
    title: 'House Flipper / BRRRR Investor',
    tagline: 'Buy distressed properties, renovate them, and force appreciation.',
    category: 'investing',
    color: '#dc2626',
    salary: '$20,000 – $80,000+ profit per flip',
    timeline: '6–12 months for your first flip',
    demand: 'High in any market',
    steps: [
      {
        phase: 1,
        title: 'Learn the Fundamentals',
        duration: '2 weeks',
        description: 'Flipping is entrepreneurship, not passive income. Study the market, the numbers, and the renovation process before writing one offer.',
        actions: [
          'Understand how the real estate market works in your target city',
          'Learn investment strategies: flipping vs. BRRRR vs. buy & hold',
        ],
        modules: ['fundamentals', 'investing', 'terminology'],
      },
      {
        phase: 2,
        title: 'Master the Flip Formula',
        duration: '2–3 weeks',
        description: 'The 70% rule is the foundation: pay no more than 70% of ARV minus repair costs. Get this wrong and you lose money every time.',
        actions: [
          'Learn ARV (After Repair Value) and how to calculate it from comps',
          'Apply the 70% rule to quickly filter deals',
          'Study full flip analysis: purchase + rehab + holding + selling costs',
        ],
        modules: ['flipping-brrrr', 'deal-analysis', 'real-estate-math'],
      },
      {
        phase: 3,
        title: 'Learn Property Valuation & Inspection',
        duration: '2 weeks',
        description: 'You make money on a flip when you buy, not when you sell. Knowing true value and true repair costs is your competitive edge.',
        actions: [
          'Learn how to pull comps and calculate ARV like an appraiser',
          'Study what inspectors find and what it costs to fix',
          'Learn to estimate rehab budgets: cosmetic vs. structural vs. systems',
        ],
        modules: ['property-valuation', 'inspections', 'environmental-issues'],
      },
      {
        phase: 4,
        title: 'Understand Distressed Property Acquisition',
        duration: '2 weeks',
        description: 'Flippers buy from motivated sellers: foreclosures, probate, divorce, tired landlords. Learn where the deals actually come from.',
        actions: [
          'Study foreclosure types: pre-foreclosure, auction, REO',
          'Learn direct mail, driving for dollars, and agent relationships',
          'Understand distressed property valuation discounts',
        ],
        modules: ['distressed-properties', 'buying-process'],
      },
      {
        phase: 5,
        title: 'Learn Financing for Flips',
        duration: '1–2 weeks',
        description: 'Most flippers use hard money loans or private money — not conventional mortgages. Learn the costs and how to structure the deal.',
        actions: [
          'Understand hard money: rates (10–15%), points (2–4%), term (6–12 mo)',
          'Learn BRRRR: Buy, Rehab, Rent, Refinance, Repeat',
          'Model your return: purchase + rehab + financing + sale = profit',
        ],
        modules: ['financing', 'credit-rates', 'flipping-brrrr'],
      },
      {
        phase: 6,
        title: 'Master Selling & the Exit',
        duration: '1 week',
        description: 'Flips have two customers: the buyer on exit, and the lender who finances the deal. Know how to price, market, and close your flip.',
        actions: [
          'Price for a fast sale: days on market eats profit',
          'Learn the selling process and what buyers look for in renovated homes',
          'Understand taxes on flip profits (ordinary income, not capital gains)',
        ],
        modules: ['selling-process', 'closing', 'negotiation', 'taxes-legal'],
      },
    ],
  },

  {
    id: 'property-manager',
    icon: '🏘️',
    title: 'Property Manager',
    tagline: 'Run properties for investors. Earn management fees and build a portfolio.',
    category: 'management',
    color: '#0891b2',
    salary: '$40,000 – $90,000/year + % of rents managed',
    timeline: '1–3 months to first client',
    demand: 'Very High',
    steps: [
      {
        phase: 1,
        title: 'Understand the Property Management Business',
        duration: '1–2 weeks',
        description: 'Property managers earn 8–12% of gross rents collected. Learn the scope: tenant screening, leases, maintenance, accounting, and evictions.',
        actions: [
          'Learn what investors need from a property manager',
          'Understand the PM fee structures and contract types',
          'Study which property types you want to manage',
        ],
        modules: ['property-management', 'pm-investor', 'fundamentals'],
      },
      {
        phase: 2,
        title: 'Master Tenant Relations & Fair Housing',
        duration: '2–3 weeks',
        description: 'Fair housing violations are the #1 legal risk in property management. You must know the law before you screen your first applicant.',
        actions: [
          'Study the 7 protected classes under federal Fair Housing Act',
          'Learn legal screening criteria: income, credit, references, background',
          'Understand reasonable accommodations and service animals',
        ],
        modules: ['federal-real-estate-laws', 'ethics', 'rentals'],
      },
      {
        phase: 3,
        title: 'Learn Lease Law & Tenant Rights',
        duration: '2 weeks',
        description: 'Every state has different landlord-tenant law. Learn lease structures, security deposits, notice requirements, and tenant rights.',
        actions: [
          'Study lease types: gross, net, modified gross, month-to-month',
          'Learn notice requirements for entry, rent increases, and termination',
          'Understand security deposit handling and state-specific limits',
        ],
        modules: ['lease-types', 'property-management', 'contracts'],
      },
      {
        phase: 4,
        title: 'Build Operations & Maintenance Systems',
        duration: '2 weeks',
        description: 'Scale requires systems. Build processes for rent collection, maintenance requests, vendor management, and financial reporting.',
        actions: [
          'Set up rent collection: online portals, late fees, grace periods',
          'Build a vendor network: plumbers, electricians, HVAC, cleaners',
          'Learn how to track NOI and produce monthly owner reports',
        ],
        modules: ['pm-investor', 'property-management'],
      },
      {
        phase: 5,
        title: 'Learn the Eviction Process',
        duration: '1 week',
        description: 'Evictions are expensive ($3K–$10K+) and stressful. A good PM avoids most evictions through screening — but knows the legal process when needed.',
        actions: [
          'Study the eviction timeline: notice → filing → hearing → writ',
          'Learn what makes an eviction legally valid in your state',
          'Understand how to minimize income loss during the process',
        ],
        modules: ['property-management', 'lease-types', 'federal-real-estate-laws'],
      },
      {
        phase: 6,
        title: 'Get Licensed & Build Your Business',
        duration: '1–3 months',
        description: 'Most states require a real estate license to manage property for others for compensation. Build your PM company from day one.',
        actions: [
          'Obtain required licenses in your state',
          'Create management agreement templates and onboarding packets',
          'Market to investors: REI meetups, direct mail, agent partnerships',
        ],
        modules: ['licensing', 'real-estate-career', 'marketing', 'technology-marketing'],
      },
    ],
  },

  {
    id: 'commercial',
    icon: '🏗️',
    title: 'Commercial Real Estate Agent',
    tagline: 'Sell office, retail, industrial, and multifamily to business clients.',
    category: 'sales',
    color: '#d97706',
    salary: '$80,000 – $300,000+/year',
    timeline: '1–2 years to first major deal',
    demand: 'High',
    steps: [
      {
        phase: 1,
        title: 'Get Your Residential License First',
        duration: '3–4 months',
        description: 'Commercial agents use the same license as residential agents. Complete your pre-license coursework and pass the state exam.',
        actions: [
          'Study all residential fundamentals — they apply to commercial too',
          'Understand legal descriptions, title, and ownership structures',
          'Complete licensing requirements for your state',
        ],
        modules: ['fundamentals', 'agency-law', 'contracts', 'licensing', 'license-law'],
      },
      {
        phase: 2,
        title: 'Study Commercial Real Estate Fundamentals',
        duration: '3–4 weeks',
        description: 'Commercial is a different world: deals take longer, clients are sophisticated, and the analysis is NOI-driven, not comp-driven.',
        actions: [
          'Learn commercial property types: office, retail, industrial, multifamily',
          'Understand commercial lease structures: NNN, gross, modified gross',
          'Study cap rates, NOI, and how commercial assets are valued',
        ],
        modules: ['commercial', 'deal-analysis', 'lease-types'],
      },
      {
        phase: 3,
        title: 'Master Investment Analysis',
        duration: '3–4 weeks',
        description: 'Commercial clients are investors. You must speak their language: IRR, NPV, cash-on-cash, cap rate compression, and pro forma projections.',
        actions: [
          'Model full commercial deals: purchase → operations → exit',
          'Learn how to read rent rolls and operating statements',
          'Understand what drives commercial cap rates in different markets',
        ],
        modules: ['investing', 'real-estate-math', 'deal-analysis', 'taxes-legal'],
      },
      {
        phase: 4,
        title: 'Learn Commercial Financing',
        duration: '2 weeks',
        description: 'Commercial loans work differently: DSCR requirements, amortization schedules, balloon payments, and recourse vs. non-recourse debt.',
        actions: [
          'Study SBA loans, CMBS, life company loans, and bridge financing',
          'Learn how DSCR (1.25×) determines max loan amounts',
          'Understand the difference between residential and commercial underwriting',
        ],
        modules: ['financing', 'credit-rates', 'prorations-closing-math'],
      },
      {
        phase: 5,
        title: 'Build Your Commercial Network',
        duration: 'Ongoing',
        description: 'Commercial deals come from relationships. Join CCIM, CoStar, LoopNet. Network with developers, tenants, lenders, and other brokers.',
        actions: [
          'Join local commercial broker associations',
          'Study your market: vacancy rates, asking rents, cap rate trends',
          'Learn zoning law and how it affects highest and best use',
        ],
        modules: ['government-powers-zoning', 'market-knowledge', 'negotiation', 'real-estate-career'],
      },
    ],
  },

  {
    id: 'str',
    icon: '🏖️',
    title: 'Short-Term Rental (Airbnb) Investor',
    tagline: 'Earn 2–4× long-term rental income on the same property.',
    category: 'investing',
    color: '#ec4899',
    salary: '$2,000 – $15,000+/month per property',
    timeline: 'First booking within 30 days of launch',
    demand: 'Growing',
    steps: [
      {
        phase: 1,
        title: 'Understand the STR Business Model',
        duration: '1–2 weeks',
        description: 'STRs can generate 2–3× the income of long-term rentals — but they require active management. Know the model before you buy.',
        actions: [
          'Study short-term vs. long-term rental income and expense differences',
          'Understand STR platforms: Airbnb, VRBO, direct booking',
          'Learn the key metrics: ADR, occupancy rate, RevPAR',
        ],
        modules: ['short-term-rentals', 'investing', 'fundamentals'],
      },
      {
        phase: 2,
        title: 'Learn Market Analysis for STRs',
        duration: '2 weeks',
        description: 'STR income is location-dependent. A beach house in Miami earns 4× a suburban home in Ohio. Learn to analyze STR markets before buying.',
        actions: [
          'Research top STR markets: tourism, business travel, major events',
          'Use AirDNA or Rabbu to analyze market occupancy rates and ADR',
          'Check local STR regulations — many cities restrict or ban them',
        ],
        modules: ['short-term-rentals', 'market-knowledge', 'property-valuation'],
      },
      {
        phase: 3,
        title: 'Master STR Property Analysis',
        duration: '2 weeks',
        description: 'Underwriting a STR is different from a long-term rental. Seasonal income, higher expenses, and furnishing costs change the math.',
        actions: [
          'Build a STR pro forma: projected monthly income by season',
          'Calculate all expenses: mortgage, HOA, cleaning, supplies, management',
          'Understand how furnishing costs ($10K–$50K) affect first-year returns',
        ],
        modules: ['deal-analysis', 'real-estate-math', 'financing'],
      },
      {
        phase: 4,
        title: 'Learn the Buying Process for STR Properties',
        duration: '2 weeks',
        description: 'Not all lenders allow STR properties. Learn what financing options exist and how to buy in competitive vacation markets.',
        actions: [
          'Study DSCR loans and vacation home financing options',
          'Learn HOA rules — many condos and neighborhoods ban STRs',
          'Inspect everything: pools, septic, HVAC, and appliances get heavy use',
        ],
        modules: ['buying-process', 'inspections', 'financing', 'closing'],
      },
      {
        phase: 5,
        title: 'Set Up & Optimize Your STR',
        duration: '2–4 weeks',
        description: 'A great listing earns 40% more than a mediocre one. Photography, pricing, reviews, and guest experience are your competitive advantages.',
        actions: [
          'Create a 5-star listing: professional photos, compelling description, instant book',
          'Set dynamic pricing: peak season, weekends, special events',
          'Build guest communication templates and a smooth check-in process',
        ],
        modules: ['short-term-rentals', 'technology-marketing', 'marketing'],
      },
      {
        phase: 6,
        title: 'Manage Taxes & Scale',
        duration: 'Ongoing',
        description: 'STR income is taxed differently from long-term rentals. Learn how to use material participation rules to deduct losses. Then scale.',
        actions: [
          'Study the 14-day rule and STR tax classification',
          'Learn how depreciation and material participation offset W-2 income',
          'Systematize operations to manage multiple STRs remotely',
        ],
        modules: ['taxes-legal', 'pm-investor', 'passive-investing'],
      },
    ],
  },

  {
    id: 'developer',
    icon: '🏗️',
    title: 'Real Estate Developer',
    tagline: 'Build from the ground up. Create value where none existed before.',
    category: 'development',
    color: '#0f766e',
    salary: '$100,000 – $1,000,000+ per project',
    timeline: '2–5 years to first completed project',
    demand: 'Specialized',
    steps: [
      {
        phase: 1,
        title: 'Master Real Estate Fundamentals & Finance',
        duration: '4–6 weeks',
        description: 'Development is the most complex form of real estate. You need deep knowledge of financing, valuation, construction, and law before anything.',
        actions: [
          'Learn how real estate creates value through development',
          'Understand property types and highest and best use analysis',
          'Study financing structures: construction loans, mezzanine debt, equity',
        ],
        modules: ['fundamentals', 'financing', 'investing', 'commercial'],
      },
      {
        phase: 2,
        title: 'Learn Zoning, Land Use & Entitlements',
        duration: '3–4 weeks',
        description: 'Zoning is the foundation of development. A parcel\'s zoning determines what you can build. Entitlement is the process of getting permission to build it.',
        actions: [
          'Study zoning classifications: R1, R2, C1, C2, I1, mixed-use',
          'Learn how to read a zoning code and request variances',
          'Understand the entitlement timeline: 6 months to 5 years',
        ],
        modules: ['government-powers-zoning', 'legal-descriptions', 'property-ownership-title'],
      },
      {
        phase: 3,
        title: 'Study Construction & New Development',
        duration: '3–4 weeks',
        description: 'Developers don\'t swing hammers — but you must understand construction enough to manage contractors, read plans, and catch overcharges.',
        actions: [
          'Learn the phases of construction: land, horizontal, vertical',
          'Study new construction contracts, warranties, and builder negotiations',
          'Understand permitting, inspections, and certificate of occupancy',
        ],
        modules: ['new-construction', 'inspections', 'environmental-issues'],
      },
      {
        phase: 4,
        title: 'Master Development Finance & Pro Forma',
        duration: '4–6 weeks',
        description: 'Development deals are modeled on pro forma: project costs, timing, financing, lease-up, and stabilized exit value. Get the numbers wrong and lose everything.',
        actions: [
          'Build a full development pro forma: land + hard costs + soft costs + financing',
          'Study construction loan mechanics: draws, interest reserve, completion guarantee',
          'Learn how equity waterfall structures work in joint ventures',
        ],
        modules: ['deal-analysis', 'real-estate-math', 'taxes-legal', 'passive-investing'],
      },
      {
        phase: 5,
        title: 'Raise Capital & Syndicate',
        duration: '2–4 weeks',
        description: 'Most developers use other people\'s money. Learn how to structure a deal, find investors, and legally raise capital through syndications.',
        actions: [
          'Study private placements: Reg D, 506(b), 506(c)',
          'Learn syndication structures: GP/LP splits, preferred returns, waterfalls',
          'Build an investor track record starting with small deals',
        ],
        modules: ['passive-investing', 'investing', 'taxes-legal'],
      },
      {
        phase: 6,
        title: 'Start Small & Build Experience',
        duration: '1–3 years',
        description: 'The best developers started with small projects: a duplex addition, a garage conversion, a cosmetic teardown. Build your team and track record before going big.',
        actions: [
          'Start with an ADU, small multifamily, or residential subdivision',
          'Assemble your team: architect, contractor, attorney, lender',
          'Get your general contractor license or partner with one',
        ],
        modules: ['new-construction', 'negotiation', 'real-estate-career', 'market-knowledge'],
      },
    ],
  },

  // ── 💰 INVESTING & ACQUISITIONS ──────────────────────────────
  {
    id: 'investment-analyst',
    icon: '📊',
    title: 'Real Estate Investment Analyst',
    tagline: 'Run the numbers that drive multimillion-dollar acquisition decisions.',
    color: '#0891b2',
    salary: '$65,000 – $120,000/year',
    timeline: '3–6 months to first analyst role',
    demand: 'High',
    steps: [
      {
        phase: 1, title: 'Master Real Estate Fundamentals', duration: '2–3 weeks',
        description: 'Investment analysts must understand the full landscape before diving into spreadsheets.',
        actions: ['Study property types and how each is valued', 'Learn market cycles and economic drivers', 'Understand how investors make money in real estate'],
        modules: ['fundamentals', 'property-types', 'terminology', 'market-knowledge'],
      },
      {
        phase: 2, title: 'Build Investment Math Skills', duration: '3–4 weeks',
        description: 'Analysts live in spreadsheets. Master every metric used to evaluate deals.',
        actions: ['Calculate NOI, cap rate, cash-on-cash, IRR, equity multiple', 'Build acquisition models from scratch', 'Run sensitivity analyses on key assumptions'],
        modules: ['deal-analysis', 'real-estate-math', 'property-valuation'],
      },
      {
        phase: 3, title: 'Learn Financing Structures', duration: '2 weeks',
        description: 'Understanding debt is critical — leverage affects every return metric.',
        actions: ['Study senior debt, mezzanine, preferred equity, and JV structures', 'Learn DSCR, LTV, and debt yield', 'Model levered vs. unlevered returns'],
        modules: ['financing', 'credit-rates', 'prorations-closing-math'],
      },
      {
        phase: 4, title: 'Study Acquisition Due Diligence', duration: '2–3 weeks',
        description: 'Analysts support the acquisition team through every step of due diligence.',
        actions: ['Review rent rolls, T-12 financials, and operating statements', 'Learn physical and environmental due diligence', 'Understand title, surveys, and zoning review'],
        modules: ['inspections', 'environmental-issues', 'property-ownership-title', 'legal-descriptions'],
      },
      {
        phase: 5, title: 'Understand Tax & Returns Optimization', duration: '2 weeks',
        description: 'Tax strategy shapes real returns. Analysts must understand depreciation, cost seg, and 1031s.',
        actions: ['Learn depreciation schedules and cost segregation', 'Model after-tax returns for investors', 'Understand 1031 exchange modeling'],
        modules: ['taxes-legal', 'passive-investing', 'investing'],
      },
      {
        phase: 6, title: 'Build Your Analyst Toolkit & Get Hired', duration: '2–4 weeks',
        description: 'Build a deal model portfolio and target acquisitions teams at investment firms, family offices, or REITs.',
        actions: ['Create 3–5 sample acquisition models for different property types', 'Learn Argus or Excel-based underwriting tools', 'Network at NAIOP, ULI, and CRE events'],
        modules: ['commercial', 'real-estate-career', 'market-knowledge'],
      },
    ],
  },

  {
    id: 'acquisitions-analyst',
    icon: '🔍',
    title: 'Acquisitions Analyst',
    tagline: 'Source, screen, and underwrite deals for a real estate investment firm.',
    color: '#7c3aed',
    salary: '$60,000 – $110,000/year',
    timeline: '3–6 months to first role',
    demand: 'Moderate–High',
    steps: [
      {
        phase: 1, title: 'Learn Investment Fundamentals', duration: '2 weeks',
        description: 'Understand the investment lifecycle and what makes a deal worth pursuing.',
        actions: ['Study buy-and-hold, value-add, and development strategies', 'Learn what institutional vs. private equity buyers target', 'Understand deal flow and sourcing pipelines'],
        modules: ['investing', 'fundamentals', 'commercial'],
      },
      {
        phase: 2, title: 'Master Underwriting', duration: '3–4 weeks',
        description: 'Underwriting is the core skill of every acquisitions analyst.',
        actions: ['Build acquisition models: income, expenses, debt, returns', 'Learn how to stress-test assumptions', 'Produce investment committee memos'],
        modules: ['deal-analysis', 'real-estate-math', 'property-valuation', 'financing'],
      },
      {
        phase: 3, title: 'Study Market Research', duration: '2 weeks',
        description: 'Great acquisitions analysts know their market cold.',
        actions: ['Track submarket vacancy, rent growth, and cap rate trends', 'Learn how to build a market report', 'Use CoStar, REIS, and local broker data'],
        modules: ['market-knowledge', 'commercial', 'deal-analysis'],
      },
      {
        phase: 4, title: 'Learn Due Diligence & Closing', duration: '2 weeks',
        description: 'Analysts coordinate the due diligence process from LOI to closing.',
        actions: ['Manage due diligence checklists and timelines', 'Review title reports, surveys, and environmental studies', 'Track closing conditions and lender requirements'],
        modules: ['buying-process', 'closing', 'inspections', 'property-ownership-title'],
      },
      {
        phase: 5, title: 'Build Deal Flow & Get Hired', duration: '2–3 weeks',
        description: 'Demonstrate your skills with a sample deal package.',
        actions: ['Build 2–3 sample acquisition memos with full underwriting', 'Target acquisition roles at local investment firms', 'Network with brokers who source off-market deals'],
        modules: ['real-estate-career', 'negotiation', 'market-knowledge'],
      },
    ],
  },

  {
    id: 'senior-acquisitions-manager',
    icon: '🏆',
    title: 'Senior Acquisitions Manager',
    tagline: 'Lead deal sourcing and close major acquisitions for a real estate firm.',
    color: '#059669',
    salary: '$120,000 – $200,000+/year',
    timeline: '5–8 years from analyst',
    demand: 'Moderate',
    steps: [
      {
        phase: 1, title: 'Build Deep Investment Expertise', duration: '4–6 weeks',
        description: 'Senior acquisitions managers must be experts across every dimension of deal evaluation.',
        actions: ['Master all property types and their valuation methods', 'Study cap rate compression, basis risk, and cycle timing', 'Learn how macroeconomic indicators affect acquisitions'],
        modules: ['investing', 'commercial', 'deal-analysis', 'market-knowledge'],
      },
      {
        phase: 2, title: 'Master Advanced Underwriting & Structuring', duration: '3–4 weeks',
        description: 'Senior roles require sophisticated modeling and deal structuring skills.',
        actions: ['Build complex JV waterfall models', 'Structure preferred returns, promote structures, and co-GP arrangements', 'Model development deals and value-add repositioning'],
        modules: ['real-estate-math', 'financing', 'taxes-legal', 'passive-investing'],
      },
      {
        phase: 3, title: 'Develop Sourcing Networks', duration: 'Ongoing',
        description: 'Senior acquisitions managers generate their own deal flow.',
        actions: ['Build relationships with major brokers in target markets', 'Develop direct seller relationships for off-market deals', 'Join NAIOP, ULI, and industry conferences'],
        modules: ['negotiation', 'real-estate-career', 'market-knowledge'],
      },
      {
        phase: 4, title: 'Lead Due Diligence Teams', duration: '2 weeks',
        description: 'Senior managers coordinate attorneys, engineers, lenders, and analysts.',
        actions: ['Manage the full due diligence process across multiple deals', 'Oversee legal review, title, and environmental clearance', 'Lead investment committee presentations'],
        modules: ['buying-process', 'closing', 'inspections', 'property-ownership-title'],
      },
      {
        phase: 5, title: 'Develop Leadership & Capital Relationships', duration: '3–6 months',
        description: 'Senior roles require capital raising and investor relations skills.',
        actions: ['Learn how to present deals to equity partners and LPs', 'Develop lender relationships across banks, CMBS, and life companies', 'Mentor junior analysts on underwriting and sourcing'],
        modules: ['passive-investing', 'real-estate-career', 'investing'],
      },
    ],
  },

  {
    id: 'director-acquisitions',
    icon: '🎯',
    title: 'Director of Acquisitions',
    tagline: 'Set acquisition strategy and close the largest deals at a real estate firm.',
    color: '#dc2626',
    salary: '$180,000 – $400,000+/year',
    timeline: '8–12 years from analyst',
    demand: 'Competitive',
    steps: [
      {
        phase: 1, title: 'Master the Full Investment Spectrum', duration: '6–8 weeks',
        description: 'Directors must have encyclopedic knowledge of all real estate asset classes and strategies.',
        actions: ['Study institutional-grade analysis across all property types', 'Understand how REITs, family offices, and PE firms differ', 'Learn portfolio theory and capital allocation strategy'],
        modules: ['investing', 'commercial', 'deal-analysis', 'passive-investing', 'market-knowledge'],
      },
      {
        phase: 2, title: 'Build Deal Structuring Expertise', duration: '4 weeks',
        description: 'Directors structure complex transactions involving multiple capital sources.',
        actions: ['Master JV structures, preferred equity, and mezzanine financing', 'Negotiate complex purchase agreements', 'Study earnest money, feasibility periods, and closing conditions'],
        modules: ['financing', 'contracts-advanced', 'negotiation', 'taxes-legal'],
      },
      {
        phase: 3, title: 'Develop Market Leadership', duration: 'Ongoing',
        description: 'Directors are the face of their firm in target markets.',
        actions: ['Lead broker coverage and principal-to-principal relationships', 'Speak at industry events and build market reputation', 'Develop proprietary deal flow through relationships'],
        modules: ['market-knowledge', 'real-estate-career', 'negotiation'],
      },
      {
        phase: 4, title: 'Lead Capital Strategy', duration: '2–4 weeks',
        description: 'Directors manage investor relationships and capital deployment.',
        actions: ['Present acquisition pipeline to institutional partners', 'Set return hurdles and investment criteria for the firm', 'Manage disposition strategy alongside acquisitions'],
        modules: ['passive-investing', 'taxes-legal', 'investing', 'commercial'],
      },
    ],
  },

  {
    id: 're-investment-associate',
    icon: '📋',
    title: 'Real Estate Investment Associate',
    tagline: 'Support senior acquisitions professionals and learn the deal business.',
    color: '#f59e0b',
    salary: '$55,000 – $90,000/year',
    timeline: '2–4 months to first role',
    demand: 'High',
    steps: [
      {
        phase: 1, title: 'Build Foundational Investment Knowledge', duration: '2–3 weeks',
        description: 'Investment associates need a solid grounding in real estate finance before joining a team.',
        actions: ['Learn core investment metrics: NOI, cap rate, cash-on-cash, IRR', 'Study property types and investment strategies', 'Understand market cycles and what drives value'],
        modules: ['investing', 'fundamentals', 'deal-analysis', 'market-knowledge'],
      },
      {
        phase: 2, title: 'Develop Financial Modeling Skills', duration: '3 weeks',
        description: 'Associates build and maintain acquisition models that support senior deal leads.',
        actions: ['Build a full acquisition model in Excel', 'Learn to sensitize assumptions and present results', 'Practice modeling different capital structures'],
        modules: ['real-estate-math', 'financing', 'property-valuation'],
      },
      {
        phase: 3, title: 'Learn Due Diligence Support', duration: '2 weeks',
        description: 'Associates coordinate document collection and track due diligence progress.',
        actions: ['Build and manage due diligence checklists', 'Organize data rooms and coordinate third-party reports', 'Summarize inspection and environmental reports for senior review'],
        modules: ['inspections', 'environmental-issues', 'buying-process', 'closing'],
      },
      {
        phase: 4, title: 'Develop Market Research Capabilities', duration: '1–2 weeks',
        description: 'Associates produce market reports that inform acquisition decisions.',
        actions: ['Track rent, vacancy, and sales comps in target submarkets', 'Create submarket one-pagers for investment committee review', 'Learn to use CoStar, LoopNet, and local broker data'],
        modules: ['market-knowledge', 'commercial', 'deal-analysis'],
      },
      {
        phase: 5, title: 'Get Hired & Grow', duration: '2–3 weeks',
        description: 'Land your first associate role and build toward an analyst or senior associate title.',
        actions: ['Prepare deal modeling samples to show in interviews', 'Network at local CRE events and via LinkedIn', 'Target boutique investment firms, family offices, and PE shops'],
        modules: ['real-estate-career', 'negotiation'],
      },
    ],
  },

  {
    id: 'multifamily-analyst',
    icon: '🏢',
    title: 'Multifamily Investment Analyst',
    tagline: 'Underwrite apartment deals from small rentals to 500-unit institutional assets.',
    color: '#6366f1',
    salary: '$65,000 – $115,000/year',
    timeline: '3–5 months to first role',
    demand: 'Very High',
    steps: [
      {
        phase: 1, title: 'Learn Multifamily Fundamentals', duration: '2–3 weeks',
        description: 'Multifamily is the most active investment sector. Know the asset class deeply.',
        actions: ['Study apartment types: garden, mid-rise, high-rise', 'Learn multifamily metrics: occupancy, effective rent, expense ratios', 'Understand Class A, B, and C asset differences'],
        modules: ['rentals', 'property-types', 'fundamentals', 'investing'],
      },
      {
        phase: 2, title: 'Master Multifamily Underwriting', duration: '3–4 weeks',
        description: 'Multifamily deals are underwritten on trailing-12 income statements and rent rolls.',
        actions: ['Read and analyze rent rolls and T-12 financials', 'Model stabilized NOI and value-add pro forma', 'Calculate cap rate, cash-on-cash, and equity multiple'],
        modules: ['deal-analysis', 'real-estate-math', 'property-valuation'],
      },
      {
        phase: 3, title: 'Understand Agency & Bridge Debt', duration: '2 weeks',
        description: 'Multifamily has unique financing options through Fannie Mae, Freddie Mac, and HUD.',
        actions: ['Study Fannie/Freddie loan programs and how they are sized', 'Learn bridge lending for value-add acquisitions', 'Understand interest-only periods and their effect on cash flow'],
        modules: ['financing', 'credit-rates', 'prorations-closing-math'],
      },
      {
        phase: 4, title: 'Learn Property Operations', duration: '2 weeks',
        description: 'Analysts must understand operations to model realistic expenses.',
        actions: ['Study typical multifamily expense ratios by market and class', 'Learn how property management fees, CapEx, and payroll affect NOI', 'Understand how vacancy and collection loss are modeled'],
        modules: ['property-management', 'pm-investor', 'rentals'],
      },
      {
        phase: 5, title: 'Build a Multifamily Deal Portfolio', duration: '2–3 weeks',
        description: 'Stand out by presenting real deal analyses in interviews.',
        actions: ['Underwrite 5–10 real apartment deals in your target market', 'Build a sample IC memo with investment thesis', 'Network with multifamily brokers at local NMHC events'],
        modules: ['market-knowledge', 'real-estate-career', 'commercial'],
      },
    ],
  },

  {
    id: 'commercial-investment-associate',
    icon: '🏗️',
    title: 'Commercial Investment Associate',
    tagline: 'Support CRE investment decisions across office, retail, industrial, and mixed-use.',
    color: '#d97706',
    salary: '$60,000 – $105,000/year',
    timeline: '3–5 months to first role',
    demand: 'Moderate–High',
    steps: [
      {
        phase: 1, title: 'Learn Commercial Real Estate Fundamentals', duration: '3 weeks',
        description: 'Commercial investing requires understanding lease structures, NOI-driven valuation, and institutional buyer behavior.',
        actions: ['Study NNN, gross, and modified gross leases', 'Learn how commercial cap rates differ by asset class', 'Understand how tenant credit affects asset value'],
        modules: ['commercial', 'lease-types', 'fundamentals', 'property-types'],
      },
      {
        phase: 2, title: 'Master Commercial Underwriting', duration: '3–4 weeks',
        description: 'Commercial deals require detailed income-and-expense modeling driven by leases.',
        actions: ['Model income from lease abstracts: base rent, escalations, recoveries', 'Calculate NOI, cap rate, and valuation', 'Build 10-year DCF models and IRR calculations'],
        modules: ['deal-analysis', 'real-estate-math', 'property-valuation'],
      },
      {
        phase: 3, title: 'Study Commercial Financing', duration: '2 weeks',
        description: 'Commercial loans are underwritten differently from residential.',
        actions: ['Learn CMBS, life company, bank, and bridge debt structures', 'Understand DSCR minimums and debt yield tests', 'Model the effect of different debt structures on equity returns'],
        modules: ['financing', 'credit-rates', 'prorations-closing-math'],
      },
      {
        phase: 4, title: 'Learn Market Research & Due Diligence', duration: '2 weeks',
        description: 'Commercial analysts track market conditions and support the due diligence process.',
        actions: ['Track submarket vacancy, asking rents, and comparable sales', 'Review ALTA surveys, Phase I studies, and zoning reports', 'Abstract leases and identify risks'],
        modules: ['market-knowledge', 'environmental-issues', 'government-powers-zoning', 'inspections'],
      },
      {
        phase: 5, title: 'Develop Your CRE Career', duration: '2–3 weeks',
        description: 'Commercial investment roles are competitive — demonstrate your analytical edge.',
        actions: ['Build sample deal memos for different asset types', 'Obtain CCIM or CRE Analyst certification', 'Network via NAIOP, SIOR, and local broker events'],
        modules: ['real-estate-career', 'negotiation', 'commercial'],
      },
    ],
  },

  {
    id: 'pe-re-analyst',
    icon: '💼',
    title: 'Private Equity Real Estate Analyst',
    tagline: 'Underwrite institutional-grade acquisitions at a private equity firm.',
    color: '#1e40af',
    salary: '$80,000 – $140,000/year + bonus',
    timeline: '4–6 months, often requires finance background',
    demand: 'Competitive',
    steps: [
      {
        phase: 1, title: 'Build Investment & Finance Foundation', duration: '3–4 weeks',
        description: 'PE real estate firms expect strong financial modeling and investment analysis skills from day one.',
        actions: ['Master DCF, IRR, equity multiple, and waterfall modeling', 'Study institutional investment criteria and return hurdles', 'Learn core, core-plus, value-add, and opportunistic strategies'],
        modules: ['investing', 'deal-analysis', 'real-estate-math', 'passive-investing'],
      },
      {
        phase: 2, title: 'Master All Commercial Property Types', duration: '3 weeks',
        description: 'PE firms often operate across multiple asset classes.',
        actions: ['Study office, industrial, retail, multifamily, and hotel fundamentals', 'Learn how each asset type is valued and financed', 'Understand which sectors are in favor in current market cycles'],
        modules: ['commercial', 'property-types', 'market-knowledge', 'financing'],
      },
      {
        phase: 3, title: 'Learn Capital Structures & Debt', duration: '2–3 weeks',
        description: 'PE deals involve complex capital stacks with multiple layers of debt and equity.',
        actions: ['Study senior debt, mezzanine, preferred equity, and GP/LP structures', 'Learn how to model a waterfall with multiple tiers and promotes', 'Understand recourse vs. non-recourse debt'],
        modules: ['financing', 'taxes-legal', 'prorations-closing-math'],
      },
      {
        phase: 4, title: 'Develop Tax & Structuring Knowledge', duration: '2 weeks',
        description: 'PE firms optimize returns through tax structuring and depreciation strategies.',
        actions: ['Learn cost segregation, bonus depreciation, and 1031 exchanges', 'Study fund-level vs. deal-level tax considerations', 'Understand how returns are reported to LPs'],
        modules: ['taxes-legal', 'passive-investing', 'investing'],
      },
      {
        phase: 5, title: 'Build PE Deal Portfolio & Break In', duration: '3–4 weeks',
        description: 'PE roles are highly competitive. Build a standout analytical portfolio.',
        actions: ['Create 3–5 institutional-quality deal memos', 'Practice modeling live deals from OM packages', 'Network through CRE finance forums, LinkedIn, and PERE events'],
        modules: ['real-estate-career', 'market-knowledge', 'commercial'],
      },
    ],
  },

  {
    id: 're-fund-analyst',
    icon: '📈',
    title: 'Real Estate Fund Analyst',
    tagline: 'Support portfolio management and investor reporting at a real estate fund.',
    color: '#0f766e',
    salary: '$70,000 – $120,000/year',
    timeline: '3–5 months to first role',
    demand: 'Moderate',
    steps: [
      {
        phase: 1, title: 'Learn Fund Structures & Strategies', duration: '2–3 weeks',
        description: 'Real estate funds operate as open-end or closed-end vehicles with specific return mandates.',
        actions: ['Study core, value-add, and opportunistic fund strategies', 'Learn how fund returns are calculated: IRR, TVPI, DPI', 'Understand LP/GP structures and fee arrangements'],
        modules: ['passive-investing', 'investing', 'taxes-legal'],
      },
      {
        phase: 2, title: 'Master Portfolio Analysis', duration: '3 weeks',
        description: 'Fund analysts track the performance of every asset in the portfolio.',
        actions: ['Build portfolio-level return attribution', 'Track occupancy, NOI growth, and valuation updates', 'Produce quarterly investor reports'],
        modules: ['deal-analysis', 'real-estate-math', 'property-valuation'],
      },
      {
        phase: 3, title: 'Study Acquisition & Disposition Support', duration: '2 weeks',
        description: 'Fund analysts support every deal entering or leaving the portfolio.',
        actions: ['Learn acquisition underwriting at the fund level', 'Study disposition strategies: 1031, outright sale, recapitalization', 'Model dispositions vs. hold scenarios'],
        modules: ['investing', 'taxes-legal', 'financing', 'closing'],
      },
      {
        phase: 4, title: 'Develop Investor Relations Skills', duration: '2 weeks',
        description: 'Fund analysts produce materials that keep LPs informed and confident.',
        actions: ['Learn how to write investor letters and quarterly updates', 'Understand waterfall calculations and carried interest distributions', 'Build presentation decks for investor meetings'],
        modules: ['passive-investing', 'real-estate-career', 'market-knowledge'],
      },
      {
        phase: 5, title: 'Get Into Fund Roles', duration: '2–3 weeks',
        description: 'Fund analyst roles are at asset managers, life insurance companies, and PE firms.',
        actions: ['Target Blackstone, CBRE IM, Ares, Brookfield, or local investment managers', 'Obtain CFA Level 1 or CAIA certification', 'Network at PERE, IMN, and industry fund conferences'],
        modules: ['real-estate-career', 'commercial', 'market-knowledge'],
      },
    ],
  },

  {
    id: 'asset-acquisition-specialist',
    icon: '🔑',
    title: 'Asset Acquisition Specialist',
    tagline: 'Find and secure specific property types for investors or corporate clients.',
    color: '#7c3aed',
    salary: '$65,000 – $130,000/year',
    timeline: '3–6 months to first role',
    demand: 'Moderate',
    steps: [
      {
        phase: 1, title: 'Build Real Estate Investment Knowledge', duration: '2–3 weeks',
        description: 'Acquisition specialists need to speak fluently about value, risk, and returns.',
        actions: ['Study investment strategies and what different buyers target', 'Learn how to evaluate properties quickly', 'Understand market fundamentals and what drives asset values'],
        modules: ['investing', 'fundamentals', 'market-knowledge', 'deal-analysis'],
      },
      {
        phase: 2, title: 'Master Property Valuation', duration: '2–3 weeks',
        description: 'Specialists must assess value accurately before recommending a deal.',
        actions: ['Learn income, sales comparison, and cost approaches to value', 'Study how to pull and analyze comps', 'Understand how location, condition, and lease terms affect price'],
        modules: ['property-valuation', 'deal-analysis', 'commercial', 'real-estate-math'],
      },
      {
        phase: 3, title: 'Develop Sourcing & Negotiation Skills', duration: '2 weeks',
        description: 'The best acquisition specialists generate off-market deal flow.',
        actions: ['Build relationships with brokers in target asset types', 'Learn direct mail, cold outreach, and networking strategies', 'Develop negotiation skills for on- and off-market deals'],
        modules: ['negotiation', 'buying-process', 'market-knowledge'],
      },
      {
        phase: 4, title: 'Learn Due Diligence & Closing', duration: '2 weeks',
        description: 'Specialists manage deals through to successful closing.',
        actions: ['Oversee physical, legal, and financial due diligence', 'Coordinate with lenders, attorneys, and title companies', 'Track milestones and manage closing timelines'],
        modules: ['inspections', 'closing', 'property-ownership-title', 'contracts'],
      },
    ],
  },

  {
    id: 'distressed-asset-analyst',
    icon: '⚠️',
    title: 'Distressed Asset Analyst',
    tagline: 'Find deep-discount properties in foreclosure, bankruptcy, or default.',
    color: '#b45309',
    salary: '$60,000 – $120,000/year',
    timeline: '3–6 months to first role',
    demand: 'Cyclical — peaks during downturns',
    steps: [
      {
        phase: 1, title: 'Learn Distressed Property Types & Sources', duration: '2–3 weeks',
        description: 'Distressed assets come from different legal and financial situations — each with unique risks.',
        actions: ['Study pre-foreclosure, auction, REO, and short sales', 'Learn note buying and non-performing loan (NPL) acquisition', 'Understand bankruptcy and receivership sales'],
        modules: ['distressed-properties', 'property-ownership-title', 'fundamentals'],
      },
      {
        phase: 2, title: 'Master Distressed Underwriting', duration: '3 weeks',
        description: 'Distressed deals require deep discount analysis and scenario modeling.',
        actions: ['Calculate maximum acquisition price based on exit strategy', 'Model renovation costs, carrying costs, and disposition timing', 'Apply the 70% rule and distress discount factors'],
        modules: ['deal-analysis', 'real-estate-math', 'flipping-brrrr'],
      },
      {
        phase: 3, title: 'Learn the Legal Framework', duration: '2 weeks',
        description: 'Distressed acquisitions are legally complex. Know foreclosure law and title risk.',
        actions: ['Study judicial vs. non-judicial foreclosure processes', 'Understand title defects and how to cure them', 'Learn what conveys at a foreclosure auction vs. REO sale'],
        modules: ['property-ownership-title', 'transfer-alienation', 'contracts', 'legal-descriptions'],
      },
      {
        phase: 4, title: 'Study Financing for Distressed Deals', duration: '2 weeks',
        description: 'Distressed assets rarely qualify for conventional financing.',
        actions: ['Learn hard money and private lending structures', 'Study cash-purchase strategies and private capital raising', 'Understand fix-and-flip lending terms and exit timelines'],
        modules: ['financing', 'credit-rates', 'flipping-brrrr'],
      },
      {
        phase: 5, title: 'Build Your Distressed Deal Pipeline', duration: 'Ongoing',
        description: 'Distressed deal flow requires consistent research and outreach.',
        actions: ['Monitor county courthouse records, MLS distressed flags, and auction sites', 'Build relationships with bank REO departments and receivers', 'Network with foreclosure and bankruptcy attorneys'],
        modules: ['market-knowledge', 'negotiation', 'real-estate-career', 'distressed-properties'],
      },
    ],
  },

  {
    id: 're-portfolio-analyst',
    icon: '📂',
    title: 'Real Estate Portfolio Analyst',
    tagline: 'Monitor and optimize performance across a multi-property investment portfolio.',
    color: '#0369a1',
    salary: '$65,000 – $115,000/year',
    timeline: '3–5 months to first role',
    demand: 'Moderate–High',
    steps: [
      {
        phase: 1, title: 'Learn Portfolio & Asset Management Basics', duration: '2–3 weeks',
        description: 'Portfolio analysts track every property in a portfolio and identify opportunities for improvement.',
        actions: ['Learn the difference between asset management and property management', 'Study key portfolio metrics: WAULT, occupancy, NOI growth, cap rate', 'Understand how valuations are updated and reported'],
        modules: ['investing', 'deal-analysis', 'property-management'],
      },
      {
        phase: 2, title: 'Master Financial Analysis & Reporting', duration: '3 weeks',
        description: 'Portfolio analysts produce accurate financial reporting for owners and investors.',
        actions: ['Build property-level and portfolio-level P&L reports', 'Track budget vs. actuals and explain variances', 'Produce quarterly and annual investor reports'],
        modules: ['real-estate-math', 'taxes-legal', 'pm-investor'],
      },
      {
        phase: 3, title: 'Develop Valuation Skills', duration: '2 weeks',
        description: 'Portfolios are periodically revalued — analysts support the appraisal and internal valuation process.',
        actions: ['Learn income and sales approaches to valuation', 'Study cap rate benchmarking by market and asset type', 'Understand how to build a broker opinion of value (BOV)'],
        modules: ['property-valuation', 'market-knowledge', 'commercial'],
      },
      {
        phase: 4, title: 'Learn Disposition & Hold/Sell Analysis', duration: '2 weeks',
        description: 'Portfolio analysts recommend when to hold, sell, or refinance assets.',
        actions: ['Model hold vs. sell scenarios using IRR and net proceeds', 'Understand 1031 exchange strategy in portfolio context', 'Learn how market timing affects disposition pricing'],
        modules: ['taxes-legal', 'financing', 'deal-analysis', 'investing'],
      },
      {
        phase: 5, title: 'Build Your Portfolio & Get Hired', duration: '2–3 weeks',
        description: 'Portfolio analyst roles are at REITs, family offices, investment managers, and large operators.',
        actions: ['Create sample portfolio reporting dashboards', 'Obtain Excel/Argus proficiency and CFA Level 1 if possible', 'Network at ULI, NMHC, or NAREIT events'],
        modules: ['real-estate-career', 'market-knowledge'],
      },
    ],
  },

  {
    id: 'syndication-manager',
    icon: '🤝',
    title: 'Real Estate Syndication Manager',
    tagline: "Pool investor capital to acquire large real estate deals you couldn't buy alone.",
    color: '#059669',
    salary: '$80,000 – $500,000+/year (deal-dependent)',
    timeline: '6–18 months to first syndication close',
    demand: 'Growing',
    steps: [
      {
        phase: 1, title: 'Learn Syndication Fundamentals', duration: '2–3 weeks',
        description: 'Syndications allow GPs to raise capital from passive investors to acquire and operate real estate.',
        actions: ['Study the GP/LP structure and how profits are split', 'Learn preferred returns, equity multiples, and promote structures', 'Understand Reg D 506(b) and 506(c) offerings'],
        modules: ['passive-investing', 'investing', 'fundamentals'],
      },
      {
        phase: 2, title: 'Master Deal Underwriting & Structuring', duration: '3–4 weeks',
        description: 'Syndication managers underwrite deals and structure the offering to attract investors.',
        actions: ['Build full acquisition models with investor return projections', 'Design equity waterfall structures', 'Create investor return scenarios at different performance levels'],
        modules: ['deal-analysis', 'real-estate-math', 'financing', 'taxes-legal'],
      },
      {
        phase: 3, title: 'Learn SEC Compliance & Legal Requirements', duration: '2 weeks',
        description: 'Raising capital from investors is securities activity. Compliance is not optional.',
        actions: ['Study Regulation D exemptions and accredited investor rules', 'Learn what must be in a Private Placement Memorandum (PPM)', 'Understand the role of securities attorneys in syndications'],
        modules: ['federal-real-estate-laws', 'contracts', 'license-law'],
      },
      {
        phase: 4, title: 'Build Your Investor Network', duration: '3–6 months',
        description: 'Syndications live or die by your ability to raise capital. Build trust before you need money.',
        actions: ['Create educational content for investors: newsletters, webinars, podcast', 'Network at real estate investor meetups and conferences', 'Build an investor CRM and relationship nurture system'],
        modules: ['marketing', 'technology-marketing', 'real-estate-career'],
      },
      {
        phase: 5, title: 'Launch Your First Deal', duration: '3–12 months',
        description: 'Start with a smaller deal where you can execute flawlessly.',
        actions: ['Source a deal, complete due diligence, and secure financing', 'Create the offering documents with an attorney', 'Raise capital from your investor network and close'],
        modules: ['buying-process', 'closing', 'negotiation', 'investing'],
      },
      {
        phase: 6, title: 'Operate & Report to Investors', duration: 'Ongoing',
        description: 'Great syndicators are great operators. Consistent distributions and transparent reporting build your track record.',
        actions: ['Produce monthly or quarterly investor reports', 'Execute your business plan: renovations, leasing, expense reductions', 'Prepare for refinance or sale within your projected hold period'],
        modules: ['property-management', 'pm-investor', 'taxes-legal', 'passive-investing'],
      },
    ],
  },

  {
    id: 'capital-raising-associate',
    icon: '💸',
    title: 'Real Estate Capital Raising Associate',
    tagline: 'Raise equity and debt capital from investors and lenders for real estate deals.',
    color: '#6d28d9',
    salary: '$65,000 – $150,000/year + carried interest',
    timeline: '3–6 months to first role',
    demand: 'Moderate',
    steps: [
      {
        phase: 1, title: 'Learn Investment Structures & Returns', duration: '2–3 weeks',
        description: 'Capital raisers must explain deals compellingly to sophisticated investors.',
        actions: ['Master GP/LP structures, preferred returns, and waterfall mechanics', 'Study how debt and equity are combined in real estate deals', 'Learn to present investment return metrics clearly'],
        modules: ['passive-investing', 'investing', 'deal-analysis'],
      },
      {
        phase: 2, title: 'Understand Investor Types & Motivations', duration: '2 weeks',
        description: 'Different investors have different risk tolerances, return requirements, and investment constraints.',
        actions: ['Study family offices, HNW individuals, RIAs, and institutions', 'Learn 1031 exchange capital raising and Delaware Statutory Trusts (DSTs)', 'Understand accredited investor rules and Reg D exemptions'],
        modules: ['passive-investing', 'federal-real-estate-laws', 'taxes-legal'],
      },
      {
        phase: 3, title: 'Build Investor Presentations & Materials', duration: '2 weeks',
        description: 'Capital raisers produce the materials that close investor commitments.',
        actions: ['Create compelling investor decks and offering summaries', 'Write executive summaries with a clear investment thesis', 'Build financial models investors can follow and trust'],
        modules: ['marketing', 'real-estate-math', 'deal-analysis'],
      },
      {
        phase: 4, title: 'Develop Investor Relations Skills', duration: 'Ongoing',
        description: 'Long-term success in capital raising is about relationships and trust.',
        actions: ['Build an investor pipeline using CRM tools', 'Create a regular communication cadence: newsletters, webinars, calls', 'Handle investor objections professionally'],
        modules: ['technology-marketing', 'real-estate-career', 'negotiation'],
      },
      {
        phase: 5, title: 'Understand SEC Compliance', duration: '1–2 weeks',
        description: 'Raising capital is securities activity. Know the rules.',
        actions: ['Study Reg D 506(b) vs. 506(c) and general solicitation rules', 'Understand broker-dealer vs. finder arrangements', 'Know when to involve a securities attorney'],
        modules: ['federal-real-estate-laws', 'ethics', 'license-law'],
      },
    ],
  },

  {
    id: 're-investment-manager',
    icon: '🏦',
    title: 'Real Estate Investment Manager',
    tagline: 'Manage an investment portfolio from acquisition through disposition.',
    color: '#d97706',
    salary: '$120,000 – $250,000+/year',
    timeline: '6–10 years from analyst to manager',
    demand: 'Moderate',
    steps: [
      {
        phase: 1, title: 'Master All Facets of Real Estate Investment', duration: '4–6 weeks',
        description: 'Investment managers must be experts across acquisition, operations, financing, and disposition.',
        actions: ['Study all property types and their investment characteristics', 'Master acquisition underwriting, asset management, and disposition analysis', 'Understand fund structures and investor reporting'],
        modules: ['investing', 'commercial', 'deal-analysis', 'passive-investing', 'market-knowledge'],
      },
      {
        phase: 2, title: 'Develop Leadership & Team Management', duration: '3–4 weeks',
        description: 'Investment managers lead teams of analysts and work closely with property management.',
        actions: ['Delegate and review underwriting work effectively', 'Build processes for deal approval and portfolio monitoring', 'Develop performance management and mentoring skills'],
        modules: ['real-estate-career', 'property-management', 'pm-investor'],
      },
      {
        phase: 3, title: 'Build Capital & Lender Relationships', duration: 'Ongoing',
        description: 'Investment managers maintain relationships with capital sources and debt providers.',
        actions: ['Develop relationships with senior lenders, bridge lenders, and equity partners', 'Lead investor presentations and annual meetings', 'Negotiate financing terms on behalf of the portfolio'],
        modules: ['financing', 'negotiation', 'passive-investing'],
      },
      {
        phase: 4, title: 'Drive Asset Management Execution', duration: '3 weeks',
        description: 'Investment managers drive value creation across every asset in the portfolio.',
        actions: ['Set and monitor NOI targets for every property', 'Oversee capital improvement programs and lease-up strategies', 'Review and approve major operating and capital decisions'],
        modules: ['property-management', 'pm-investor', 'taxes-legal', 'deal-analysis'],
      },
      {
        phase: 5, title: 'Lead Dispositions & Recapitalizations', duration: '2–4 weeks',
        description: 'Investment managers drive exit decisions and maximize returns at disposition.',
        actions: ['Determine optimal hold period and exit strategy for each asset', 'Run sale processes: broker selection, marketing, LOI evaluation', 'Manage closing and investor distribution processes'],
        modules: ['selling-process', 'closing', 'taxes-legal', 'negotiation'],
      },
    ],
  },
];

const ROLE_MODULES = {
  // Sales & Brokerage
  'Real Estate Sales Agent': ['fundamentals', 'terminology', 'agency-law', 'license-law', 'ethics', 'contracts', 'buying-process', 'selling-process', 'negotiation', 'marketing', 'property-valuation', 'technology-marketing'],
  'Residential Real Estate Agent': ['fundamentals', 'agency-law', 'license-law', 'ethics', 'contracts', 'buying-process', 'selling-process', 'negotiation', 'marketing', 'property-valuation', 'technology-marketing', 'market-knowledge'],
  "Buyer's Agent": ['fundamentals', 'agency-law', 'buyer-representation', 'contracts', 'pre-approval', 'financing', 'credit-rates', 'buying-process', 'negotiation', 'inspections', 'closing'],
  'Listing Agent': ['listing-agreements', 'listing-agreement-types', 'property-valuation', 'pricing-strategy', 'preparing-to-sell', 'marketing', 'negotiation', 'seller-disclosure', 'contracts', 'selling-process'],
  'Commercial Real Estate Broker': ['commercial', 'commercial-basics', 'commercial-properties', 'lease-types', 'contracts', 'negotiation', 'property-valuation', 'license-law', 'ethics'],
  'Industrial Leasing Broker': ['commercial', 'commercial-properties', 'lease-types', 'lease-fundamentals', 'contracts', 'negotiation', 'market-knowledge'],
  'Retail Leasing Broker': ['commercial', 'commercial-properties', 'lease-types', 'lease-fundamentals', 'contracts', 'negotiation', 'market-knowledge'],
  'Office Leasing Agent': ['commercial', 'commercial-basics', 'lease-types', 'lease-fundamentals', 'contracts', 'negotiation'],
  'Investment Sales Associate': ['investing', 'investment-metrics', 'deal-analysis', 'property-valuation', 'commercial', 'negotiation', 'financing'],
  'Senior Investment Sales Broker': ['investing', 'investment-metrics', 'deal-analysis', 'property-valuation', 'commercial', 'negotiation', 'financing', 'syndications-explained'],
  'Land Acquisition Agent': ['fundamentals', 'property-types', 'government-powers-zoning', 'legal-descriptions', 'due-diligence', 'environmental-issues', 'contracts', 'negotiation'],
  'Luxury Real Estate Advisor': ['fundamentals', 'agency-law', 'contracts', 'marketing', 'negotiation', 'technology-marketing', 'property-valuation', 'market-knowledge'],
  'Relocation Consultant': ['fundamentals', 'buying-process', 'market-knowledge', 'agency-law', 'contracts', 'financing', 'pre-approval'],
  'New Home Sales Consultant': ['new-construction', 'buying-new-construction', 'contracts', 'financing', 'negotiation', 'closing'],
  'Leasing Consultant': ['lease-fundamentals', 'lease-types', 'tenant-screening', 'fair-housing-deep-dive', 'property-management'],
  'Apartment Leasing Specialist': ['lease-fundamentals', 'lease-types', 'tenant-screening', 'fair-housing-deep-dive', 'property-management', 'eviction-process'],
  'Timeshare Sales Representative': ['fundamentals', 'contracts', 'negotiation', 'marketing'],
  'Associate Broker': ['license-law', 'contracts-advanced', 'agency-law', 'ethics', 'trust-accounts-compliance', 'disciplinary-process', 'property-ownership-title'],
  'Managing Broker': ['license-law', 'trust-accounts-compliance', 'disciplinary-process', 'contracts-advanced', 'real-estate-career', 'ethics', 'agency-law'],
  'Designated Managing Broker': ['license-law', 'trust-accounts-compliance', 'disciplinary-process', 'contracts-advanced', 'real-estate-career', 'agency-law', 'fiduciary-duties'],
  // Finance & Analytics
  'Real Estate Financial Analyst': ['deal-analysis', 'investment-metrics', 'financing', 'property-valuation', 'core-metrics', 'real-estate-math', 'prorations-closing-math'],
  'Senior Real Estate Analyst': ['deal-analysis', 'investment-metrics', 'financing', 'property-valuation', 'core-metrics', 'commercial', 'market-mechanics'],
  'Real Estate Asset Management Analyst': ['property-management', 'investment-metrics', 'deal-analysis', 'core-metrics', 'lease-types', 'financing', 'pm-systems'],
  'Real Estate Underwriter': ['financing', 'mortgage-types', 'credit-rates', 'credit-scores', 'property-valuation', 'deal-analysis', 'appraisals'],
  'Mortgage Loan Officer': ['financing', 'mortgage-types', 'mortgage-math', 'credit-rates', 'credit-scores', 'respa-tila', 'federal-real-estate-laws', 'pre-approval'],
  'Mortgage Loan Originator': ['financing', 'mortgage-types', 'mortgage-math', 'credit-rates', 'credit-scores', 'respa-tila', 'pre-approval'],
  'Mortgage Broker': ['financing', 'mortgage-types', 'mortgage-math', 'mortgage-math-advanced', 'credit-rates', 'respa-tila', 'interest-rates'],
  'Loan Processor': ['financing', 'mortgage-types', 'credit-scores', 'respa-tila', 'closing', 'closing-costs', 'prorations-closing-math'],
  'Real Estate Capital Markets Analyst': ['financing', 'investment-metrics', 'deal-analysis', 'syndications-explained', 'passive-investing', 'core-metrics'],
  'Real Estate Economist': ['market-mechanics', 'mkt-cycles', 'mkt-indicators', 'market-knowledge', 'investment-metrics', 'core-metrics'],
  'Commercial Real Estate Appraiser': ['appraisals', 'three-approaches-value', 'property-valuation', 'commercial-basics', 'legal-descriptions', 'environmental-issues'],
  'Valuation Analyst': ['appraisals', 'three-approaches-value', 'property-valuation', 'deal-analysis', 'investment-metrics', 'commercial-basics'],
  // Investing & Acquisitions
  'Real Estate Investment Analyst': ['deal-analysis', 'investment-metrics', 'investment-strategies', 'financing', 'property-valuation', 'core-metrics', 'due-diligence'],
  'Acquisitions Analyst': ['deal-analysis', 'investment-metrics', 'investing', 'financing', 'due-diligence', 'property-valuation', 'commercial'],
  'Senior Acquisitions Manager': ['deal-analysis', 'investment-metrics', 'investing', 'financing', 'commercial', 'negotiation', 'syndications-explained'],
  'Director of Acquisitions': ['deal-analysis', 'investment-metrics', 'investing', 'financing', 'commercial', 'negotiation', 'syndications-explained', 'passive-investing'],
  'Real Estate Investment Associate': ['deal-analysis', 'investment-metrics', 'fundamentals', 'financing', 'property-valuation', 'core-metrics'],
  'Multifamily Investment Analyst': ['deal-analysis', 'investment-metrics', 'rentals', 'landlord-fundamentals', 'financing', 'core-metrics', 'property-management'],
  'Commercial Investment Associate': ['commercial', 'commercial-basics', 'deal-analysis', 'investment-metrics', 'lease-types', 'financing', 'property-valuation'],
  'Private Equity Real Estate Analyst': ['deal-analysis', 'investment-metrics', 'financing', 'syndications-explained', 'passive-investing', 'commercial', 'core-metrics'],
  'Real Estate Fund Analyst': ['investment-metrics', 'deal-analysis', 'passive-investing', 'syndications-explained', 'financing', 'core-metrics'],
  'Asset Acquisition Specialist': ['deal-analysis', 'investment-strategies', 'investing', 'property-valuation', 'negotiation', 'due-diligence'],
  'Distressed Asset Analyst': ['distressed-properties', 'foreclosure-types', 'deal-analysis', 'investment-metrics', 'property-valuation', 'financing'],
  'Real Estate Portfolio Analyst': ['investment-metrics', 'core-metrics', 'property-management', 'deal-analysis', 'financing', 'pm-systems'],
  'Real Estate Syndication Manager': ['syndications-explained', 'passive-investing', 'investment-metrics', 'deal-analysis', 'financing', 'taxes-legal'],
  'Real Estate Capital Raising Associate': ['syndications-explained', 'passive-investing', 'investment-metrics', 'financing', 'deal-analysis'],
  'Real Estate Investment Manager': ['investment-metrics', 'deal-analysis', 'investing', 'financing', 'syndications-explained', 'property-management', 'commercial'],
  // Development & Construction
  'Real Estate Development Analyst': ['deal-analysis', 'investment-metrics', 'financing', 'government-powers-zoning', 'environmental-issues', 'legal-descriptions', 'property-valuation'],
  'Development Associate': ['deal-analysis', 'financing', 'government-powers-zoning', 'contracts', 'environmental-issues', 'legal-descriptions', 'new-construction'],
  'Senior Development Manager': ['new-construction', 'financing', 'government-powers-zoning', 'contracts', 'environmental-issues', 'deal-analysis', 'negotiation'],
  'Director of Development': ['new-construction', 'financing', 'government-powers-zoning', 'contracts', 'environmental-issues', 'deal-analysis', 'investment-metrics'],
  'Land Development Manager': ['government-powers-zoning', 'legal-descriptions', 'environmental-issues', 'property-types', 'contracts', 'due-diligence'],
  'Construction Project Manager': ['new-construction', 'contracts', 'environmental-issues', 'inspections', 'due-diligence', 'common-hazards'],
  'Construction Superintendent': ['new-construction', 'inspections', 'inspections-deep-dive', 'common-hazards', 'environmental-issues'],
  'Construction Estimator': ['new-construction', 'real-estate-math', 'contracts', 'due-diligence', 'inspections'],
  'Site Development Manager': ['government-powers-zoning', 'legal-descriptions', 'environmental-issues', 'new-construction', 'contracts'],
  'Real Estate Development Coordinator': ['fundamentals', 'financing', 'government-powers-zoning', 'contracts', 'new-construction', 'deal-analysis'],
  'Entitlements Manager': ['government-powers-zoning', 'legal-descriptions', 'environmental-issues', 'pete-powers', 'contracts'],
  'Zoning & Land Use Analyst': ['government-powers-zoning', 'legal-descriptions', 'environmental-issues', 'property-types', 'pete-powers'],
  'Urban Planning Analyst': ['government-powers-zoning', 'legal-descriptions', 'environmental-issues', 'property-types'],
  'Real Estate Development Director': ['new-construction', 'financing', 'government-powers-zoning', 'contracts', 'deal-analysis', 'investment-metrics', 'syndications-explained'],
  // Marketing & Support
  'Real Estate Marketing Manager': ['marketing', 'technology-marketing', 'digital-marketing', 'market-knowledge'],
  'Digital Marketing Specialist (Real Estate)': ['digital-marketing', 'technology-marketing', 'marketing'],
  'Listing Coordinator': ['listing-agreements', 'listing-agreement-types', 'marketing', 'technology-marketing', 'contracts'],
  'Transaction Coordinator': ['contracts', 'closing', 'closing-costs', 'prorations-closing-math', 'property-disclosures'],
  'Real Estate Lead Generation Specialist': ['marketing', 'technology-marketing', 'digital-marketing', 'market-knowledge'],
  'Real Estate CRM Manager': ['technology-marketing', 'marketing', 'digital-marketing'],
  'Social Media Manager (Real Estate)': ['marketing', 'digital-marketing', 'technology-marketing'],
  'Real Estate Photographer': ['marketing', 'technology-marketing'],
  'Real Estate Videographer': ['marketing', 'technology-marketing'],
  'Drone Photographer (Real Estate)': ['marketing', 'technology-marketing'],
  'Listing Copywriter': ['marketing', 'listing-agreements', 'technology-marketing'],
  // Tech & PropTech
  'PropTech Product Manager': ['proptech-landscape', 'technology-marketing', 'market-mechanics', 'market-knowledge', 'investment-metrics'],
  'Real Estate Software Engineer': ['proptech-landscape', 'technology-marketing', 'fundamentals'],
  'Real Estate Data Scientist': ['proptech-landscape', 'investment-metrics', 'market-mechanics', 'mkt-indicators', 'core-metrics', 'deal-analysis'],
  'Real Estate Data Analyst': ['investment-metrics', 'market-mechanics', 'mkt-indicators', 'mkt-cycles', 'core-metrics'],
  'Real Estate AI Consultant': ['proptech-landscape', 'technology-marketing', 'investment-metrics', 'market-mechanics'],
  'Real Estate Platform Developer': ['proptech-landscape', 'technology-marketing', 'listing-agreements'],
  'MLS Systems Administrator': ['proptech-landscape', 'technology-marketing', 'listing-agreements', 'listing-agreement-types'],
};

const CAREER_SECTORS = [
  {
    id: 'legal-transaction',
    icon: '⚖️',
    title: 'Legal & Transaction',
    color: '#7c3aed',
    roles: [
      {
        title: 'Real Estate Attorney',
        salary: '$95,000 – $250,000+/yr',
        path: 'Law degree (JD) + pass the bar exam in your state. Specialize in real estate during law school via clinics or internships. Join a real estate law firm, title company, or in-house legal team at a developer or REIT.',
      },
      {
        title: 'Real Estate Associate Attorney',
        salary: '$80,000 – $160,000/yr',
        path: 'JD + bar passage. Apply to law firms with active real estate practices. Focus on contract review, title issues, and closing support. BigLaw offers high pay but boutique RE firms offer faster specialization.',
      },
      {
        title: 'Real Estate Paralegal',
        salary: '$45,000 – $80,000/yr',
        path: 'Paralegal certificate or associate/bachelor\'s degree + real estate coursework. Target real estate law firms, title companies, and in-house legal departments. Strong document management and contract review skills required.',
      },
      {
        title: 'Title Officer',
        salary: '$55,000 – $100,000/yr',
        path: 'Start as a title examiner or in a title company support role. Many states require a title insurance license. Build expertise in title searches, lien resolution, and underwriting title commitments.',
      },
      {
        title: 'Title Examiner',
        salary: '$45,000 – $75,000/yr',
        path: 'Entry-level role at a title company or law firm. Learn to search public records: deeds, mortgages, judgments, and tax liens. On-the-job training is common; a paralegal certificate or RE coursework accelerates hiring.',
      },
      {
        title: 'Escrow Officer',
        salary: '$50,000 – $90,000/yr',
        path: 'Escrow officer license required in most states. Start as an escrow assistant at a title or escrow company. Requires precise attention to detail, strong math skills, and knowledge of closing procedures and RESPA compliance.',
      },
      {
        title: 'Closing Coordinator',
        salary: '$45,000 – $75,000/yr',
        path: 'Entry-to-mid level role at a title company, brokerage, or lender. Coordinate all parties to a real estate transaction through closing. Strong communication and deadline management skills are essential.',
      },
      {
        title: 'Real Estate Transaction Coordinator',
        salary: '$42,000 – $72,000/yr',
        path: 'Often hired directly by busy real estate teams or brokerages. RE license helpful but not always required. Role focuses on managing contracts, deadlines, disclosures, and communication from contract to close.',
      },
      {
        title: 'Compliance Specialist (Real Estate)',
        salary: '$55,000 – $95,000/yr',
        path: 'Background in real estate operations, legal support, or financial services. Apply to brokerages, title companies, mortgage lenders, and property management firms. Knowledge of RESPA, Fair Housing, and state license law is key.',
      },
      {
        title: 'Real Estate Contract Administrator',
        salary: '$50,000 – $85,000/yr',
        path: 'Strong contract and document management background. Target large brokerages, developers, REITs, and property management companies. Experience with lease administration or commercial contract review is a major asset.',
      },
    ],
  },
  {
    id: 'investing-acquisitions',
    icon: '💰',
    title: 'Investing & Acquisitions',
    color: '#0369a1',
    roles: [
      {
        title: 'Real Estate Investment Analyst',
        salary: '$65,000 – $110,000/yr',
        path: 'Finance or real estate degree + strong Excel/modeling skills. Apply to REIT, private equity, or investment firm analyst programs. Build a sample underwriting portfolio before interviews.',
      },
      {
        title: 'Acquisitions Analyst',
        salary: '$70,000 – $125,000/yr',
        path: 'RE or finance degree + pro forma modeling fluency. Target boutique investment firms and developers. Prepare for a live deal case study in interviews — underwrite a property in 60–90 minutes.',
      },
      {
        title: 'Senior Acquisitions Manager',
        salary: '$120,000 – $200,000/yr',
        path: '5–8 years as analyst/associate with a track record of closed deals. Promoted internally or hired away by a competitor. Requires deep broker relationships and IC-level credibility.',
      },
      {
        title: 'Director of Acquisitions',
        salary: '$150,000 – $300,000+/yr',
        path: '10+ years of progressive acquisitions experience with $50M+ in closed volume. Leadership of analyst teams and investment committee presentation experience are expected.',
      },
      {
        title: 'Real Estate Investment Associate',
        salary: '$60,000 – $100,000/yr',
        path: 'RE, finance, or business degree. Entry-level role supporting senior deal teams. Apply directly to investment firms, family offices, and asset managers. Basic modeling skills required.',
      },
      {
        title: 'Multifamily Investment Analyst',
        salary: '$70,000 – $130,000/yr',
        path: 'Target apartment REITs, multifamily syndicators, and private equity firms focused on residential. Know rent rolls, T-12 analysis, and value-add modeling cold before you apply.',
      },
      {
        title: 'Commercial Investment Associate',
        salary: '$75,000 – $140,000/yr',
        path: 'Start in commercial brokerage or a CRE finance role to learn leases and tenant analysis. Target net-lease funds, office/industrial REITs, and commercial PE firms. CCIM candidacy is a strong differentiator.',
      },
      {
        title: 'Private Equity Real Estate Analyst',
        salary: '$85,000 – $150,000/yr + bonus',
        path: 'Highly competitive. Target top finance/RE programs and recruit during junior year. Summer internship at a PE fund is the primary pipeline. Advanced modeling, waterfall structuring, and IC memo writing are tested in interviews.',
      },
      {
        title: 'Real Estate Fund Analyst',
        salary: '$80,000 – $140,000/yr',
        path: 'Background in fund accounting, investment operations, or financial analysis. Apply to open-end and closed-end RE fund managers. CPA or CFA progression is common. Strong Excel and Argus skills required.',
      },
      {
        title: 'Asset Acquisition Specialist',
        salary: '$70,000 – $120,000/yr',
        path: 'RE license + 1–3 years of investment or brokerage experience. Target single-family investment firms, iBuyers, and regional operators. Deal volume and speed-to-close track record matters most.',
      },
      {
        title: 'Distressed Asset Analyst',
        salary: '$75,000 – $140,000/yr',
        path: 'Learn foreclosure law, REO disposition, and distressed valuation. Target special servicers, debt funds, and turnaround firms. Demand spikes in downturns — position yourself before the cycle turns.',
      },
      {
        title: 'Real Estate Portfolio Analyst',
        salary: '$70,000 – $130,000/yr',
        path: 'Asset management, accounting, or financial analysis background. Apply to REITs, institutional funds, and large operators. Argus and advanced Excel skills are required; experience with investor reporting is a plus.',
      },
      {
        title: 'Real Estate Syndication Manager',
        salary: '$80,000 – $200,000+/yr',
        path: 'Build a track record as an LP investor first. Close your first deal as a GP co-sponsor. Obtain securities counsel guidance on SEC compliance. Capital raising network is the #1 factor in early success.',
      },
      {
        title: 'Real Estate Capital Raising Associate',
        salary: '$70,000 – $150,000+/yr',
        path: 'Sales, wealth management, or investor relations background. Target RE syndicators, fund managers, and placement agents. Series 7 or 65 license helpful. Your personal investor network is your biggest asset.',
      },
      {
        title: 'Real Estate Investment Manager',
        salary: '$100,000 – $200,000+/yr',
        path: '5–7 years as analyst or associate with broad acquisitions and asset management experience. Promoted internally or hired to build out a new portfolio. Requires strong LP/GP relationship management skills.',
      },
    ],
  },
  {
    id: 'development-construction',
    icon: '🏗️',
    title: 'Development & Construction',
    color: '#d97706',
    roles: [
      {
        title: 'Real Estate Development Analyst',
        salary: '$65,000 – $105,000/yr',
        path: 'RE, urban planning, or finance degree + Excel/Argus modeling skills. Apply to developers, homebuilders, and mixed-use firms. Entitlement knowledge and pro forma experience are key differentiators.',
      },
      {
        title: 'Development Associate',
        salary: '$75,000 – $120,000/yr',
        path: '2–4 years as a development analyst or from a brokerage/architecture background. Supports entitlements, financing, and contractor coordination. Project management skills valued equally to financial skills.',
      },
      {
        title: 'Senior Development Manager',
        salary: '$110,000 – $180,000/yr',
        path: '6–10 years managing projects from land acquisition through certificate of occupancy. Must have successfully delivered at least 2–3 projects independently. Lender and general contractor relationships are essential.',
      },
      {
        title: 'Director of Development',
        salary: '$140,000 – $260,000/yr',
        path: '10+ years with a track record of delivering complex projects on time and budget. Leads a team of managers and analysts. Expected to drive pipeline, secure entitlements, and manage equity and debt relationships.',
      },
      {
        title: 'Land Development Manager',
        salary: '$80,000 – $140,000/yr',
        path: 'Civil engineering, planning, or RE background. Target homebuilders, land developers, and master-planned community developers. Entitlement, subdivision, and municipal permitting experience required.',
      },
      {
        title: 'Construction Project Manager',
        salary: '$85,000 – $150,000/yr',
        path: 'Construction management, engineering, or architecture degree. PMP or CCM certification is valued. Start as an assistant PM, work up through field experience. General contractor or owner\'s rep firms are the primary employers.',
      },
      {
        title: 'Construction Superintendent',
        salary: '$75,000 – $130,000/yr',
        path: 'Trade background (carpentry, electrical, plumbing) + field supervision experience. Work up from foreman to superintendent. OSHA 30 certification and subcontractor management skills are baseline requirements.',
      },
      {
        title: 'Construction Estimator',
        salary: '$65,000 – $115,000/yr',
        path: 'Construction management or engineering degree + quantity takeoff skills. Learn estimating software: Sage, ProEst, or Bluebeam. Entry via estimating assistant roles at GCs or specialty subcontractors.',
      },
      {
        title: 'Site Development Manager',
        salary: '$80,000 – $135,000/yr',
        path: 'Civil engineering or construction management background. Manages grading, utilities, and infrastructure on development sites. Work up through field engineering or land development coordinator roles.',
      },
      {
        title: 'Real Estate Development Coordinator',
        salary: '$50,000 – $80,000/yr',
        path: 'Entry-level development role. RE, planning, or project management background. Apply directly to developer firms. Supports senior managers across entitlement, financing, and construction phases.',
      },
      {
        title: 'Entitlements Manager',
        salary: '$85,000 – $145,000/yr',
        path: 'Urban planning, law, or public policy background. Experience with zoning, variances, and municipal approval processes. Build relationships with planning departments and land use attorneys.',
      },
      {
        title: 'Zoning & Land Use Analyst',
        salary: '$60,000 – $100,000/yr',
        path: 'Urban planning degree + GIS skills. Work at a planning consultancy, municipality, or developer. AICP certification is the standard professional credential in this field.',
      },
      {
        title: 'Urban Planning Analyst',
        salary: '$55,000 – $95,000/yr',
        path: 'Master\'s in urban planning (MUP/MCRP) preferred. Start at a city planning department or consulting firm. Gain exposure to land use policy, transportation, and mixed-use development to transition to private sector.',
      },
      {
        title: 'Real Estate Development Director',
        salary: '$150,000 – $280,000/yr',
        path: '12–15+ years delivering major mixed-use, commercial, or residential projects. C-suite adjacent role responsible for all development activity. Must bring capital relationships, entitlement expertise, and a proven delivery track record.',
      },
    ],
  },
  {
    id: 'property-management-operations',
    icon: '🏘️',
    title: 'Property Management & Operations',
    color: '#059669',
    roles: [
      {
        title: 'Property Manager',
        salary: '$45,000 – $80,000/yr',
        path: 'Real estate license required in most states. Start as a leasing agent or assistant PM. Apply to residential management companies, apartment operators, and REITs. CAM or CPM designation accelerates hiring.',
      },
      {
        title: 'Assistant Property Manager',
        salary: '$38,000 – $60,000/yr',
        path: 'Entry-level role. Strong admin and customer service background valued. Apply directly to property management companies. On-the-job training is common — focus on learning lease administration and resident relations.',
      },
      {
        title: 'Senior Property Manager',
        salary: '$65,000 – $100,000/yr',
        path: '4–6 years of PM experience managing 200+ units. Promoted internally or hired to oversee larger assets. CPM (Certified Property Manager) designation through IREM is the key credential at this level.',
      },
      {
        title: 'Regional Property Manager',
        salary: '$80,000 – $130,000/yr',
        path: '6–10 years with demonstrated results across multiple properties. Oversees a portfolio of sites and manages on-site PMs. ARM or CPM certification expected. Strong NOI performance track record is the primary hiring filter.',
      },
      {
        title: 'Portfolio Manager (Real Estate)',
        salary: '$90,000 – $155,000/yr',
        path: '7–12 years across PM and asset management. Balances operational performance with investor returns. Target institutional owners, REITs, and large private operators. Argus and financial reporting experience is a must.',
      },
      {
        title: 'Asset Manager (Real Estate)',
        salary: '$95,000 – $175,000/yr',
        path: 'Finance, RE, or MBA background with 5–8 years in PM or acquisitions. Manages property performance from the ownership side. Target REITs, private equity firms, and institutional funds. Strong modeling and lender communication skills required.',
      },
      {
        title: 'Leasing Manager',
        salary: '$50,000 – $90,000/yr',
        path: 'Start as a leasing consultant then build a track record of occupancy performance. RE license required in most states. Target apartment communities, commercial offices, and mixed-use operators.',
      },
      {
        title: 'Tenant Relations Manager',
        salary: '$50,000 – $85,000/yr',
        path: 'Customer service, hospitality, or property management background. Focus on retention, lease renewals, and resident satisfaction scores. Apply to large multifamily operators and commercial property managers.',
      },
      {
        title: 'Facilities Manager',
        salary: '$55,000 – $100,000/yr',
        path: 'Facilities management, engineering, or construction background. CFM (Certified Facility Manager) through IFMA is the leading credential. Target commercial property owners, corporate occupiers, and institutional operators.',
      },
      {
        title: 'Maintenance Supervisor',
        salary: '$45,000 – $75,000/yr',
        path: 'Trade certification (HVAC, electrical, plumbing) + supervisory experience. Work up from maintenance technician. CAMT certification through NAA is valuable for residential roles. Typically promoted from within.',
      },
      {
        title: 'Building Operations Manager',
        salary: '$60,000 – $105,000/yr',
        path: 'Facilities, engineering, or property management background. Manages daily building systems: HVAC, electrical, security, and vendor contracts. FMA or SMA designation through BOMI is the standard commercial credential.',
      },
      {
        title: 'HOA Community Manager',
        salary: '$45,000 – $80,000/yr',
        path: 'Community association management experience or HOA board background. CMCA and AMS designations through CAI are the industry standard credentials. Apply to community management companies or HOA self-managed communities.',
      },
      {
        title: 'Short-Term Rental Manager',
        salary: '$50,000 – $95,000/yr',
        path: 'Hospitality or property management background. Build a track record managing STR revenue and guest experience. Target co-hosting platforms, STR management companies, or launch independently after managing a few personal units.',
      },
      {
        title: 'Airbnb Property Manager',
        salary: '$45,000 – $85,000/yr',
        path: 'Start by co-hosting for local owners to build a track record. Learn dynamic pricing tools (PriceLabs, Wheelhouse) and channel management. Scale to a full co-hosting business or join an established STR management firm.',
      },
      {
        title: 'Vacation Rental Operations Manager',
        salary: '$55,000 – $100,000/yr',
        path: '3–5 years in STR or hospitality operations managing 20+ units. Target vacation rental companies, resort operators, and STR management firms. Systems-thinking and vendor management skills separate candidates at this level.',
      },
    ],
  },
  {
    id: 'inspection-field-services',
    icon: '🧰',
    title: 'Inspection & Field Services',
    color: '#b45309',
    roles: [
      {
        title: 'Home Inspector',
        salary: '$50,000 – $100,000/yr',
        path: 'Complete a state-approved home inspection course (60–120 hours). Pass the National Home Inspector Examination (NHIE). Join ASHI or InterNACHI for credibility. Start under an experienced inspector before going solo.',
      },
      {
        title: 'Commercial Property Inspector',
        salary: '$65,000 – $120,000/yr',
        path: '3–5 years as a home inspector or construction/engineering background. CCPIA membership and commercial inspection training through InterNACHI. Target commercial brokerages, property managers, and lenders as clients.',
      },
      {
        title: 'Property Appraisal Inspector',
        salary: '$45,000 – $75,000/yr',
        path: 'Entry-level role supporting licensed appraisers with property data collection. No license required to start. Work under a certified appraiser to log the hours needed for your own Trainee Appraiser credential through your state.',
      },
      {
        title: 'Land Surveyor',
        salary: '$55,000 – $100,000/yr',
        path: 'Surveying technology or civil engineering degree. Work as a survey technician first to log field hours. Pass the FSLE and LSLE exams to earn your Professional Land Surveyor (PLS) license. State licensure is required to sign and seal surveys.',
      },
      {
        title: 'Environmental Consultant',
        salary: '$60,000 – $115,000/yr',
        path: 'Environmental science, geology, or civil engineering degree. Entry via Phase I/II ESA consulting firms. CHMM or REP certification is valued. Target commercial real estate transaction due diligence as your primary market.',
      },
      {
        title: 'Insurance Claims Adjuster',
        salary: '$50,000 – $95,000/yr',
        path: 'State adjuster license required (exam + background check). Start as a staff adjuster at an insurance carrier or as a CAT adjuster for disaster response work. Xactimate software proficiency is a baseline requirement.',
      },
      {
        title: 'Property Risk Analyst',
        salary: '$60,000 – $110,000/yr',
        path: 'Risk management, finance, or real estate background. Apply to insurance carriers, lenders, or large property owners. ARM (Associate in Risk Management) designation through The Institutes is the standard credential. Strong data and modeling skills valued.',
      },
    ],
  },
  {
    id: 'specialized-sectors',
    icon: '🏨',
    title: 'Specialized Sectors',
    color: '#0891b2',
    roles: [
      {
        title: 'Hospitality Asset Manager (Hotels)',
        salary: '$90,000 – $170,000/yr',
        path: 'Hotel operations, finance, or real estate background. 5–8 years in hospitality management or hotel investment analysis. Target hotel REITs, private equity firms, and hotel ownership groups. CHBA or CHIA designation through AHLEI is a strong differentiator.',
      },
      {
        title: 'Industrial Property Manager',
        salary: '$65,000 – $115,000/yr',
        path: 'Commercial PM or logistics/operations background. Target industrial REITs, distribution center operators, and e-commerce landlords. Lease administration, CAM reconciliation, and tenant improvement project management are core skills to develop.',
      },
      {
        title: 'Retail Property Manager',
        salary: '$60,000 – $110,000/yr',
        path: 'Commercial PM experience with tenant mix and lease administration skills. Target shopping center operators, retail REITs, and mixed-use developers. ICSC (Innovating Commerce Serving Communities) membership and CSM designation are the industry standard credentials.',
      },
      {
        title: 'Healthcare Real Estate Analyst',
        salary: '$70,000 – $130,000/yr',
        path: 'RE or finance background with interest in healthcare. Target medical office REITs, health systems real estate departments, and healthcare-focused PE firms. Learn RIDEA structures, MOB leasing, and healthcare tenant credit analysis.',
      },
      {
        title: 'Student Housing Property Manager',
        salary: '$50,000 – $90,000/yr',
        path: 'Residential PM or university housing background. Apply to off-campus student housing operators and student housing REITs. High-turnover lease management and parent/guarantor communication are key competencies for this niche.',
      },
      {
        title: 'Senior Living Community Manager',
        salary: '$55,000 – $100,000/yr',
        path: 'Senior care, hospitality, or property management background. NHA (Nursing Home Administrator) license required for skilled nursing facilities. Target senior housing REITs, operators like Brookdale or Sunrise, and nonprofit CCRCs. CASP designation through PAHSA is valued.',
      },
      {
        title: 'Data Center Real Estate Manager',
        salary: '$85,000 – $155,000/yr',
        path: 'IT infrastructure, facilities, or commercial RE background. Understanding of critical power systems, cooling, and connectivity is essential. Target data center REITs (Equinix, Digital Realty), hyperscalers, and colocation operators. CDCP or CDCS certification through EPI is recognized.',
      },
      {
        title: 'Self-Storage Facility Manager',
        salary: '$40,000 – $75,000/yr',
        path: 'Retail or property management background. Start as a site manager at a major operator (Public Storage, Extra Space, CubeSmart). CSSM designation through SSA is the industry credential. Strong sales, collections, and local marketing skills are the core job requirements.',
      },
    ],
  },
  {
    id: 'education-training',
    icon: '🧠',
    title: 'Education & Training',
    color: '#7c3aed',
    roles: [
      {
        title: 'Real Estate Instructor',
        salary: '$45,000 – $85,000/yr',
        path: 'Active or retired RE license + strong classroom or online teaching experience. Apply to real estate schools, community colleges, and CE providers. Most states require an instructor license or approval separate from the sales/broker license.',
      },
      {
        title: 'Real Estate Licensing Instructor',
        salary: '$40,000 – $75,000/yr',
        path: 'Broker license required in most states. Apply to accredited pre-licensing schools. Many instructors start part-time while still active in production. State instructor approval application and a sample lesson demo are standard parts of the hiring process.',
      },
      {
        title: 'Real Estate Coach',
        salary: '$60,000 – $200,000+/yr',
        path: 'Build a track record as a high-producing agent or broker first. Coaching credentials through organizations like ICF or EREI add credibility. Most successful coaches start by coaching within their own brokerage, then build an independent client base or join a coaching company (Tom Ferry, Mike Ferry, Buffini).',
      },
      {
        title: 'Real Estate Investment Coach',
        salary: '$70,000 – $250,000+/yr',
        path: 'Personal investing track record with documented deals is non-negotiable. Target REI communities, investor meetups, and online platforms (BiggerPockets, YouTube). Build an audience first, then monetize through group coaching, masterminds, or 1-on-1 programs.',
      },
      {
        title: 'Real Estate Course Creator',
        salary: '$50,000 – $300,000+/yr',
        path: 'Deep expertise in a specific niche (wholesaling, flipping, multifamily, etc.) plus content creation skills. Publish on Udemy, Teachable, or your own platform. Build an email list and social following before launching paid courses — audience size is the primary revenue driver.',
      },
      {
        title: 'Real Estate Training Specialist',
        salary: '$55,000 – $95,000/yr',
        path: 'Training, instructional design, or real estate operations background. Apply to large brokerages, franchise training departments (Keller Williams, RE/MAX, Coldwell Banker), or real estate tech companies. ATD (Association for Talent Development) credentials strengthen applications for corporate training roles.',
      },
    ],
  },
  {
    id: 'sales-brokerage',
    icon: '🤝',
    title: 'Sales & Brokerage',
    color: '#7c3aed',
    roles: [
      {
        title: 'Real Estate Sales Agent',
        salary: '$40,000 – $120,000+/yr',
        path: 'Obtain your state real estate salesperson license (pre-licensing course + state exam). Join a brokerage as a new agent. Focus on sphere-of-influence prospecting and open houses to build your first client pipeline.',
      },
      {
        title: 'Residential Real Estate Agent',
        salary: '$45,000 – $130,000+/yr',
        path: 'State salesperson license required. Join a residential-focused brokerage or team. Build neighborhood expertise, master the MLS, and develop a consistent lead generation system across your first 12–18 months.',
      },
      {
        title: "Buyer's Agent",
        salary: '$40,000 – $110,000+/yr',
        path: 'State license + strong buyer consultation and negotiation skills. Many start on a team under a lead agent. Learn financing basics, inspection contingencies, and local inventory well enough to guide buyers from search to close.',
      },
      {
        title: 'Listing Agent',
        salary: '$50,000 – $200,000+/yr',
        path: 'Build a track record of closed buyer-side deals first. Develop a listing presentation, CMA methodology, and marketing system (photography, staging, digital ads). Referrals and past client reviews drive listing appointments.',
      },
      {
        title: 'Commercial Real Estate Broker',
        salary: '$80,000 – $300,000+/yr',
        path: 'State broker or salesperson license + deep knowledge of a commercial property type. Join a national firm (CBRE, JLL, Cushman) or a boutique shop. Prospect aggressively for 2–3 years before your commission pipeline stabilizes.',
      },
      {
        title: 'Industrial Leasing Broker',
        salary: '$90,000 – $250,000+/yr',
        path: 'Start in commercial brokerage and specialize in industrial properties. Learn logistics, distribution, and manufacturing tenant requirements. Build relationships with institutional landlords and 3PL operators in your target market.',
      },
      {
        title: 'Retail Leasing Broker',
        salary: '$70,000 – $220,000+/yr',
        path: 'Commercial license + retail tenant-mix knowledge. Represent landlords or tenants on shopping center, strip mall, and urban retail deals. Track foot traffic data, co-tenancy trends, and national retailer expansion plans.',
      },
      {
        title: 'Office Leasing Agent',
        salary: '$75,000 – $200,000+/yr',
        path: 'Commercial license + office market expertise. Represent landlords or tenants on office lease negotiations. Understand lease structures (gross, NNN, modified gross), TI allowances, and sublease market dynamics.',
      },
      {
        title: 'Investment Sales Associate',
        salary: '$60,000 – $150,000+/yr',
        path: 'Entry-level capital markets role at a commercial brokerage. Support senior brokers on investment property listings. Learn underwriting, marketing packages (OMs), and buyer qualification. Promote to full broker after 2–3 years.',
      },
      {
        title: 'Senior Investment Sales Broker',
        salary: '$150,000 – $500,000+/yr',
        path: '5–10 years closing investment property transactions with $50M+ in deal volume. Deep relationships with institutional and private capital buyers. Specialize in a property type (multifamily, net-lease, hospitality) to build deal flow.',
      },
      {
        title: 'Land Acquisition Agent',
        salary: '$60,000 – $180,000+/yr',
        path: 'RE license + knowledge of entitlements, zoning, and development feasibility. Work with homebuilders, developers, or land funds to source and contract developable sites. Off-market sourcing and municipality relationships are key.',
      },
      {
        title: 'Luxury Real Estate Advisor',
        salary: '$80,000 – $500,000+/yr',
        path: 'Build a strong sales track record in residential before transitioning up-market. Join a luxury brand (Sotheby\'s, Christie\'s, Compass Luxury). Develop an affluent network, concierge-level service skills, and a strong personal brand.',
      },
      {
        title: 'Relocation Consultant',
        salary: '$50,000 – $100,000/yr',
        path: 'RE license + corporate relocation or HR background. Partner with relocation management companies (Cartus, SIRVA) to assist transferees. Strong buyer counseling, neighborhood knowledge, and employer relationship skills required.',
      },
      {
        title: 'New Home Sales Consultant',
        salary: '$55,000 – $150,000+/yr',
        path: 'Hired directly by homebuilders (D.R. Horton, Pulte, Toll Brothers). RE license often required or preferred. Work on-site at a model home. Learn construction timelines, upgrade options, and builder contract nuances.',
      },
      {
        title: 'Leasing Consultant',
        salary: '$35,000 – $60,000/yr + commissions',
        path: 'Entry-level role at a residential property management company or apartment community. No license required in most states. Focus on showing units, processing applications, and lease execution. Natural pipeline into property management.',
      },
      {
        title: 'Apartment Leasing Specialist',
        salary: '$40,000 – $70,000/yr + commissions',
        path: 'Leasing or hospitality background. Work at a market-rate or luxury apartment community. Strong lead conversion, fair housing compliance, and resident retention skills are the core competencies evaluated in hiring.',
      },
      {
        title: 'Timeshare Sales Representative',
        salary: '$40,000 – $120,000+/yr',
        path: 'High-volume, script-driven sales role at a resort developer. No RE license typically required. Characterized by intense on-site presentation formats. Strong closers can earn well; turnover is high. Commission-heavy compensation structure.',
      },
      {
        title: 'Associate Broker',
        salary: '$60,000 – $180,000+/yr',
        path: 'Requires a broker license (2–4 years as a licensed agent + broker exam). Works under a managing broker or owns production independently. Provides mentorship to junior agents and takes on more complex transactions.',
      },
      {
        title: 'Managing Broker',
        salary: '$80,000 – $250,000+/yr',
        path: 'Broker license + leadership and compliance experience. Manages a team of agents, oversees transactions, and ensures state regulatory compliance. Typically hired by franchisees or independent brokerages with 10–50+ agent rosters.',
      },
      {
        title: 'Designated Managing Broker',
        salary: '$90,000 – $300,000+/yr',
        path: 'State-designated principal broker of record for a brokerage. Requires a full broker license and often additional state-specific DMB coursework. Responsible for all agent supervision, escrow handling, and regulatory filings.',
      },
    ],
  },
  {
    id: 'finance-analytics',
    icon: '📊',
    title: 'Finance & Analytics',
    color: '#0891b2',
    roles: [
      {
        title: 'Real Estate Financial Analyst',
        salary: '$65,000 – $110,000/yr',
        path: 'Finance, accounting, or RE degree + strong Excel and Argus skills. Apply to REITs, developers, and investment firms. Build sample pro formas and DCF models before interviews — technical modeling tests are standard in hiring.',
      },
      {
        title: 'Senior Real Estate Analyst',
        salary: '$95,000 – $160,000/yr',
        path: '4–6 years as a junior analyst with a track record of deal underwriting and investment committee presentations. Promoted internally or lateral-hired. Expected to own models independently and mentor junior team members.',
      },
      {
        title: 'Real Estate Asset Management Analyst',
        salary: '$70,000 – $125,000/yr',
        path: 'Finance or RE degree + understanding of leasing, property operations, and hold/sell analysis. Join a REIT, private equity fund, or large owner-operator. Argus and Yardi proficiency are frequently tested in interviews.',
      },
      {
        title: 'Real Estate Underwriter',
        salary: '$75,000 – $140,000/yr',
        path: 'Finance or accounting background + credit analysis skills. Work at a commercial bank, debt fund, or agency lender. Learn DSCR, LTV, debt yield, and rent roll analysis cold. CRE lending internships are the fastest entry path.',
      },
      {
        title: 'Mortgage Loan Officer',
        salary: '$60,000 – $200,000+/yr',
        path: 'Obtain your NMLS MLO license (20-hour pre-licensure course + national and state exams). Join a bank, credit union, or mortgage company. Referral relationships with real estate agents and financial planners drive loan volume.',
      },
      {
        title: 'Mortgage Loan Originator',
        salary: '$55,000 – $180,000+/yr',
        path: 'NMLS MLO license required. Work at a retail lender or mortgage banker. Master loan products (FHA, VA, conventional, jumbo) and the full origination-to-close process. Pipeline management and borrower communication are core skills.',
      },
      {
        title: 'Mortgage Broker',
        salary: '$70,000 – $250,000+/yr',
        path: 'NMLS license + broker company license in your state. Access to multiple wholesale lenders lets you shop rates for clients. Build a referral network with agents and CPAs. More complex compliance and disclosure requirements than banker roles.',
      },
      {
        title: 'Loan Processor',
        salary: '$45,000 – $75,000/yr',
        path: 'Entry-level mortgage operations role. No license required in most states. Join a bank, mortgage company, or broker shop. Learn file management, income/asset verification, and AUS (Fannie/Freddie automated underwriting) systems.',
      },
      {
        title: 'Real Estate Capital Markets Analyst',
        salary: '$80,000 – $150,000/yr + bonus',
        path: 'Finance degree + debt/equity structuring knowledge. Target investment banks, mortgage REITs, and commercial lenders. CMBS, CLO, and securitization knowledge is a strong differentiator. CFA candidacy is common in this track.',
      },
      {
        title: 'Real Estate Economist',
        salary: '$90,000 – $170,000/yr',
        path: 'Graduate degree in economics or real estate + econometric and data analysis skills (R, Python, or Stata). Work at a research firm, brokerage data team, or institutional investor. Published research and market forecasting experience matter.',
      },
      {
        title: 'Commercial Real Estate Appraiser',
        salary: '$65,000 – $150,000/yr',
        path: 'Complete the Appraisal Qualifications Board education requirements, accumulate 3,000+ hours of supervised experience, and pass the Certified General exam. MAI designation from the Appraisal Institute significantly expands commercial assignment opportunities.',
      },
      {
        title: 'Valuation Analyst',
        salary: '$60,000 – $110,000/yr',
        path: 'Finance or RE degree + valuation methodology knowledge (income, sales comparison, cost approaches). Join a valuation firm (CBRE Valuation, Cushman Valuation) or lender appraisal review team. Argus and CoStar proficiency are expected.',
      },
    ],
  },
  {
    id: 'marketing-support',
    icon: '📈',
    title: 'Marketing & Support',
    color: '#db2777',
    roles: [
      {
        title: 'Real Estate Marketing Manager',
        salary: '$60,000 – $110,000/yr',
        path: 'Marketing degree + 3–5 years of digital or brand marketing experience. Join a brokerage, developer, or property management firm. Build a portfolio showing campaign strategy, lead funnel design, and measurable ROI before applying.',
      },
      {
        title: 'Digital Marketing Specialist (Real Estate)',
        salary: '$50,000 – $85,000/yr',
        path: 'Marketing or communications background + hands-on skills in Google Ads, Meta Ads, SEO, and email marketing. Join a brokerage marketing team or RE tech company. Certifications (Google, HubSpot, Meta Blueprint) strengthen your application.',
      },
      {
        title: 'Listing Coordinator',
        salary: '$40,000 – $65,000/yr',
        path: 'Entry-level role supporting a listing agent or team. RE license not always required. Responsibilities include MLS entry, photography scheduling, sign installs, and open house prep. Strong organizational skills and attention to detail are essential.',
      },
      {
        title: 'Transaction Coordinator',
        salary: '$45,000 – $75,000/yr',
        path: 'Real estate operations or admin background. Work for a high-volume agent, team, or brokerage managing contract-to-close workflows. RE license helpful but not always required. Deadline management and knowledge of escrow, title, and inspection timelines are core.',
      },
      {
        title: 'Real Estate Lead Generation Specialist',
        salary: '$45,000 – $80,000/yr + bonuses',
        path: 'Sales or marketing background + experience with CRM tools, paid ads, and SEO. Work at a brokerage or RE tech company running inbound and outbound lead programs. Comfort with data and A/B testing separates top performers.',
      },
      {
        title: 'Real Estate CRM Manager',
        salary: '$55,000 – $90,000/yr',
        path: 'CRM administration experience (Salesforce, Follow Up Boss, kvCORE, LionDesk). Join a large brokerage or RE tech firm managing agent databases, drip campaigns, and pipeline reporting. Systems-thinking and SQL basics are valued skills.',
      },
      {
        title: 'Social Media Manager (Real Estate)',
        salary: '$45,000 – $80,000/yr',
        path: 'Content creation and social media strategy background. Build a portfolio of real estate-specific content (property reels, market updates, agent branding). Apply to brokerages, teams, or work freelance across multiple agent clients.',
      },
      {
        title: 'Real Estate Photographer',
        salary: '$40,000 – $90,000/yr',
        path: 'Photography skills + a portfolio of interior and exterior real estate shoots. Invest in a full-frame camera, wide-angle lens, and off-camera flash. Start by shooting for local agents at reduced rates to build your book of work fast.',
      },
      {
        title: 'Real Estate Videographer',
        salary: '$45,000 – $100,000/yr',
        path: 'Video production skills + experience editing property walkthrough and lifestyle content. Build a reel showing cinematic property tours. Offer package deals (photo + video) to agents to increase project value and booking frequency.',
      },
      {
        title: 'Drone Photographer (Real Estate)',
        salary: '$40,000 – $85,000/yr',
        path: 'FAA Part 107 Remote Pilot Certificate is required for commercial drone work. Invest in a quality drone (DJI Mavic 3 or equivalent). Market to listing agents, developers, and commercial brokerages needing aerial perspectives.',
      },
      {
        title: 'Listing Copywriter',
        salary: '$40,000 – $75,000/yr',
        path: 'Copywriting or journalism background + ability to write compelling property descriptions and marketing emails. Build a real estate-specific portfolio. Work freelance for multiple agents or join a brokerage marketing team full-time.',
      },
    ],
  },
  {
    id: 'tech-proptech',
    icon: '🌐',
    title: 'Tech & Modern (PropTech)',
    color: '#059669',
    roles: [
      {
        title: 'PropTech Product Manager',
        salary: '$110,000 – $190,000/yr',
        path: 'Product management experience + deep understanding of real estate workflows (transactions, listings, lending, or property management). Join a PropTech startup or an established platform (Zillow, CoStar, Opendoor). A track record shipping features with measurable adoption is your primary hiring signal.',
      },
      {
        title: 'Real Estate Software Engineer',
        salary: '$100,000 – $200,000+/yr',
        path: 'Software engineering degree or equivalent experience + proficiency in a modern stack (React, Node, Python, or similar). Target PropTech companies, MLS technology vendors, and RE SaaS platforms. Domain knowledge of real estate workflows accelerates your impact and interviews.',
      },
      {
        title: 'Real Estate Data Scientist',
        salary: '$110,000 – $180,000/yr',
        path: 'Graduate degree in data science, statistics, or CS + Python/R and ML modeling skills. Target AVM (automated valuation model) teams, institutional investors, and PropTech firms. A portfolio project — e.g., a home price prediction model on public data — is the strongest application differentiator.',
      },
      {
        title: 'Real Estate Data Analyst',
        salary: '$65,000 – $115,000/yr',
        path: 'Analytics background + SQL, Python or R, and data visualization skills (Tableau, Power BI). Join a brokerage research team, PropTech company, or institutional investor. Build a portfolio analyzing public real estate datasets (Zillow Research, FRED, CoStar) before applying.',
      },
      {
        title: 'Real Estate AI Consultant',
        salary: '$100,000 – $200,000+/yr',
        path: 'AI/ML engineering or product background + applied knowledge of LLMs, computer vision, or predictive modeling in a real estate context. Most roles are consulting or fractional — build a track record of deployed AI solutions for brokerages, lenders, or PropTech firms before going independent.',
      },
      {
        title: 'Real Estate Platform Developer',
        salary: '$95,000 – $175,000/yr',
        path: 'Full-stack engineering skills + experience building marketplace, listing, or transaction platforms. Familiarity with RETS/RESO data standards and MLS API integrations is a strong differentiator. Target MLS vendors, IDX platform companies, and RE SaaS startups.',
      },
      {
        title: 'MLS Systems Administrator',
        salary: '$55,000 – $95,000/yr',
        path: 'IT systems administration background + experience with MLS platforms (Flexmls, Matrix, Paragon, Stellar MLS). Apply directly to MLS organizations or associations. RESO certification and experience managing broker/agent data feeds is the core technical requirement.',
      },
    ],
  },
  {
    id: 'entrepreneur-owner',
    icon: '🚀',
    title: 'Entrepreneur / Owner',
    color: '#dc2626',
    roles: [
      {
        title: 'Real Estate Brokerage Owner',
        salary: '$80,000 – $500,000+/yr',
        path: 'Active broker license + 2–5 years of sales experience. Complete your state\'s broker education requirements and pass the broker exam. Build a team by recruiting agents, establish a commission split structure, and ensure E&O insurance and state compliance. Many owners start as a solo broker, then scale.',
      },
      {
        title: 'Real Estate Investment Firm Owner',
        salary: '$100,000 – $1,000,000+/yr',
        path: 'Deep investment experience across acquisitions, underwriting, and asset management. Start by closing deals with your own capital or as a GP in small syndications. Build a track record, then raise institutional or private equity capital. SEC compliance (Reg D or Reg A+) is required when taking on outside investors.',
      },
      {
        title: 'Property Management Company Owner',
        salary: '$70,000 – $400,000+/yr',
        path: 'Property management license (required in most states) + operations experience managing residential or commercial portfolios. Start by taking on a handful of units for local investors, build systems (maintenance, leasing, accounting), and scale through referrals and marketing. Software tools like AppFolio or Buildium are essential from day one.',
      },
      {
        title: 'Real Estate Syndication Firm Owner',
        salary: '$100,000 – $2,000,000+/yr',
        path: 'Proven track record of closing and operating investment deals as a GP. Understand SEC Regulation D offerings, PPM documents, and investor relations. Build a deal pipeline and investor network before launching your first syndication. Retain a securities attorney to structure compliant offerings.',
      },
      {
        title: 'Real Estate Portfolio Owner',
        salary: '$50,000 – $1,000,000+/yr (passive)',
        path: 'Systematically acquire cash-flowing assets using the BRRRR method, 1031 exchanges, or direct purchases. Focus on a specific niche (multifamily, short-term rental, commercial). Build a property management team or hire a PM company to run operations. Scale by recycling equity into larger deals.',
      },
      {
        title: 'Real Estate Developer (Founder)',
        salary: '$150,000 – $5,000,000+/yr (project-based)',
        path: 'Strong foundation in finance, construction, and entitlements. Start with small infill projects or ADU development to build a track record. Assemble a team (architect, GC, attorney, lender) and master the pro forma before scaling to larger ground-up projects. Access to equity capital and construction lending is the primary barrier to growth.',
      },
      {
        title: 'Real Estate Startup Founder',
        salary: 'Variable — equity upside + salary',
        path: 'Identify a pain point in the real estate transaction, management, or investment stack. Build an MVP, validate with early customers, and pursue seed funding from PropTech-focused VCs (MetaProp, Fifth Wall, Navitas Capital). Strong product, distribution, and domain expertise are the three things investors look for first.',
      },
    ],
  },
];

function ModuleTag({ moduleId, onNavigate }) {
  const mod = MODULE_MAP[moduleId];
  if (!mod) return null;
  return (
    <button
      className="cp-module-tag"
      style={{ background: mod.color + '15', color: mod.color, borderColor: mod.color + '40' }}
      onClick={() => onNavigate('module', { currentModule: moduleId })}
    >
      <span>{mod.icon}</span>
      <span>{mod.title}</span>
      <span className="cp-tag-arrow">→</span>
    </button>
  );
}

export default function CareerPath() {
  const { navigate } = useApp();
  const [selected, setSelected] = useState(null);
  const [expandedStep, setExpandedStep] = useState(null);
  const [selectedRole, setSelectedRole] = useState(null);

  if (selectedRole) {
    const { role, sector } = selectedRole;
    const modules = (ROLE_MODULES[role.title] || []).filter(id => MODULE_MAP[id]);
    return (
      <div className="cp-page">
        <div className="cp-path-header" style={{ borderColor: sector.color }}>
          <button className="btn btn-sm btn-outline" onClick={() => setSelectedRole(null)}>
            ← Career Directory
          </button>
          <div className="cp-ph-title">
            <span className="cp-ph-icon" style={{ background: sector.color }}>{sector.icon}</span>
            <div>
              <h1 style={{ color: sector.color }}>{role.title}</h1>
              <p>{sector.title}</p>
            </div>
          </div>
          <div className="cp-ph-stats">
            <div className="cp-ph-stat">
              <span className="cphs-label">Avg. Salary</span>
              <span className="cphs-value">{role.salary}</span>
            </div>
          </div>
        </div>

        <div className="cp-role-detail-section">
          <h3>How to Break In</h3>
          <p className="cp-role-detail-path">{role.path}</p>
        </div>

        {modules.length > 0 && (
          <div className="cp-all-modules">
            <h3>Your Specialized Training</h3>
            <p className="cp-am-sub">Complete these modules to build the exact skills this role requires.</p>
            <div className="cp-am-grid">
              {modules.map(mid => (
                <ModuleTag key={mid} moduleId={mid} onNavigate={navigate} />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (selected) {
    const career = CAREERS.find(c => c.id === selected);
    return (
      <div className="cp-page">
        <div className="cp-path-header" style={{ borderColor: career.color }}>
          <button className="btn btn-sm btn-outline" onClick={() => { setSelected(null); setExpandedStep(null); }}>
            ← All Careers
          </button>
          <div className="cp-ph-title">
            <span className="cp-ph-icon" style={{ background: career.color }}>{career.icon}</span>
            <div>
              <h1 style={{ color: career.color }}>{career.title}</h1>
              <p>{career.tagline}</p>
            </div>
          </div>
          <div className="cp-ph-stats">
            <div className="cp-ph-stat">
              <span className="cphs-label">Earning Potential</span>
              <span className="cphs-value">{career.salary}</span>
            </div>
            <div className="cp-ph-stat">
              <span className="cphs-label">Timeline</span>
              <span className="cphs-value">{career.timeline}</span>
            </div>
            <div className="cp-ph-stat">
              <span className="cphs-label">Demand</span>
              <span className="cphs-value" style={{ color: career.color }}>{career.demand}</span>
            </div>
          </div>
        </div>

        <div className="cp-steps-intro">
          <p>Follow these {career.steps.length} phases in order. Each phase links directly to the modules you need to study. Complete all modules in a phase before moving to the next.</p>
        </div>

        <div className="cp-steps">
          {career.steps.map((step, idx) => {
            const isOpen = expandedStep === idx;
            return (
              <div key={idx} className={`cp-step ${isOpen ? 'open' : ''}`} style={{ '--step-color': career.color }}>
                <div className="cp-step-header" onClick={() => setExpandedStep(isOpen ? null : idx)}>
                  <div className="cp-step-left">
                    <div className="cp-step-num" style={{ background: career.color }}>
                      {step.phase}
                    </div>
                    <div className="cp-step-info">
                      <h3>{step.title}</h3>
                      <span className="cp-step-duration">⏱ {step.duration}</span>
                    </div>
                  </div>
                  <div className="cp-step-right">
                    <span className="cp-step-mod-count">{step.modules.length} module{step.modules.length !== 1 ? 's' : ''}</span>
                    <span className="cp-step-chevron">{isOpen ? '▲' : '▼'}</span>
                  </div>
                </div>

                {isOpen && (
                  <div className="cp-step-body">
                    <p className="cp-step-desc">{step.description}</p>

                    <div className="cp-step-actions-list">
                      <div className="cp-sal-label">What you'll do:</div>
                      {step.actions.map((a, i) => (
                        <div key={i} className="cp-sal-item">
                          <span className="cp-sal-check">✓</span>
                          <span>{a}</span>
                        </div>
                      ))}
                    </div>

                    <div className="cp-step-modules">
                      <div className="cp-sm-label">Study these modules:</div>
                      <div className="cp-sm-grid">
                        {step.modules.map(mid => (
                          <ModuleTag key={mid} moduleId={mid} onNavigate={navigate} />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="cp-all-modules">
          <h3>All Modules for This Career Path</h3>
          <div className="cp-am-grid">
            {[...new Set(career.steps.flatMap(s => s.modules))].map(mid => (
              <ModuleTag key={mid} moduleId={mid} onNavigate={navigate} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cp-page">
      <div className="cp-landing-header">
        <h1>🎯 Career Paths</h1>
        <p>Choose what you want to become. Get an exact step-by-step roadmap with every module you need to study — in order.</p>
      </div>

      <div className="cp-careers-grid">
        {CAREERS.map(career => (
          <div
            key={career.id}
            className="cp-career-card"
            style={{ '--career-color': career.color }}
            onClick={() => setSelected(career.id)}
          >
            <div className="cp-cc-icon" style={{ background: career.color }}>{career.icon}</div>
            <h2 className="cp-cc-title" style={{ color: career.color }}>{career.title}</h2>
            <p className="cp-cc-tagline">{career.tagline}</p>
            <div className="cp-cc-stats">
              <div className="cp-cc-stat">
                <span className="cp-ccs-label">Income</span>
                <span className="cp-ccs-val">{career.salary}</span>
              </div>
              <div className="cp-cc-stat">
                <span className="cp-ccs-label">Timeline</span>
                <span className="cp-ccs-val">{career.timeline}</span>
              </div>
            </div>
            <div className="cp-cc-steps">
              {career.steps.length} phases · {[...new Set(career.steps.flatMap(s => s.modules))].length} modules
            </div>
            <div className="cp-cc-cta" style={{ background: career.color }}>View Roadmap →</div>
          </div>
        ))}
      </div>

      <div className="cp-directory">
        <div className="cp-directory-header">
          <h2>Career Directory</h2>
          <p>Explore roles across every corner of the real estate industry — with average pay and how to break in.</p>
        </div>
        <div className="cp-directory-grid">
          {CAREER_SECTORS.map(sector => (
            <div key={sector.id} className="cp-sector-card" style={{ '--sector-color': sector.color }}>
              <div className="cp-sector-heading">
                <span className="cp-sector-icon" style={{ background: sector.color }}>{sector.icon}</span>
                <h3 style={{ color: sector.color }}>{sector.title}</h3>
                <span className="cp-sector-count">{sector.roles.length} roles</span>
              </div>
              <div className="cp-sector-roles-list">
                {sector.roles.map((role, i) => (
                  <div key={i} className="cp-role-item cp-role-clickable" onClick={() => setSelectedRole({ role, sector })}>
                    <div className="cp-role-header">
                      <span className="cp-role-dot" style={{ background: sector.color }} />
                      <span className="cp-role-title">{role.title}</span>
                      <span className="cp-role-salary" style={{ color: sector.color }}>{role.salary}</span>
                      <span className="cp-role-cta" style={{ color: sector.color }}>View Training →</span>
                    </div>
                    <p className="cp-role-path">{role.path}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
