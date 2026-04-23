export const statesData = {
  IL: {
    id: 'IL',
    name: 'Illinois',
    capital: 'Springfield',
    nickname: 'The Prairie State',
    flag: '🏙️',
    licensing: {
      preEducationHours: 75,
      examParts: ['National Portion (100 questions)', 'Illinois State Portion (40 questions)'],
      passingScore: '75% on each section',
      applicationFee: '$125',
      examFee: '$46',
      licenseRenewal: 'Every 2 years (April 30)',
      continuingEducation: '12 hours (including 3 hours of Core-F)',
      brokerRequirements: {
        experienceRequired: '2 years active as a salesperson',
        additionalHours: '45 additional hours',
        note: 'Illinois uses "Broker" for what most states call "Salesperson" — the terminology is different'
      },
      managingBroker: {
        note: 'Illinois uses "Managing Broker" for the highest license tier',
        requirements: '2+ years as Broker, 45 additional hours, separate exam'
      }
    },
    taxes: {
      propertyTaxRate: '2.16% average (one of the highest in the nation)',
      transferTax: {
        state: '$0.50 per $500 of purchase price (0.10%)',
        county: 'Varies by county',
        chicago: 'Chicago levies an additional tax: $3.75 per $500 (buyer) + $1.50 per $500 (seller for properties > $500K)'
      },
      capitalGains: 'No separate Illinois capital gains tax — taxed as ordinary income at flat 4.95% state rate',
      exemptions: [
        'General Homestead Exemption: up to $10,000 reduction in assessed value ($6,000 in non-Cook counties)',
        'Senior Citizens Homestead Exemption: additional $8,000 reduction (age 65+)',
        'Senior Citizens Assessment Freeze: locks in assessed value for qualifying seniors',
        'Home Improvement Exemption: excludes new improvement value for 4 years',
        'Disabled Veterans Exemption: up to full exemption for 100% disabled vets'
      ],
      assessmentCycle: 'Cook County assesses every 3 years; other counties vary',
      note: 'Illinois property taxes are collected in arrears — you pay 2024 taxes in 2025'
    },
    laws: [
      {
        name: 'Real Estate License Act of 2000 (RELA)',
        description: 'Governs real estate licensing, practice standards, and broker/managing broker requirements in Illinois.'
      },
      {
        name: 'Illinois Residential Real Property Disclosure Act',
        description: 'Sellers of residential property (1-4 units) must complete a disclosure form covering known defects, conditions, and hazards.'
      },
      {
        name: 'Chicago Residential Landlord and Tenant Ordinance (RLTO)',
        description: 'Applies within Chicago city limits only. Covers tenant rights, security deposit requirements (interest must be paid), notice requirements, and habitability standards. More tenant-protective than state law.'
      },
      {
        name: 'Illinois Radon Awareness Act',
        description: 'Sellers must provide radon disclosure; buyers have 96-hour right to conduct radon testing.'
      },
      {
        name: 'Condo Property Act',
        description: 'Governs condominium associations, buyer rights to association documents, and resale certificate requirements.'
      }
    ],
    contracts: {
      standardForms: 'Illinois Association of REALTORS® (IAR) forms are standard',
      attorneyReview: '5 business days attorney review period is standard in Illinois transactions',
      escrowAgent: 'Typically a title company; attorneys common in Chicago transactions',
      closingPractice: 'Both in-person and remote closings available; attorney closings common in Chicago',
      dualAgency: 'Legal but must be disclosed and consented to in writing (Designated Agency is common alternative)'
    },
    marketStats: {
      medianHomePrice: '$287,000 (statewide); $340,000 (Chicago metro)',
      appreciation5yr: '~28% (2019–2024)',
      rentVacancyRate: '~5.8% statewide',
      topMarkets: ['Chicago', 'Naperville', 'Rockford', 'Aurora', 'Joliet'],
      insight: 'Chicago\'s market is bifurcated — strong demand in desirable neighborhoods, significant weakness in others. Suburban markets have outperformed Chicago proper post-2020.'
    },
    uniqueFacts: [
      'Illinois is one of few states requiring an attorney review period by custom (not law) in most transactions',
      'Cook County (Chicago) uses a complex triennial assessment system — your taxes can jump dramatically after reassessment',
      'Chicago has its own unique real estate transfer tax that is higher than state rates',
      'Lead paint disclosure is required statewide (and federally) for pre-1978 homes',
      'Illinois requires a radon disclosure; radon levels are moderate to high in many areas'
    ]
  },

  CA: {
    id: 'CA',
    name: 'California',
    capital: 'Sacramento',
    nickname: 'The Golden State',
    flag: '🌴',
    licensing: {
      preEducationHours: 135,
      examParts: ['Salesperson Exam (150 questions, 3.5 hours)', 'No national/state split — one combined exam'],
      passingScore: '70%',
      applicationFee: '$245 (exam) + $245 (license)',
      examFee: 'Included in application',
      licenseRenewal: 'Every 4 years',
      continuingEducation: '45 hours every 4 years (including mandatory topics)',
      brokerRequirements: {
        experienceRequired: '2 years full-time salesperson experience within last 5 years',
        additionalHours: '8 college-level courses in real estate topics',
        note: 'California broker license is among the most rigorous in the nation'
      }
    },
    taxes: {
      propertyTaxRate: '1.1% average effective rate (one of the lowest due to Prop 13)',
      transferTax: {
        state: 'None at state level',
        county: '$1.10 per $1,000 of value',
        city: 'Many cities add additional taxes; LA adds $4.50 per $1,000; some cities much higher'
      },
      capitalGains: 'Taxed as ordinary income at state level (max 13.3%) — California does NOT follow federal preferential rates',
      exemptions: [
        'Proposition 13: Assessed value frozen at purchase price + max 2% increase per year until sale',
        'Homestead Exemption: $300,000 (non-senior) or $600,000 (age 55+, disabled, military) protection from creditors',
        'Proposition 19 (2021): Seniors 55+ can transfer their Prop 13 tax basis to a new home statewide (up to 3 times)'
      ],
      propNote: 'Prop 13 is the defining feature of California property taxes — long-term owners pay far less than new buyers on similar properties'
    },
    laws: [
      {
        name: 'California Civil Code § 1102 — Transfer Disclosure Statement (TDS)',
        description: 'Sellers of 1-4 unit residential property must provide a detailed disclosure of property condition. Buyers have 3 days (in-person delivery) or 5 days (mail) to cancel after receiving TDS.'
      },
      {
        name: 'Natural Hazard Disclosure (NHD)',
        description: 'Sellers must disclose if property is in a Special Flood Hazard Area, Seismic Hazard Zone, State Fire Responsibility Area, High Fire Severity Zone, or other designated hazard zone.'
      },
      {
        name: 'California Association of REALTORS® (CAR) Forms',
        description: 'CAR forms are the industry standard; the Residential Purchase Agreement (RPA) is the primary contract form.'
      },
      {
        name: 'Tenant Protection Act of 2019 (AB 1482)',
        description: 'Statewide rent control limiting increases to 5% + CPI (max 10%/year) for most buildings 15+ years old; just cause eviction required.'
      },
      {
        name: 'Megan\'s Law Disclosure',
        description: 'Sellers must inform buyers about the state database of registered sex offenders.'
      }
    ],
    contracts: {
      standardForms: 'California Association of REALTORS® (CAR) forms; RPA is the standard purchase agreement',
      attorneyReview: 'Attorney review is NOT standard in California; transactions are agent-driven',
      escrowAgent: 'Independent escrow companies (not title companies) commonly handle California closings',
      closingPractice: 'Dry funding state — funds must clear before documents record (unlike wet funding states)',
      dualAgency: 'Legal with written consent; many large brokerages use Designated Agency to mitigate conflicts'
    },
    marketStats: {
      medianHomePrice: '$788,000 statewide; $1.2M+ in Bay Area; $800K+ in LA metro',
      appreciation5yr: '~35–55% in many markets (2019–2024)',
      rentVacancyRate: '~4.5% statewide',
      topMarkets: ['San Francisco Bay Area', 'Los Angeles', 'San Diego', 'Sacramento', 'Inland Empire'],
      insight: 'California has among the highest home prices nationally. Supply is severely constrained by geography, NIMBYism, and restrictive zoning. The tech industry drives Bay Area cycles significantly.'
    },
    uniqueFacts: [
      'Proposition 13 (1978) caps property tax increases at 2% per year — creates massive disparities between long-term owners and new buyers',
      'California has among the strongest tenant protection laws in the U.S.',
      'The state has a severe housing shortage — estimates of 1–3.5 million units short of demand',
      'Natural hazard disclosure is extensive — wildfires, earthquakes, floods, and landslides all require disclosure',
      'California charges its own capital gains at ordinary income rates — no favorable long-term rate at state level'
    ]
  },

  TX: {
    id: 'TX',
    name: 'Texas',
    capital: 'Austin',
    nickname: 'The Lone Star State',
    flag: '⭐',
    licensing: {
      preEducationHours: 180,
      examParts: ['National Portion (85 questions)', 'State Portion (40 questions)'],
      passingScore: '70% on each section',
      applicationFee: '$205',
      examFee: '$54',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '18 hours (including mandatory topics)',
      brokerRequirements: {
        experienceRequired: '4 years active as a salesperson in last 5 years',
        additionalHours: '270+ additional classroom hours',
        note: 'Texas requires by far the most pre-licensing education in the nation (180 hours for salesperson)'
      }
    },
    taxes: {
      propertyTaxRate: '1.6–2.5% effective rate (among the highest in the nation)',
      transferTax: {
        state: 'NONE — Texas has NO real estate transfer tax',
        note: 'This is a significant advantage for buyers and investors'
      },
      capitalGains: 'No Texas state income tax — capital gains are taxed only at federal level',
      exemptions: [
        'Homestead Exemption: $40,000 reduction in school district assessed value',
        'Age 65+ or Disabled: Additional $10,000 school district exemption + school tax ceiling (frozen)',
        'Disabled Veterans: Partial to full exemption based on disability rating (100% disabled = full exemption)',
        '20% Homestead Cap: Prevents assessed value from increasing more than 10% per year (recently changed)'
      ],
      note: 'No state income tax means Texas relies heavily on property taxes — rates are among the highest nationally'
    },
    laws: [
      {
        name: 'Texas Property Code § 5.008 — Seller\'s Disclosure Notice',
        description: 'Sellers of single-family residential property must provide a disclosure notice to buyers. Buyers have 7 days after receipt to cancel.'
      },
      {
        name: 'Texas Real Estate Commission (TREC) Promulgated Forms',
        description: 'TREC promulgates mandatory contract forms that all licensed agents MUST use. Agents cannot modify or substitute their own forms (unlike most states).'
      },
      {
        name: 'Texas Property Code — Landlord-Tenant Law',
        description: 'Texas is considered a relatively landlord-friendly state. No statewide rent control. Eviction process is called "forcible detainer" — can be completed in 3–4 weeks.'
      },
      {
        name: 'Homestead Protection',
        description: 'Texas Constitution provides strong homestead protections — creditors generally cannot force the sale of your primary residence.'
      },
      {
        name: 'Agricultural Exemption (Ag Exemption)',
        description: 'Land used for agricultural purposes is taxed at its agricultural value (much lower than market value) — a significant tax advantage for rural investors.'
      }
    ],
    contracts: {
      standardForms: 'TREC-promulgated forms are mandatory; agents have no discretion to use other forms',
      attorneyReview: 'Attorney review is not standard; title companies handle most transactions',
      escrowAgent: 'Title companies typically serve as escrow agents',
      closingPractice: 'Wet funding state (most) — funds available same day. Some use independent escrow.',
      dualAgency: 'Legal with written consent; called "Intermediary" in Texas'
    },
    marketStats: {
      medianHomePrice: '$330,000 statewide; $450K+ in Austin metro; $380K+ in DFW',
      appreciation5yr: '~45–65% in Austin and DFW (2019–2024); cooling 2023–2024',
      rentVacancyRate: '~6.2% statewide',
      topMarkets: ['Dallas-Fort Worth', 'Houston', 'Austin', 'San Antonio', 'Plano', 'Frisco'],
      insight: 'Texas was one of the hottest markets nationally 2020–2022. Austin experienced a significant correction 2023–2024 as tech sector cooled. DFW remains strong due to corporate relocations.'
    },
    uniqueFacts: [
      'No state income tax or real estate transfer tax — significant advantage for investors',
      'TREC-promulgated forms are MANDATORY — agents have no discretion to use other contracts',
      'Texas requires the most pre-licensing education in the U.S. — 180 hours',
      'The Texas Homestead is one of the most protected in the nation — very hard for creditors to force a sale',
      'Agricultural exemptions can massively reduce property taxes on rural land'
    ]
  },

  FL: {
    id: 'FL',
    name: 'Florida',
    capital: 'Tallahassee',
    nickname: 'The Sunshine State',
    flag: '🌞',
    licensing: {
      preEducationHours: 63,
      examParts: ['State Salesperson Exam (100 questions, 3.5 hours)', 'Must also pass end-of-course exam from pre-license provider'],
      passingScore: '75%',
      applicationFee: '$89 (application) + $36.75 (exam)',
      examFee: 'Included',
      licenseRenewal: 'Every 2 years (March 31 or September 30, depending on license date)',
      continuingEducation: '14 hours (including 3 hours Core Law, 3 hours Ethics)',
      brokerRequirements: {
        experienceRequired: '24 months as active sales associate',
        additionalHours: '72 hours broker pre-licensing course',
        note: 'Florida distinguishes between Sales Associate and Broker licenses'
      }
    },
    taxes: {
      propertyTaxRate: '0.80–1.10% average effective rate',
      transferTax: {
        state: 'Documentary Stamp Tax: $0.70 per $100 of purchase price ($0.60 in Miami-Dade)',
        mortgageStamp: 'Mortgage doc stamps: $0.35 per $100 of loan amount',
        intangibleTax: 'New mortgages: $0.002 per $1 of loan amount (one-time)'
      },
      capitalGains: 'No Florida state income tax — capital gains taxed only at federal level',
      exemptions: [
        'Homestead Exemption: $50,000 exemption on primary residence (first $25,000 applies to all taxes; second $25,000 applies to non-school taxes only)',
        'Save Our Homes Assessment Cap: Prevents assessed value from increasing more than 3% per year (or CPI, whichever is less) on homesteaded property',
        'Portability: Homeowners can transfer their SOH savings to a new Florida homestead',
        'Senior Exemption: Additional exemption for income-qualifying seniors age 65+',
        'Disabled Veterans: Full exemption for 100% disabled veterans'
      ]
    },
    laws: [
      {
        name: 'Florida Real Estate License Law (Chapter 475, F.S.)',
        description: 'Governs all aspects of real estate licensing and practice in Florida.'
      },
      {
        name: 'Florida Statute § 689.261 — Radon Disclosure',
        description: 'Sellers must provide radon disclosure; Florida has elevated radon levels in many areas.'
      },
      {
        name: 'Florida Landlord-Tenant Act (Chapter 83)',
        description: 'Governs residential landlord-tenant relationships. Florida is considered landlord-friendly. Eviction for non-payment requires 3-day notice; overall eviction can be completed in 3–4 weeks.'
      },
      {
        name: 'Flood Disclosure (HB 1049, 2024)',
        description: 'Sellers must disclose prior flood insurance claims, flooding history, and current flood zone designation.'
      },
      {
        name: 'HOA Disclosure Requirements',
        description: 'Buyers must be provided HOA documents and have 3 days to cancel after receipt.'
      }
    ],
    contracts: {
      standardForms: 'Florida Association of REALTORS® / Florida Bar AS IS contract and standard contract are the primary forms',
      attorneyReview: 'Not standard in Florida; title companies handle most transactions',
      escrowAgent: 'Title companies serve as escrow agents; both buyer and seller can choose their title company',
      closingPractice: 'Most closings handled by title companies; attorneys not required but sometimes used',
      dualAgency: 'Legal with written consent'
    },
    marketStats: {
      medianHomePrice: '$420,000 statewide; $500K+ in Miami/Fort Lauderdale; $420K+ in Tampa',
      appreciation5yr: '~60% in Tampa and Miami markets (2019–2024); cooling 2024',
      rentVacancyRate: '~7.2% statewide',
      topMarkets: ['Miami', 'Tampa', 'Orlando', 'Jacksonville', 'Fort Lauderdale', 'Naples'],
      insight: 'Florida saw extraordinary migration-driven demand 2020–2023. Insurance costs are soaring due to hurricane risk and carrier exits, significantly impacting affordability and investment math.'
    },
    uniqueFacts: [
      'No state income tax — a primary driver of the migration boom',
      'Insurance is a CRITICAL issue — many major carriers have left Florida; Citizens (state insurer) is last resort',
      'The AS IS contract is extremely common in Florida — buyers do inspections but seller has no obligation to repair',
      'Hurricane and flood risk must be carefully underwritten; some zip codes are nearly uninsurable privately',
      'Condo market has unique issues post-Surfside collapse (2021) — special assessments and reserve funding requirements now mandatory'
    ]
  },

  NY: {
    id: 'NY',
    name: 'New York',
    capital: 'Albany',
    nickname: 'The Empire State',
    flag: '🗽',
    licensing: {
      preEducationHours: 77,
      examParts: ['State Salesperson Exam (75 questions)'],
      passingScore: '70%',
      applicationFee: '$55 (application) + $15 (exam)',
      examFee: '$15',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '22.5 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '2 years as salesperson (3,500 points of experience)',
        additionalHours: '45 hours broker pre-licensing',
        note: 'New York uses a points system to validate experience'
      }
    },
    taxes: {
      propertyTaxRate: '1.40% average effective rate statewide; NYC has complex system',
      transferTax: {
        state: 'New York State Transfer Tax: 0.4% (0.4% of sale price); properties over $3M: additional 0.25%',
        nyc: 'NYC Real Property Transfer Tax: 1% (under $500K); 1.425% ($500K–$1M); 1.425–2.625% (over $1M)',
        mansion: 'NYS Mansion Tax: 1–3.9% on residential purchases $1M+ (buyer pays)',
        mortgage: 'Mortgage Recording Tax: 0.05% state + 0.25–0.5% city'
      },
      capitalGains: 'New York taxes capital gains as ordinary income; state rate up to 10.9%; NYC adds up to 3.876% more',
      exemptions: [
        'STAR (School Tax Relief): Basic $30,000 exemption (homeowners under 65); Enhanced STAR (age 65+): $70,700+',
        'Veterans Exemption: Partial exemption on assessed value for eligible veterans',
        'Senior Citizens Exemption: Up to 50% reduction for income-qualifying seniors',
        'Agricultural Assessment: Farmland assessed at agricultural value'
      ]
    },
    laws: [
      {
        name: 'New York Real Property Law',
        description: 'Comprehensive statute governing real estate transactions, landlord-tenant relationships, and property rights.'
      },
      {
        name: 'Property Condition Disclosure Act (PCDA)',
        description: 'Requires sellers to complete a disclosure statement OR pay the buyer a $500 credit at closing. Most NYC sellers opt to pay the credit.'
      },
      {
        name: 'Attorney Requirement',
        description: 'New York is an attorney state — real estate attorneys are required for both buyer and seller in most transactions. Attorneys draft contracts (unlike most states where agents use standard forms).'
      },
      {
        name: 'Rent Stabilization and Rent Control (NYC)',
        description: 'NYC has extensive rent regulation affecting approximately 1 million apartments. Rent increases are regulated; strong tenant protections apply.'
      },
      {
        name: 'Cooperative (Co-op) Board Approval',
        description: 'NYC has a unique co-op market (~75% of NYC apartments are co-ops). Buyers must be approved by the co-op board, which can reject buyers for almost any reason.'
      }
    ],
    contracts: {
      standardForms: 'Attorneys draft custom contracts; NYSBAR (NY State Bar) forms used as base; no standard "agent forms" like most states',
      attorneyReview: 'Attorney involvement is MANDATORY in New York — contracts are prepared by attorneys, not agents',
      escrowAgent: 'Seller\'s attorney typically holds contract deposit in escrow',
      closingPractice: 'In-person closings are standard and often complex; NYC closings can involve 8–10 parties',
      dualAgency: 'Legal with written consent; common in NYC where one agent often represents both sides'
    },
    marketStats: {
      medianHomePrice: '$350,000 statewide; $750K+ in NYC; $550K+ in Long Island; $250K in upstate markets',
      appreciation5yr: '~20–30% statewide; ~15–25% NYC (post-COVID recovery)',
      rentVacancyRate: '~2.4% in NYC (extremely tight); ~5.5% statewide',
      topMarkets: ['Manhattan', 'Brooklyn', 'Queens', 'Hamptons', 'Hudson Valley', 'Westchester'],
      insight: 'NYC is unlike any other U.S. market — high proportion of co-ops, complex tax structure, attorney-driven transactions, and extreme price ranges. Upstate NY offers dramatically different market dynamics.'
    },
    uniqueFacts: [
      'New York is an attorney state — real estate attorneys are involved in virtually every transaction',
      'The co-op market in NYC is unique — board approval can be rejected for almost any reason',
      'NYC transfer taxes can add 3–4% to closing costs on higher-priced transactions',
      'Rent stabilization affects ~1M NYC apartments — a major factor in investment analysis',
      'The STAR exemption saves many homeowners thousands annually in school taxes'
    ]
  },

  GA: {
    id: 'GA',
    name: 'Georgia',
    capital: 'Atlanta',
    nickname: 'The Peach State',
    flag: '🍑',
    licensing: {
      preEducationHours: 75,
      examParts: ['National Portion (80 questions)', 'Georgia State Portion (52 questions)'],
      passingScore: '75% on each section',
      applicationFee: '$170',
      examFee: '$121',
      licenseRenewal: 'Every 4 years',
      continuingEducation: '36 hours every 4 years',
      brokerRequirements: {
        experienceRequired: '3 years as active salesperson',
        additionalHours: '60 hours broker pre-licensing course',
        note: 'Georgia requires a 36-hour post-license course within first year of licensure'
      }
    },
    taxes: {
      propertyTaxRate: '0.83–1.0% average effective rate',
      transferTax: {
        state: 'Real Estate Transfer Tax: $1.00 per $1,000 of value ($0.10 per $100)',
        note: 'Georgia has relatively low transfer taxes'
      },
      capitalGains: 'Georgia taxes capital gains as ordinary income; state rate 5.75% (flat)',
      exemptions: [
        'Homestead Exemption: Standard $2,000 state exemption; counties add significant local exemptions',
        'Senior Exemption: Age 62+ may qualify for substantial school tax exemptions in many counties',
        'Disabled Veterans: Full exemption for 100% disabled veterans',
        'Forest Land Protection Act: Conservation exemptions for qualifying forest land'
      ]
    },
    laws: [
      {
        name: 'Georgia License Law (O.C.G.A. § 43-40)',
        description: 'Comprehensive licensing and practice statute for Georgia real estate professionals.'
      },
      {
        name: 'Seller\'s Property Disclosure Statement',
        description: 'Georgia law requires disclosure of known material defects; Georgia Association of REALTORS® (GAR) forms include comprehensive disclosure statements.'
      },
      {
        name: 'GAR Contract Forms',
        description: 'Georgia Association of REALTORS® forms are the industry standard; the Purchase and Sale Agreement is the primary contract.'
      },
      {
        name: 'Georgia Landlord-Tenant Act',
        description: 'Georgia is a landlord-friendly state. Eviction (dispossessory) process is relatively fast — 30–60 days. No statewide rent control.'
      },
      {
        name: 'Due Diligence Period',
        description: 'GAR contracts include a "Due Diligence Period" during which the buyer can terminate for any reason and receive earnest money back. This is unique to Georgia\'s standard contract.'
      }
    ],
    contracts: {
      standardForms: 'Georgia Association of REALTORS® (GAR) forms are standard; unique features include the "Due Diligence" period',
      attorneyReview: 'Georgia is an attorney state for closings — a licensed Georgia attorney must conduct the closing and certify title',
      escrowAgent: 'Real estate closings must be handled by Georgia-licensed attorneys (closing attorney)',
      closingPractice: 'Attorney-conducted closings are required; buyer typically selects the closing attorney',
      dualAgency: 'Legal with written consent'
    },
    marketStats: {
      medianHomePrice: '$325,000 statewide; $400K+ in Atlanta metro',
      appreciation5yr: '~45% in Atlanta metro (2019–2024)',
      rentVacancyRate: '~6.8% statewide',
      topMarkets: ['Atlanta', 'Savannah', 'Augusta', 'Alpharetta', 'Marietta'],
      insight: 'Atlanta has been one of the Southeast\'s strongest markets, driven by corporate relocations, film industry growth, and strong in-migration. The suburbs have particularly outperformed post-2020.'
    },
    uniqueFacts: [
      'Georgia is an attorney closing state — attorneys must conduct real estate closings',
      'The GAR Due Diligence Period is unique — buyers can exit for ANY reason during this period',
      'Atlanta is a top-10 metro for corporate relocations, driving sustained housing demand',
      'Georgia has relatively low property taxes compared to national average',
      'Savannah and Georgia coastal markets are experiencing significant second-home and retirement demand'
    ]
  },

  AL: {
    id: 'AL',
    name: 'Alabama',
    capital: 'Montgomery',
    nickname: 'The Heart of Dixie',
    flag: '🌲',
    licensing: {
      preEducationHours: 60,
      examParts: ['National Portion (80 questions)', 'Alabama State Portion (40 questions)'],
      passingScore: '70% on each section',
      applicationFee: '$210',
      examFee: '$63',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '15 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '2 years active as salesperson',
        additionalHours: '60 hours broker course',
        note: 'Alabama Real Estate Commission (AREC) regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '0.40% average effective rate (one of the lowest in U.S.)',
      transferTax: { state: '$0.50 per $500 of value', note: 'Very low transfer taxes' },
      capitalGains: 'Taxed as ordinary income at Alabama\'s 5% top rate',
      exemptions: [
        'Homestead Exemption: $4,000 state + county exemptions',
        'Age 65+ or Disabled: Exempt from state property taxes on primary home',
        'Disabled Veterans: Partial to full exemption'
      ]
    },
    laws: [
      { name: 'Alabama License Law (§ 34-27)', description: 'Governs all real estate licensing in Alabama; AREC is the regulatory body.' },
      { name: 'Seller Disclosure', description: 'Alabama does NOT require a mandatory statewide disclosure form — caveat emptor (buyer beware) applies; professional inspection strongly advised.' },
      { name: 'Alabama Landlord-Tenant Law', description: 'Landlord-friendly state; eviction process typically 30–45 days.' },
      { name: 'Attorney Closing State', description: 'Alabama requires an attorney to conduct real estate closings.' }
    ],
    contracts: {
      standardForms: 'Alabama Association of REALTORS® forms; attorney-drafted contracts also common',
      attorneyReview: 'Alabama is an attorney closing state — attorneys required at closing',
      escrowAgent: 'Closing attorneys hold escrow',
      closingPractice: 'Attorney-conducted closings are required',
      dualAgency: 'Legal with written disclosure'
    },
    marketStats: {
      medianHomePrice: '$220,000 statewide; $280,000 in Birmingham metro',
      appreciation5yr: '~40% (2019–2024)',
      rentVacancyRate: '~8.2% statewide',
      topMarkets: ['Birmingham', 'Huntsville', 'Mobile', 'Montgomery', 'Auburn'],
      insight: 'Alabama offers some of the most affordable entry points in the Southeast. Huntsville is a tech/defense hub with strong job growth driving demand above state average.'
    },
    uniqueFacts: [
      'One of the lowest property tax rates in the nation — significant landlord advantage',
      'Caveat emptor (buyer beware) — no mandatory seller disclosure form',
      'Attorney closing state — attorneys must conduct closings',
      'Huntsville has emerged as a strong tech/aerospace market with NASA and DoD presence',
      'Alabama has no state transfer tax cap limiting investor costs'
    ]
  },

  AK: {
    id: 'AK',
    name: 'Alaska',
    capital: 'Juneau',
    nickname: 'The Last Frontier',
    flag: '🏔️',
    licensing: {
      preEducationHours: 40,
      examParts: ['National Portion (80 questions)', 'Alaska State Portion (30 questions)'],
      passingScore: '75%',
      applicationFee: '$200',
      examFee: '$100',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '20 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '2 years as active salesperson',
        additionalHours: '30 hours broker course',
        note: 'Alaska Real Estate Commission regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '1.04% average effective rate',
      transferTax: { state: 'NONE — No state transfer tax', note: 'Municipalities may charge recording fees' },
      capitalGains: 'No Alaska state income tax — capital gains taxed only at federal level',
      exemptions: [
        'Senior Citizen Exemption: First $150,000 of assessed value exempt for residents 65+',
        'Disabled Veterans: Partial exemptions available',
        'Military: Active duty exemptions in some municipalities'
      ]
    },
    laws: [
      { name: 'Alaska Real Estate License Act', description: 'Governs licensing; Alaska Real Estate Commission is the regulatory authority.' },
      { name: 'Seller Disclosure Statement', description: 'Sellers must provide a disclosure of known defects and conditions.' },
      { name: 'Alaska Landlord-Tenant Act (AS 34.03)', description: 'Governs residential rentals; balanced approach with notice requirements.' },
      { name: 'Permafrost Disclosure', description: 'Properties in permafrost zones require disclosure of permafrost presence and potential structural impacts.' }
    ],
    contracts: {
      standardForms: 'Alaska Association of REALTORS® forms are standard',
      attorneyReview: 'Not standard; title companies handle most transactions',
      escrowAgent: 'Title companies serve as escrow',
      closingPractice: 'Title company closings; remote closings common due to geography',
      dualAgency: 'Legal with written consent'
    },
    marketStats: {
      medianHomePrice: '$335,000 statewide; $400,000+ in Anchorage',
      appreciation5yr: '~18% (2019–2024)',
      rentVacancyRate: '~6.5% statewide',
      topMarkets: ['Anchorage', 'Fairbanks', 'Juneau', 'Wasilla', 'Palmer'],
      insight: 'Alaska\'s market is heavily influenced by oil prices and federal/military employment. Anchorage dominates the market; unique challenges include permafrost, remoteness, and extreme weather affecting property values.'
    },
    uniqueFacts: [
      'No state income or transfer tax — unique investor advantage',
      'Permafrost is a real due diligence issue — can cause structural damage',
      'Remote properties may be accessible only by plane or boat',
      'Oil dividend payments (Permanent Fund Dividend) support local economy',
      'Federal land ownership (~60% of Alaska) limits developable land significantly'
    ]
  },

  AR: {
    id: 'AR',
    name: 'Arkansas',
    capital: 'Little Rock',
    nickname: 'The Natural State',
    flag: '🌿',
    licensing: {
      preEducationHours: 60,
      examParts: ['National Portion (80 questions)', 'Arkansas State Portion (30 questions)'],
      passingScore: '70%',
      applicationFee: '$150',
      examFee: '$75',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '7 hours annually',
      brokerRequirements: {
        experienceRequired: '2 years as active salesperson',
        additionalHours: '30 hours broker course',
        note: 'Arkansas Real Estate Commission (AREC) regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '0.62% average effective rate',
      transferTax: { state: 'Real Property Transfer Tax: $3.30 per $1,000 of value', note: 'Moderate transfer taxes' },
      capitalGains: 'Taxed as ordinary income; Arkansas top rate 4.9%',
      exemptions: [
        'Homestead Tax Credit: $375 credit on primary residence',
        'Senior Freeze: Assessed value frozen for residents 65+ meeting income limits',
        'Disabled Veterans: Full exemption for 100% disabled veterans'
      ]
    },
    laws: [
      { name: 'Arkansas Real Estate License Law', description: 'Governs all licensing and practice; AREC is regulatory body.' },
      { name: 'Residential Property Disclosure Act', description: 'Sellers must disclose known material defects; buyer has right to inspect.' },
      { name: 'Arkansas Landlord-Tenant Law', description: 'Landlord-friendly; relatively fast eviction process.' },
      { name: 'Abstract of Title', description: 'Arkansas traditionally uses abstracts of title (not title insurance in all areas) — due diligence on title chain is critical.' }
    ],
    contracts: {
      standardForms: 'Arkansas REALTORS® Association forms',
      attorneyReview: 'Not always required but common; title attorneys handle abstract review',
      escrowAgent: 'Title companies and attorneys',
      closingPractice: 'Attorney involvement common for title review',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$185,000 statewide; $240,000 in Little Rock metro',
      appreciation5yr: '~42% (2019–2024)',
      rentVacancyRate: '~8.5% statewide',
      topMarkets: ['Little Rock', 'Fayetteville', 'Bentonville', 'Fort Smith', 'Jonesboro'],
      insight: 'Northwest Arkansas (Bentonville/Fayetteville) has transformed into a high-growth market due to Walmart HQ, Tyson Foods, and an expanding arts/tech scene. Affordability remains strong statewide.'
    },
    uniqueFacts: [
      'Bentonville/NW Arkansas is a surprising high-growth market anchored by Walmart HQ',
      'One of the most affordable housing markets in the nation',
      'Abstract of title (not just title insurance) is traditional in many areas',
      'No major coastal or earthquake risk — lower insurance costs',
      'Strong agricultural economy influences rural land values significantly'
    ]
  },

  CO: {
    id: 'CO',
    name: 'Colorado',
    capital: 'Denver',
    nickname: 'The Centennial State',
    flag: '🏔️',
    licensing: {
      preEducationHours: 168,
      examParts: ['National Portion (80 questions)', 'Colorado State Portion (74 questions)'],
      passingScore: '75%',
      applicationFee: '$200',
      examFee: '$44.95',
      licenseRenewal: 'Every 3 years',
      continuingEducation: '24 hours every 3 years (including 12 hours annual commission update)',
      brokerRequirements: {
        experienceRequired: '2 years active as broker (Colorado uses "broker" for all licensees)',
        additionalHours: 'No additional hours — Colorado has only one license level',
        note: 'Colorado uses only one license tier: Broker. All licensees are brokers (no salesperson tier).'
      }
    },
    taxes: {
      propertyTaxRate: '0.51% average effective rate (low, but Prop HH and recent changes)',
      transferTax: { state: 'None at state level', county: 'Some mountain counties charge real estate transfer taxes (e.g., Vail, Telluride)' },
      capitalGains: 'Taxed as ordinary income; Colorado flat rate 4.4%',
      exemptions: [
        'Senior/Veteran Exemption (Homestead): 50% of first $200,000 of actual value for seniors/disabled vets',
        'Gallagher Amendment (modified): Limits residential assessment rates',
        'Agricultural Land: Assessed at lower agricultural value'
      ]
    },
    laws: [
      { name: 'Colorado Real Estate Commission Rules', description: 'CREC regulates all licensees; Colorado uses contracts promulgated by CREC.' },
      { name: 'Colorado Contract to Buy and Sell Real Estate', description: 'CREC-promulgated standard form; includes inspection objection and resolution periods.' },
      { name: 'Megan\'s Law and CD Disclosures', description: 'Comprehensive seller disclosure obligations including sex offender registry notice.' },
      { name: 'Source of Water Disclosure', description: 'Sellers must disclose water source (well, municipal, cistern) and provide well permit information where applicable.' },
      { name: 'Mountain Resort Transfer Tax', description: 'Several ski resort communities (Vail, Telluride, Breckenridge) charge local real estate transfer taxes of 1–2%.' }
    ],
    contracts: {
      standardForms: 'CREC-promulgated forms are required; Colorado Contract to Buy and Sell is the standard',
      attorneyReview: 'Not required; title companies handle most transactions',
      escrowAgent: 'Title companies serve as escrow',
      closingPractice: 'Title company closings; dry funding common',
      dualAgency: 'Legal; Colorado calls it "Transaction-Brokerage" which is the default'
    },
    marketStats: {
      medianHomePrice: '$545,000 statewide; $600,000+ Denver metro; $1M+ mountain markets',
      appreciation5yr: '~35% Denver metro (2019–2024)',
      rentVacancyRate: '~5.5% statewide',
      topMarkets: ['Denver', 'Boulder', 'Colorado Springs', 'Fort Collins', 'Aurora'],
      insight: 'Denver has been one of the strongest U.S. markets over the past decade. Mountain resort markets (Vail, Aspen, Telluride) are among the most expensive in the nation. Remote work drove demand across the Front Range 2020–2022.'
    },
    uniqueFacts: [
      'Colorado uses only one broker license tier — all licensees are "Brokers"',
      'CREC-promulgated contracts must be used (similar to Texas)',
      'Mountain resort communities charge local transfer taxes up to 2%',
      'Water rights are a critical issue — Colorado doctrine of prior appropriation governs water',
      'Altitude and wildfire risk are real insurance and due diligence issues'
    ]
  },

  CT: {
    id: 'CT',
    name: 'Connecticut',
    capital: 'Hartford',
    nickname: 'The Constitution State',
    flag: '🏛️',
    licensing: {
      preEducationHours: 60,
      examParts: ['National Portion (80 questions)', 'Connecticut State Portion (30 questions)'],
      passingScore: '70%',
      applicationFee: '$285',
      examFee: '$75',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '12 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '2 years as active salesperson',
        additionalHours: '60 hours broker course',
        note: 'Connecticut Department of Consumer Protection regulates real estate'
      }
    },
    taxes: {
      propertyTaxRate: '1.79% average effective rate (one of the highest in U.S.)',
      transferTax: { state: '0.75% (first $800K); 1.25% (over $800K); 2.25% (over $2.5M)', note: 'Connecticut has high progressive transfer taxes' },
      capitalGains: 'Taxed as ordinary income; Connecticut rate 6.99%',
      exemptions: [
        'Homestead Exemption: None at state level; municipal exemptions vary',
        'Elderly/Disabled: Circuit breaker program limits property tax burden',
        'Veterans: $1,500 exemption; 100% disabled veterans more'
      ]
    },
    laws: [
      { name: 'Connecticut Real Estate License Law', description: 'Governs licensing and practice; DCP is the regulatory body.' },
      { name: 'Residential Property Condition Disclosure', description: 'Sellers must complete a disclosure form covering known defects.' },
      { name: 'Attorney Closing State', description: 'Connecticut is an attorney state — real estate attorneys are customarily involved and required for title certification.' },
      { name: 'Connecticut Landlord-Tenant Act', description: 'Strong tenant protections; just cause eviction protections in some municipalities.' }
    ],
    contracts: {
      standardForms: 'Connecticut Association of REALTORS® forms; attorney-drafted contracts also used',
      attorneyReview: 'Connecticut is an attorney state — attorneys required for closings',
      escrowAgent: 'Attorneys hold escrow',
      closingPractice: 'Attorney-conducted closings required',
      dualAgency: 'Legal with written consent'
    },
    marketStats: {
      medianHomePrice: '$370,000 statewide; $500,000+ in Fairfield County',
      appreciation5yr: '~38% (2019–2024)',
      rentVacancyRate: '~4.8% statewide',
      topMarkets: ['Greenwich', 'Stamford', 'Hartford', 'New Haven', 'Bridgeport'],
      insight: 'Connecticut saw a COVID-driven boom as NYC residents sought more space. Fairfield County (Greenwich, Stamford) benefits from NYC proximity. Affordability challenges and high taxes are ongoing issues.'
    },
    uniqueFacts: [
      'Attorney closing state — attorneys required for real estate closings',
      'Fairfield County is heavily influenced by NYC/Wall Street employment',
      'High property and transfer taxes are significant investment considerations',
      'Connecticut has one of the lowest state income thresholds for top rates',
      'Post-COVID remote work drove significant migration from NYC to CT suburbs'
    ]
  },

  DE: {
    id: 'DE',
    name: 'Delaware',
    capital: 'Dover',
    nickname: 'The First State',
    flag: '🦅',
    licensing: {
      preEducationHours: 99,
      examParts: ['National Portion (80 questions)', 'Delaware State Portion (30 questions)'],
      passingScore: '70%',
      applicationFee: '$175',
      examFee: '$63',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '21 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '3 years active as salesperson',
        additionalHours: '99 hours broker course',
        note: 'Delaware Real Estate Commission regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '0.57% average effective rate',
      transferTax: { state: '2.5% split between buyer and seller (1.25% each); county/municipality add up to 1.5% more', note: 'Total transfer taxes can reach 4% in some areas' },
      capitalGains: 'Taxed as ordinary income; Delaware rate up to 6.6%',
      exemptions: [
        'Senior Exemption: Seniors 65+ receive a school property tax credit',
        'Disabled Veterans: Full exemption on primary residence',
        'No personal property tax in Delaware'
      ]
    },
    laws: [
      { name: 'Delaware Real Estate License Act', description: 'Governs all licensing; Delaware Real Estate Commission is the regulatory body.' },
      { name: 'Seller Disclosure of Real Property Condition Act', description: 'Sellers must complete a disclosure form; buyer has 5-day right to rescind after receipt.' },
      { name: 'Attorney Closing State', description: 'Delaware is an attorney state — attorneys are required for real estate closings.' },
      { name: 'Landlord-Tenant Code', description: 'Delaware has relatively balanced landlord-tenant laws with specific notice requirements.' }
    ],
    contracts: {
      standardForms: 'Delaware Association of REALTORS® forms; attorneys also draft contracts',
      attorneyReview: 'Delaware is an attorney state — attorneys handle closings',
      escrowAgent: 'Attorneys and title companies',
      closingPractice: 'Attorney-conducted closings',
      dualAgency: 'Legal with written consent'
    },
    marketStats: {
      medianHomePrice: '$335,000 statewide; higher in Wilmington suburbs and beach areas',
      appreciation5yr: '~35% (2019–2024)',
      rentVacancyRate: '~5.5% statewide',
      topMarkets: ['Wilmington', 'Newark', 'Dover', 'Rehoboth Beach', 'Lewes'],
      insight: 'Delaware\'s beach communities (Rehoboth, Lewes) have seen explosive demand. Its proximity to Philadelphia and DC and tax-friendly corporate laws make it attractive.'
    },
    uniqueFacts: [
      'No sales tax in Delaware — saves on major purchases',
      'Most U.S. corporations are incorporated in Delaware for legal reasons',
      'Beach markets (Rehoboth, Lewes) are among the hottest in the Mid-Atlantic',
      'Attorney closing state — attorneys required',
      'Transfer taxes split 50/50 between buyer and seller by custom'
    ]
  },

  HI: {
    id: 'HI',
    name: 'Hawaii',
    capital: 'Honolulu',
    nickname: 'The Aloha State',
    flag: '🌺',
    licensing: {
      preEducationHours: 60,
      examParts: ['National Portion (80 questions)', 'Hawaii State Portion (25 questions)'],
      passingScore: '70%',
      applicationFee: '$245',
      examFee: '$65',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '20 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '3 years active as salesperson',
        additionalHours: '80 hours broker course',
        note: 'Hawaii Real Estate Commission regulates all licensees'
      }
    },
    taxes: {
      propertyTaxRate: '0.26% effective rate (lowest in the U.S.)',
      transferTax: { state: 'Conveyance Tax: $0.10 per $100 (under $600K); up to $1.25 per $100 (over $10M)', note: 'Non-resident/investor surcharges apply on higher-value transactions' },
      capitalGains: 'Hawaii capital gains: standard income tax (up to 11%) + 7.25% capital gains tax for assets held <2 years',
      exemptions: [
        'Home Exemption: $100,000 reduction in assessed value for owner-occupants',
        'Long-Term Rental Exemption: Discounted tax rate for owner-occupants who commit to long-term rentals',
        'Senior/Disabled: Enhanced exemptions for qualifying residents'
      ]
    },
    laws: [
      { name: 'Hawaii Real Estate License Law (HRS Chapter 467)', description: 'Governs all real estate licensing and practice.' },
      { name: 'Seller Disclosure Statement', description: 'Sellers must provide a disclosure of known conditions; buyer has 10 days to rescind after receipt.' },
      { name: 'Leasehold vs. Fee Simple', description: 'Hawaii has significant leasehold land — buyers must distinguish between fee simple ownership and leasehold, which has major financial implications.' },
      { name: 'Short-Term Rental Restrictions', description: 'Maui County and Honolulu have restricted short-term vacation rentals; Airbnb-type rentals are heavily regulated and require permits.' },
      { name: 'Foreign Investment Rules', description: 'FIRPTA applies to many Hawaii transactions due to high foreign ownership; 15% withholding required.' }
    ],
    contracts: {
      standardForms: 'Hawaii Association of REALTORS® forms are standard',
      attorneyReview: 'Not required but common due to complexity of leasehold transactions',
      escrowAgent: 'Title and escrow companies; attorneys sometimes used',
      closingPractice: 'Title company closings typical; leasehold transactions require additional due diligence',
      dualAgency: 'Legal with written consent'
    },
    marketStats: {
      medianHomePrice: '$800,000+ statewide; $1.1M+ on Oahu; $1.5M+ in resort areas',
      appreciation5yr: '~25% (2019–2024)',
      rentVacancyRate: '~3.5% statewide',
      topMarkets: ['Honolulu', 'Maui (Kihei/Wailea)', 'Kauai', 'Big Island (Kona)', 'North Shore Oahu'],
      insight: 'Hawaii has among the highest home prices nationally. Supply is severely constrained by geography and land use laws. STR restrictions have reshaped the investor market. Leasehold properties trade at significant discounts.'
    },
    uniqueFacts: [
      'Lowest property tax rate in the U.S. — 0.26% effective rate',
      'Leasehold vs fee simple distinction is critical — leasehold can be worth dramatically less',
      'Short-term vacation rental permits are scarce and valuable in Maui and Honolulu',
      'Foreign investment is common — FIRPTA withholding applies frequently',
      'Land is severely constrained — mountains, lava fields, and federal land limit developable supply'
    ]
  },

  ID: {
    id: 'ID',
    name: 'Idaho',
    capital: 'Boise',
    nickname: 'The Gem State',
    flag: '💎',
    licensing: {
      preEducationHours: 90,
      examParts: ['National Portion (80 questions)', 'Idaho State Portion (40 questions)'],
      passingScore: '75%',
      applicationFee: '$160',
      examFee: '$75',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '20 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '2 years active as salesperson',
        additionalHours: '90 hours broker course',
        note: 'Idaho Real Estate Commission (IREC) regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '0.69% average effective rate',
      transferTax: { state: 'NONE — Idaho has no real estate transfer tax', note: 'No transfer tax is a significant investor advantage' },
      capitalGains: 'Idaho taxes capital gains as ordinary income; top rate 5.8%',
      exemptions: [
        'Homeowner\'s Exemption: Exempts 50% of value (up to $125,000) of primary residence from property tax',
        'Circuit Breaker: Property tax relief for low-income seniors and disabled',
        'Agricultural Land: Lower assessment rate for qualifying farmland'
      ]
    },
    laws: [
      { name: 'Idaho Real Estate License Law', description: 'Governs all licensing; IREC is the regulatory body.' },
      { name: 'Seller Property Condition Disclosure', description: 'Sellers must disclose known defects and conditions.' },
      { name: 'Idaho Landlord-Tenant Law', description: 'Landlord-friendly state; expedited eviction process.' },
      { name: 'Water Rights', description: 'Idaho follows prior appropriation doctrine for water rights — critical for agricultural and rural properties.' }
    ],
    contracts: {
      standardForms: 'Idaho Association of REALTORS® forms are standard',
      attorneyReview: 'Not standard; title companies handle most transactions',
      escrowAgent: 'Title companies',
      closingPractice: 'Title company closings typical',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$430,000 statewide; $480,000+ in Boise metro',
      appreciation5yr: '~70% in Boise metro (2019–2024); significant correction 2023',
      rentVacancyRate: '~6.8% statewide',
      topMarkets: ['Boise', 'Nampa', 'Meridian', 'Coeur d\'Alene', 'Twin Falls'],
      insight: 'Boise was one of the top-appreciating markets in the U.S. 2020–2022, then saw a notable correction. Strong in-migration from CA, WA, OR continues. No transfer tax and strong job growth support long-term demand.'
    },
    uniqueFacts: [
      'No real estate transfer tax — investor-friendly',
      'Boise was among the fastest-appreciating U.S. markets 2020–2022',
      'Water rights are a critical due diligence item for agricultural/rural land',
      'California and Pacific Northwest migration has fundamentally changed Boise\'s market',
      'Coeur d\'Alene is a growing resort/retirement market in northern Idaho'
    ]
  },

  IN: {
    id: 'IN',
    name: 'Indiana',
    capital: 'Indianapolis',
    nickname: 'The Hoosier State',
    flag: '🌽',
    licensing: {
      preEducationHours: 90,
      examParts: ['National Portion (80 questions)', 'Indiana State Portion (40 questions)'],
      passingScore: '75%',
      applicationFee: '$60',
      examFee: '$53',
      licenseRenewal: 'Every 3 years',
      continuingEducation: '12 hours every 3 years',
      brokerRequirements: {
        experienceRequired: '2 years active as broker associate (Indiana uses Broker Associate / Managing Broker)',
        additionalHours: 'Separate managing broker course',
        note: 'Indiana Professional Licensing Agency (PLA) oversees real estate'
      }
    },
    taxes: {
      propertyTaxRate: '0.85% average effective rate',
      transferTax: { state: 'None', note: 'Indiana does not have a real estate transfer tax' },
      capitalGains: 'Taxed as ordinary income; Indiana flat rate 3.15%',
      exemptions: [
        'Homestead Deduction: $45,000 or 60% of assessed value (whichever is less)',
        'Supplemental Homestead Deduction: Additional percentage reduction',
        'Over 65 Deduction: Seniors may qualify for additional deductions',
        'Disabled Veterans: Full to partial exemptions'
      ]
    },
    laws: [
      { name: 'Indiana Real Estate License Law (IC 25-34.1)', description: 'Governs all real estate licensing in Indiana.' },
      { name: 'Disclosure of Sales Disclosure Form', description: 'Sellers must complete a Sales Disclosure Form for all residential sales; submitted to county assessor.' },
      { name: 'Indiana Landlord-Tenant Law', description: 'Landlord-friendly state; eviction process typically 30–45 days.' },
      { name: 'Circuit Breaker Tax Cap', description: 'Indiana\'s circuit breaker caps property taxes at 1% of assessed value for homesteads, 2% for residential, 3% for commercial.' }
    ],
    contracts: {
      standardForms: 'Indiana Association of REALTORS® forms',
      attorneyReview: 'Not required; title companies handle most transactions',
      escrowAgent: 'Title companies',
      closingPractice: 'Title company closings typical',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$240,000 statewide; $300,000+ in Indianapolis metro',
      appreciation5yr: '~45% (2019–2024)',
      rentVacancyRate: '~6.5% statewide',
      topMarkets: ['Indianapolis', 'Fort Wayne', 'Carmel', 'Fishers', 'South Bend'],
      insight: 'Indiana offers strong cash flow for rental investors due to low entry prices and moderate rents. Indianapolis has become a hotspot for institutional single-family investors. No transfer tax and low flat income tax rate aid returns.'
    },
    uniqueFacts: [
      'No real estate transfer tax — strong investor advantage',
      'Circuit breaker tax caps provide predictability for investors',
      'Indianapolis is a major institutional (SFR fund) investment market',
      'Low home prices + solid rents = strong cash flow for buy-and-hold investors',
      'Indiana\'s flat 3.15% income tax rate is very favorable'
    ]
  },

  IA: {
    id: 'IA',
    name: 'Iowa',
    capital: 'Des Moines',
    nickname: 'The Hawkeye State',
    flag: '🌾',
    licensing: {
      preEducationHours: 60,
      examParts: ['National Portion (80 questions)', 'Iowa State Portion (40 questions)'],
      passingScore: '70%',
      applicationFee: '$125',
      examFee: '$95',
      licenseRenewal: 'Every 3 years',
      continuingEducation: '36 hours every 3 years',
      brokerRequirements: {
        experienceRequired: '2 years active as salesperson',
        additionalHours: 'None required beyond experience',
        note: 'Iowa Real Estate Commission (IREC) regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '1.57% average effective rate',
      transferTax: { state: 'None — Iowa eliminated its transfer tax in 2023', note: 'Recent change benefiting buyers and investors' },
      capitalGains: 'Iowa taxes capital gains; top rate 6% (being phased down)',
      exemptions: [
        'Homestead Credit: $4,850 credit on assessed value',
        'Elderly/Disabled Tax Credit: Circuit breaker for low-income seniors',
        'Military Exemption: $4,850 assessed value reduction for veterans',
        'Agricultural Land: Assessed at productivity value (not market value)'
      ]
    },
    laws: [
      { name: 'Iowa Real Estate License Law', description: 'Governs all licensing; IREC is the regulatory body.' },
      { name: 'Seller Disclosure', description: 'Iowa requires a disclosure statement for residential property sales.' },
      { name: 'Iowa Landlord-Tenant Law', description: 'Balanced landlord-tenant law; written lease requirements and notice periods specified.' },
      { name: 'Agricultural Land', description: 'Iowa farmland is priced differently — productive capacity (corn suitability rating) drives value, not comparable sales alone.' }
    ],
    contracts: {
      standardForms: 'Iowa Association of REALTORS® forms',
      attorneyReview: 'Not required; title companies and abstracters handle transactions',
      escrowAgent: 'Title companies and abstract companies',
      closingPractice: 'Title company or abstract company closings',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$215,000 statewide; $270,000 in Des Moines metro',
      appreciation5yr: '~38% (2019–2024)',
      rentVacancyRate: '~6.2% statewide',
      topMarkets: ['Des Moines', 'Cedar Rapids', 'Iowa City', 'Davenport', 'Sioux City'],
      insight: 'Iowa offers exceptional affordability and solid cash flow for rental investors. Des Moines has emerged as a Midwest financial services hub. Farmland is a distinct asset class with its own valuation metrics.'
    },
    uniqueFacts: [
      'Iowa eliminated its real estate transfer tax in 2023',
      'Agricultural farmland is a major asset class with separate valuation approaches',
      'Des Moines is a growing insurance/financial services hub',
      'Corn Suitability Rating (CSR) is the primary farmland valuation metric',
      'Strong affordability — among the best price-to-income ratios in the nation'
    ]
  },

  AZ: {
    id: 'AZ',
    name: 'Arizona',
    capital: 'Phoenix',
    nickname: 'The Grand Canyon State',
    flag: '🌵',
    licensing: {
      preEducationHours: 90,
      examParts: ['National Portion (80 questions)', 'Arizona State Portion (180 questions — one of the longest state exams)'],
      passingScore: '75%',
      applicationFee: '$200',
      examFee: '$75',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '24 hours every 2 years (including 3 hours Commissioner\'s Standards, 3 hours Agency Law)',
      brokerRequirements: {
        experienceRequired: '3 years active as salesperson',
        additionalHours: '90 additional hours',
        note: 'Arizona has one of the longest state exam portions in the U.S.'
      }
    },
    taxes: {
      propertyTaxRate: '0.62% average effective rate (one of the lowest in the U.S.)',
      transferTax: {
        state: 'NONE — Arizona has NO real estate transfer tax',
        county: 'Nominal recording/document fees only'
      },
      capitalGains: 'Arizona capital gains taxed as ordinary income; flat 2.5% rate (flat income tax as of 2023)',
      exemptions: [
        'Owner-Occupied Primary Residence: Assessed at 10% of market value (vs. 18% for non-primary)',
        'Senior Valuation Protection (Prop 104): Freezes assessed value for qualifying seniors',
        'Disabled Veterans: Full exemption for 100% disabled veterans'
      ]
    },
    laws: [
      {
        name: 'Arizona Real Estate License Law (A.R.S. Title 32, Chapter 20)',
        description: 'Comprehensive licensing statute; Arizona Department of Real Estate (ADRE) is the regulating body.'
      },
      {
        name: 'Buyer Advisory',
        description: 'Arizona REALTORS® Buyer Advisory is a comprehensive disclosure document about issues buyers should investigate — covering physical conditions, environmental hazards, neighborhood issues, and legal matters.'
      },
      {
        name: 'SPDS (Seller Property Disclosure Statement)',
        description: 'Standard form disclosing known conditions, repairs, and issues with the property.'
      },
      {
        name: 'AAR Residential Purchase Contract',
        description: 'Arizona Association of REALTORS® purchase contract is the standard; includes an Inspection Period (typically 10 days).'
      }
    ],
    contracts: {
      standardForms: 'Arizona Association of REALTORS® (AAR) forms; agents use these exclusively',
      attorneyReview: 'Not standard; title companies handle most Arizona transactions',
      escrowAgent: 'Independent escrow companies and title companies are both common in Arizona',
      closingPractice: 'Dry state for some transactions; escrow typically closes when all conditions are met and funds are verified',
      dualAgency: 'Legal with written consent'
    },
    marketStats: {
      medianHomePrice: '$430,000 in Phoenix metro; $350,000 statewide',
      appreciation5yr: '~55% in Phoenix metro (2019–2024); significant correction 2023',
      rentVacancyRate: '~7.5% in Phoenix metro (elevated after 2021 supply surge)',
      topMarkets: ['Phoenix', 'Scottsdale', 'Tucson', 'Gilbert', 'Chandler', 'Tempe'],
      insight: 'Phoenix experienced a dramatic boom 2020–2022, then a notable correction as affordability collapsed. Institutional investor activity was extremely high. Long-term fundamentals remain strong due to population growth and business relocation.'
    },
    uniqueFacts: [
      'No state transfer tax and very low property taxes make Arizona investment-friendly',
      'Phoenix had some of the most dramatic institutional (iBuyer, SFR fund) activity nationally',
      'Arizona\'s flat income tax rate of 2.5% (as of 2023) is very competitive',
      'Water rights and availability are critical issues in Arizona — due diligence should include water source verification',
      'HOAs are extremely common in Arizona developments — review CC&Rs carefully'
    ]
  },

  KS: {
    id: 'KS',
    name: 'Kansas',
    capital: 'Topeka',
    nickname: 'The Sunflower State',
    flag: '🌻',
    licensing: {
      preEducationHours: 60,
      examParts: ['National Portion (80 questions)', 'Kansas State Portion (30 questions)'],
      passingScore: '75%',
      applicationFee: '$125',
      examFee: '$83',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '12 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '2 years active as salesperson',
        additionalHours: 'No separate broker course required',
        note: 'Kansas Real Estate Commission (KREC) regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '1.41% average effective rate',
      transferTax: { state: 'None — Kansas has no real estate transfer tax', note: 'Investor-friendly' },
      capitalGains: 'Taxed as ordinary income; Kansas top rate 5.7%',
      exemptions: [
        'Homestead Refund: Refund program for low-income homeowners and seniors',
        'Veterans: Disabled veterans receive exemptions based on disability rating',
        'Agricultural Land: Valued at use value (income approach), not market value'
      ]
    },
    laws: [
      { name: 'Kansas Real Estate License Act (KRELA)', description: 'Governs all licensing and practice; KREC regulates.' },
      { name: 'Seller Disclosure', description: 'Kansas requires disclosure of known material defects on residential property.' },
      { name: 'Kansas Landlord-Tenant Act', description: 'Landlord-friendly; straightforward eviction process.' },
      { name: 'Mineral Rights', description: 'Kansas has significant oil and gas activity — mineral rights are often severed from surface rights and must be investigated separately.' }
    ],
    contracts: {
      standardForms: 'Kansas Association of REALTORS® forms',
      attorneyReview: 'Not required; title companies handle most transactions',
      escrowAgent: 'Title companies',
      closingPractice: 'Title company closings typical',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$210,000 statewide; $290,000 in Kansas City metro (KS side)',
      appreciation5yr: '~40% (2019–2024)',
      rentVacancyRate: '~6.8% statewide',
      topMarkets: ['Overland Park', 'Wichita', 'Kansas City (KS)', 'Olathe', 'Lawrence'],
      insight: 'Kansas City suburbs (Johnson County) are among the strongest markets — excellent schools and amenities at much lower prices than coastal markets. Wichita is an aerospace hub with stable employment.'
    },
    uniqueFacts: [
      'No real estate transfer tax — investor-friendly',
      'Mineral rights are often severed from surface rights — critical due diligence',
      'Johnson County is one of the highest-rated school district areas in the Midwest',
      'Wichita is the aerospace manufacturing capital of the world (Boeing, Spirit AeroSystems)',
      'Affordable price-to-rent ratios make Kansas strong for cash flow investors'
    ]
  },

  KY: {
    id: 'KY',
    name: 'Kentucky',
    capital: 'Frankfort',
    nickname: 'The Bluegrass State',
    flag: '🐎',
    licensing: {
      preEducationHours: 96,
      examParts: ['National Portion (80 questions)', 'Kentucky State Portion (40 questions)'],
      passingScore: '75%',
      applicationFee: '$130',
      examFee: '$100',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '6 hours annually',
      brokerRequirements: {
        experienceRequired: '2 years active as sales associate',
        additionalHours: '96 hours principal broker course',
        note: 'Kentucky Real Estate Commission (KREC) regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '0.86% average effective rate',
      transferTax: { state: '$0.50 per $500 of value', note: 'Low transfer taxes' },
      capitalGains: 'Taxed as ordinary income; Kentucky flat rate 4%',
      exemptions: [
        'Homestead Exemption: $46,350 exemption for owners 65+ or disabled',
        'Disabled Veterans: Full exemption for 100% disabled veterans',
        'Agricultural Land: Assessed at agricultural value'
      ]
    },
    laws: [
      { name: 'Kentucky Real Estate License Law', description: 'Governs licensing; KREC is the regulatory body.' },
      { name: 'Seller\'s Disclosure of Property Condition', description: 'Mandatory disclosure form for residential sales.' },
      { name: 'Kentucky Landlord-Tenant Act', description: 'Landlord-friendly state with straightforward eviction procedures.' },
      { name: 'Equine Disclosure', description: 'Properties with equine facilities require specific disclosures regarding horse operations.' }
    ],
    contracts: {
      standardForms: 'Kentucky Association of REALTORS® forms',
      attorneyReview: 'Not required; title companies handle most closings',
      escrowAgent: 'Title companies and attorneys',
      closingPractice: 'Title company closings typical; attorneys sometimes involved',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$210,000 statewide; $290,000 in Louisville metro',
      appreciation5yr: '~38% (2019–2024)',
      rentVacancyRate: '~7.5% statewide',
      topMarkets: ['Louisville', 'Lexington', 'Bowling Green', 'Covington', 'Owensboro'],
      insight: 'Kentucky offers strong affordability and solid cash flow potential. Louisville is a growing logistics/distribution hub (Amazon, UPS). Horse farm properties in Lexington\'s Bluegrass region are a unique asset class.'
    },
    uniqueFacts: [
      'Horse farm properties are a unique asset class in the Lexington Bluegrass region',
      'Louisville is a major logistics hub due to its central location and UPS/Amazon presence',
      'Very affordable housing relative to income — strong cash flow market',
      'Flat 4% income tax rate is one of the most competitive in the region',
      'Bourbon distillery real estate is an emerging specialized asset class'
    ]
  },

  LA: {
    id: 'LA',
    name: 'Louisiana',
    capital: 'Baton Rouge',
    nickname: 'The Pelican State',
    flag: '🐊',
    licensing: {
      preEducationHours: 90,
      examParts: ['National Portion (80 questions)', 'Louisiana State Portion (30 questions)'],
      passingScore: '75%',
      applicationFee: '$90',
      examFee: '$55',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '12 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '3 years active as salesperson',
        additionalHours: '150 hours broker courses',
        note: 'Louisiana Real Estate Commission (LREC) regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '0.55% average effective rate',
      transferTax: { state: 'None — Louisiana has no statewide transfer tax', note: 'Some parishes charge small fees' },
      capitalGains: 'Taxed as ordinary income; Louisiana top rate 4.25%',
      exemptions: [
        'Homestead Exemption: $75,000 reduction in assessed value on primary residence',
        'Special Assessment Level: Freezes assessment for seniors/disabled with income limits',
        'Veterans: Additional exemptions for qualifying veterans'
      ]
    },
    laws: [
      { name: 'Louisiana Real Estate License Law', description: 'Governs all licensing; LREC is the regulatory body.' },
      { name: 'Property Disclosure Law', description: 'Sellers must disclose known defects; Louisiana uses its own specific disclosure forms.' },
      { name: 'Louisiana Civil Law', description: 'Louisiana uses French/Spanish-derived Civil Law (not common law) — contracts have different terminology and structure unique to Louisiana.' },
      { name: 'Act of Sale', description: 'Louisiana\'s closing document is the "Act of Sale" — prepared by a notary public (not a title company).' },
      { name: 'Flood Zone Awareness', description: 'Louisiana has significant flood risk; NFIP coverage is often required and should be budgeted carefully.' }
    ],
    contracts: {
      standardForms: 'Louisiana Association of REALTORS® forms; Civil Law terminology differs from other states',
      attorneyReview: 'Louisiana uses notaries (who must be attorneys in Louisiana) for closings',
      escrowAgent: 'Notaries and title companies',
      closingPractice: 'Act of Sale prepared and executed by a Louisiana notary (attorney); unique process',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$210,000 statewide; $300,000+ in New Orleans metro',
      appreciation5yr: '~25% (2019–2024)',
      rentVacancyRate: '~8.5% statewide',
      topMarkets: ['New Orleans', 'Baton Rouge', 'Shreveport', 'Lafayette', 'Lake Charles'],
      insight: 'Louisiana has unique challenges: high flood insurance costs, hurricane risk, and Civil Law legal system. New Orleans offers strong short-term rental demand but complex regulations. Affordability remains a positive.'
    },
    uniqueFacts: [
      'Louisiana uses Civil Law (not Common Law) — contracts and closings work differently',
      'Closings use an "Act of Sale" executed by a notary (who must be an attorney in LA)',
      'Flood insurance is often required and can be very costly — significant investment factor',
      'New Orleans short-term rental market is tightly regulated but high-demand',
      'Largest homestead exemption in the nation at $75,000 reduction in assessed value'
    ]
  },

  ME: {
    id: 'ME',
    name: 'Maine',
    capital: 'Augusta',
    nickname: 'The Pine Tree State',
    flag: '🦞',
    licensing: {
      preEducationHours: 55,
      examParts: ['National Portion (80 questions)', 'Maine State Portion (30 questions)'],
      passingScore: '75%',
      applicationFee: '$100',
      examFee: '$121',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '21 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '2 years active as associate broker',
        additionalHours: '60 hours broker course',
        note: 'Maine Real Estate Commission regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '1.09% average effective rate',
      transferTax: { state: 'Real Estate Transfer Tax: $2.20 per $500 of value (split between buyer and seller)', note: 'Moderate transfer taxes' },
      capitalGains: 'Taxed as ordinary income; Maine top rate 7.15%',
      exemptions: [
        'Homestead Exemption: $25,000 assessed value reduction for permanent residents',
        'Veterans Exemption: $6,000 reduction for qualifying veterans',
        'Tree Growth: Reduced taxation for active forest land management'
      ]
    },
    laws: [
      { name: 'Maine Real Estate License Law', description: 'Governs all licensing; Maine Real Estate Commission is the regulatory body.' },
      { name: 'Seller Property Disclosure', description: 'Maine requires disclosure of known conditions on residential property.' },
      { name: 'Maine Landlord-Tenant Act', description: 'Balanced tenant/landlord protections; 30-day notice to cure for non-payment before eviction filing.' },
      { name: 'Shoreland Zoning', description: 'Maine has strict shoreland zoning within 250 feet of water bodies — development restrictions are significant.' }
    ],
    contracts: {
      standardForms: 'Maine Association of REALTORS® forms',
      attorneyReview: 'Attorneys commonly involved for review and closing',
      escrowAgent: 'Title companies and attorneys',
      closingPractice: 'Attorney involvement is common and recommended',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$360,000 statewide; $450,000+ in Portland metro; coastal much higher',
      appreciation5yr: '~55% (2019–2024)',
      rentVacancyRate: '~4.2% statewide (very tight)',
      topMarkets: ['Portland', 'Kennebunkport', 'Bar Harbor', 'Brunswick', 'Biddeford'],
      insight: 'Maine saw dramatic appreciation as remote workers and retirees fled urban centers for natural beauty and lower density. Coastal properties and Portland have been especially strong. Supply is very constrained.'
    },
    uniqueFacts: [
      'Shoreland zoning severely restricts waterfront development — due diligence is critical',
      'Remote work migration from Boston and NYC fundamentally changed Maine\'s market',
      'Bar Harbor and coastal Maine are major second-home/vacation markets',
      'Tree Growth program significantly reduces taxes on working forest land',
      'Portland, ME has become a foodie and arts destination driving urban market demand'
    ]
  },

  MD: {
    id: 'MD',
    name: 'Maryland',
    capital: 'Annapolis',
    nickname: 'The Old Line State',
    flag: '🦀',
    licensing: {
      preEducationHours: 60,
      examParts: ['National Portion (80 questions)', 'Maryland State Portion (30 questions)'],
      passingScore: '70%',
      applicationFee: '$90',
      examFee: '$44',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '15 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '3 years active as salesperson',
        additionalHours: '135 hours broker course',
        note: 'Maryland Real Estate Commission (MREC) regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '1.09% average effective rate',
      transferTax: { state: 'State Transfer Tax: 0.5% (first-time buyers may pay 0.25%)', county: 'County transfer taxes add 1–1.5% more; Prince George\'s and Montgomery can total 2%+' },
      capitalGains: 'Taxed as ordinary income; Maryland top rate 5.75% + local income tax',
      exemptions: [
        'Homestead Tax Credit: Limits annual increase in taxable assessment to 10% (or local cap) for homesteads',
        'Elderly/Disabled: Property tax credits for qualifying seniors and disabled persons',
        'Veterans: Partial to full exemptions for disabled veterans'
      ]
    },
    laws: [
      { name: 'Maryland Real Estate License Law', description: 'Governs all licensing; MREC is the regulatory body.' },
      { name: 'Residential Property Disclosure / Disclaimer', description: 'Sellers may provide disclosure OR disclaimer (waiving disclosure). Buyers have 5 days to rescind after receiving disclosure.' },
      { name: 'Ground Rent', description: 'Baltimore has a unique system of ground rents on older homes — buyers pay rent on the land, not mortgage. Must be researched carefully.' },
      { name: 'Maryland Landlord-Tenant Law', description: 'More tenant-protective than many states; Baltimore City has additional tenant protections.' },
      { name: 'Lead Paint Law', description: 'Maryland has strict lead paint requirements for pre-1978 rentals — registration, testing, and certification are required.' }
    ],
    contracts: {
      standardForms: 'Maryland Association of REALTORS® (MAR) forms; also Maryland/DC Regional forms',
      attorneyReview: 'Not required in most of Maryland; common in some jurisdictions',
      escrowAgent: 'Title companies serve as escrow',
      closingPractice: 'Title company closings; attorneys used for complex transactions',
      dualAgency: 'Legal with written consent'
    },
    marketStats: {
      medianHomePrice: '$385,000 statewide; $600,000+ in Montgomery/Howard counties',
      appreciation5yr: '~28% (2019–2024)',
      rentVacancyRate: '~5.2% statewide',
      topMarkets: ['Bethesda', 'Silver Spring', 'Annapolis', 'Columbia', 'Baltimore'],
      insight: 'Maryland is driven by federal government employment and proximity to DC. Montgomery and Howard counties are among the most educated and affluent in the nation. Baltimore has distinct micro-market dynamics.'
    },
    uniqueFacts: [
      'Ground rent in Baltimore is a unique legal structure — research before buying older Baltimore homes',
      'Strong government employment (federal agencies) provides stability to DC suburbs',
      'Lead paint laws for rentals are among the strictest in the nation',
      'Montgomery County has its own additional rent control provisions',
      'Proximity to DC means commuter demand drives prices in suburban MD'
    ]
  },

  MA: {
    id: 'MA',
    name: 'Massachusetts',
    capital: 'Boston',
    nickname: 'The Bay State',
    flag: '🦞',
    licensing: {
      preEducationHours: 40,
      examParts: ['National Portion (80 questions)', 'Massachusetts State Portion (40 questions)'],
      passingScore: '70%',
      applicationFee: '$150',
      examFee: '$54',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '12 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '3 years active as salesperson',
        additionalHours: 'Broker license exam',
        note: 'Massachusetts Board of Registration of Real Estate Brokers and Salespersons'
      }
    },
    taxes: {
      propertyTaxRate: '1.14% average effective rate',
      transferTax: { state: 'Deed Excise Tax: $4.56 per $1,000 of value', note: 'Massachusetts has moderate transfer taxes' },
      capitalGains: 'Short-term gains: 12%; Long-term gains: 5% at state level (unique structure)',
      exemptions: [
        'Residential Exemption: Significant reduction for owner-occupants in many cities (Boston: ~$3,700/year)',
        'Senior Circuit Breaker: Refundable tax credit for seniors meeting income/age requirements',
        'Clause 41C: Elderly exemption for qualifying homeowners'
      ]
    },
    laws: [
      { name: 'Massachusetts Real Estate License Law (Ch. 112)', description: 'Governs all licensing and real estate practice.' },
      { name: 'Mandatory Sellers Disclosure', description: 'No mandatory statewide disclosure form — Massachusetts is a modified caveat emptor state; P&S (Purchase & Sale Agreement) is key.' },
      { name: 'Attorney State', description: 'Massachusetts is an attorney state — attorneys prepare the P&S Agreement and conduct closings.' },
      { name: 'Chapter 40B (Affordable Housing)', description: 'Developers can override local zoning if town has less than 10% affordable housing — significant development driver.' },
      { name: 'Condo Conversion Law', description: 'Strict rules on converting rental units to condos — tenants have rights of first refusal and notice requirements.' }
    ],
    contracts: {
      standardForms: 'Offer to Purchase (OTP) followed by Purchase & Sale Agreement (P&S) — P&S drafted by attorneys',
      attorneyReview: 'Massachusetts is an attorney state — attorneys draft P&S and conduct closings',
      escrowAgent: 'Attorneys and title companies hold escrow',
      closingPractice: 'Attorney-conducted closings required; "dry" closings common where funds wire same day',
      dualAgency: 'Legal with written disclosure'
    },
    marketStats: {
      medianHomePrice: '$580,000 statewide; $800,000+ in Boston metro; $1M+ in Cambridge/Newton',
      appreciation5yr: '~32% (2019–2024)',
      rentVacancyRate: '~3.5% in Boston (extremely tight)',
      topMarkets: ['Boston', 'Cambridge', 'Brookline', 'Newton', 'Worcester', 'Providence RI border'],
      insight: 'Boston is a global hub for biotech, healthcare, and education. Extremely low vacancy rates make it one of the strongest landlord markets. High prices create barriers but also strong appreciation history.'
    },
    uniqueFacts: [
      'Attorney state — attorneys draft Purchase & Sale agreements and conduct closings',
      'Two-step offer process: Offer to Purchase (OTP) then Purchase & Sale Agreement (P&S)',
      'Massachusetts has a unique short-term capital gains rate of 12% vs 5% long-term',
      'Chapter 40B allows developers to bypass local zoning for affordable housing projects',
      'Boston has one of the lowest vacancy rates and strongest rental markets in the U.S.'
    ]
  },

  MI: {
    id: 'MI',
    name: 'Michigan',
    capital: 'Lansing',
    nickname: 'The Great Lakes State',
    flag: '🌊',
    licensing: {
      preEducationHours: 40,
      examParts: ['National Portion (80 questions)', 'Michigan State Portion (30 questions)'],
      passingScore: '70%',
      applicationFee: '$88',
      examFee: '$79',
      licenseRenewal: 'Every 3 years',
      continuingEducation: '18 hours every 3 years',
      brokerRequirements: {
        experienceRequired: '3 years active as salesperson',
        additionalHours: '90 hours broker course',
        note: 'Michigan Department of Licensing and Regulatory Affairs (LARA) oversees real estate'
      }
    },
    taxes: {
      propertyTaxRate: '1.54% average effective rate',
      transferTax: { state: 'State Transfer Tax: 0.75% of sale price', county: 'County Transfer Tax: 0.11%' },
      capitalGains: 'Taxed as ordinary income; Michigan flat rate 4.25%',
      exemptions: [
        'Principal Residence Exemption (PRE): Significantly reduces school operating taxes for owner-occupants',
        'Senior Citizens Exemption: Various local exemptions available',
        'Disabled Veterans: Full exemption for 100% disabled veterans',
        'Agricultural Land: Assessed at use value'
      ]
    },
    laws: [
      { name: 'Michigan Occupational Code (Real Estate)', description: 'Governs licensing and practice; LARA is the regulatory body.' },
      { name: 'Seller Disclosure Act (SDA)', description: 'Sellers of 4 or fewer residential units must complete a disclosure statement; buyers have 72 hours to rescind.' },
      { name: 'Michigan Landlord-Tenant Law', description: 'Relatively landlord-friendly; security deposits limited to 1.5 months rent.' },
      { name: 'Proposal A (1994)', description: 'Michigan\'s equivalent of Prop 13 — caps annual assessment increases at 5% or CPI (whichever is less); resets to market value on sale.' }
    ],
    contracts: {
      standardForms: 'Michigan Association of REALTORS® forms',
      attorneyReview: 'Not required; title companies handle most transactions',
      escrowAgent: 'Title companies',
      closingPractice: 'Title company closings typical',
      dualAgency: 'Legal with written consent'
    },
    marketStats: {
      medianHomePrice: '$240,000 statewide; $380,000+ in Grand Rapids metro; $350,000+ in Detroit suburbs',
      appreciation5yr: '~38% (2019–2024)',
      rentVacancyRate: '~7.2% statewide',
      topMarkets: ['Grand Rapids', 'Ann Arbor', 'Detroit suburbs (Novi, Troy)', 'Traverse City', 'Kalamazoo'],
      insight: 'Michigan\'s market varies dramatically. Detroit proper remains challenged but some neighborhoods are recovering. Grand Rapids and Ann Arbor are among the stronger Midwest markets. Waterfront properties on the Great Lakes command significant premiums.'
    },
    uniqueFacts: [
      'Principal Residence Exemption (PRE) significantly reduces property tax for owner-occupants',
      'Proposal A caps assessment increases — significant stability for long-term owners',
      'Detroit bankruptcy (2013) reshaped the market — cautious due diligence needed in Detroit proper',
      'Great Lakes waterfront properties are a premium asset class',
      'Michigan\'s auto industry drives employment in Detroit suburbs'
    ]
  },

  MN: {
    id: 'MN',
    name: 'Minnesota',
    capital: 'Saint Paul',
    nickname: 'The North Star State',
    flag: '⭐',
    licensing: {
      preEducationHours: 90,
      examParts: ['National Portion (80 questions)', 'Minnesota State Portion (40 questions)'],
      passingScore: '75%',
      applicationFee: '$100',
      examFee: '$63',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '30 hours every 2 years (including 15 hours in the first year)',
      brokerRequirements: {
        experienceRequired: '2 years active as salesperson',
        additionalHours: 'Broker licensing exam',
        note: 'Minnesota Commerce Department regulates real estate licensees'
      }
    },
    taxes: {
      propertyTaxRate: '1.12% average effective rate',
      transferTax: { state: 'Deed Tax: 0.33% of sale price', note: 'Mortgage registry tax of 0.115% also applies to new mortgages' },
      capitalGains: 'Taxed as ordinary income; Minnesota top rate 9.85% (one of highest in U.S.)',
      exemptions: [
        'Homestead Market Value Exclusion: Exclusion of a portion of homestead value from taxation',
        'Senior Property Tax Deferral: Program to defer taxes for qualifying seniors',
        'Veterans: Market value exclusion for qualifying veterans'
      ]
    },
    laws: [
      { name: 'Minnesota Real Estate License Law', description: 'Governs all licensing; Minnesota Commerce Department regulates.' },
      { name: 'Seller Disclosure', description: 'Sellers must complete a disclosure of material facts affecting the property.' },
      { name: 'Minnesota Landlord-Tenant Act', description: 'Tenant-protective; strict security deposit handling, habitability requirements.' },
      { name: 'Multiple Listing Service Agreement', description: 'Minnesota has specific dual-agency and buyer broker agreement requirements.' }
    ],
    contracts: {
      standardForms: 'Minnesota Association of REALTORS® forms; Purchase Agreement is the standard contract',
      attorneyReview: 'Not required; closings often handled by title companies or closing agents',
      escrowAgent: 'Title companies and closing agents',
      closingPractice: 'Title company/closing company closings typical',
      dualAgency: 'Legal with written consent; facilitation allowed'
    },
    marketStats: {
      medianHomePrice: '$330,000 statewide; $400,000+ in Minneapolis-Saint Paul metro',
      appreciation5yr: '~32% (2019–2024)',
      rentVacancyRate: '~4.8% in Twin Cities',
      topMarkets: ['Minneapolis', 'Saint Paul', 'Rochester', 'Edina', 'Bloomington'],
      insight: 'The Twin Cities metro is a strong, diverse economy with Fortune 500 headquarters (Target, Best Buy, UnitedHealth). Rochester is anchored by Mayo Clinic. Minnesota\'s high tax rates are a cost consideration for investors.'
    },
    uniqueFacts: [
      'Minnesota has one of the highest state income tax rates — affects investor returns',
      'Rochester is anchored by Mayo Clinic — creating stable, high-income demand',
      'Twin Cities has a diverse Fortune 500 concentration supporting strong employment',
      'Lake properties (cabin culture) are a significant secondary real estate market',
      'Minneapolis has implemented rent control in some areas — ongoing policy issue'
    ]
  },

  MS: {
    id: 'MS',
    name: 'Mississippi',
    capital: 'Jackson',
    nickname: 'The Magnolia State',
    flag: '🌸',
    licensing: {
      preEducationHours: 60,
      examParts: ['National Portion (80 questions)', 'Mississippi State Portion (40 questions)'],
      passingScore: '70%',
      applicationFee: '$150',
      examFee: '$75',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '16 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '2 years active as salesperson',
        additionalHours: '60 hours broker course',
        note: 'Mississippi Real Estate Commission (MREC) regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '0.80% average effective rate',
      transferTax: { state: 'None — Mississippi has no real estate transfer tax' },
      capitalGains: 'Taxed as ordinary income; Mississippi top rate 5% (being phased down)',
      exemptions: [
        'Homestead Exemption: $300 credit for owner-occupants; additional exemption on assessed value',
        'Senior/Disabled: Additional exemptions for qualifying residents',
        'Agricultural Land: Reduced assessment for farm and timber land'
      ]
    },
    laws: [
      { name: 'Mississippi Real Estate License Law', description: 'Governs all licensing; MREC is the regulatory body.' },
      { name: 'Seller Disclosure', description: 'Mississippi does not require mandatory seller disclosure; caveat emptor applies with some exceptions.' },
      { name: 'Mississippi Landlord-Tenant Act', description: 'Landlord-friendly; relatively fast eviction process.' },
      { name: 'Timber Rights', description: 'Mississippi has significant timber land — timber rights may be separated from real property rights.' }
    ],
    contracts: {
      standardForms: 'Mississippi Association of REALTORS® forms',
      attorneyReview: 'Not required but attorneys often involved in closings',
      escrowAgent: 'Title companies and attorneys',
      closingPractice: 'Attorney or title company closings',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$175,000 statewide; $220,000 in Jackson metro',
      appreciation5yr: '~35% (2019–2024)',
      rentVacancyRate: '~9.5% statewide',
      topMarkets: ['Ridgeland', 'Madison', 'Hattiesburg', 'Gulfport', 'Biloxi'],
      insight: 'Mississippi has the lowest median home prices in the nation — exceptional entry point for investors. Gulf Coast (Biloxi/Gulfport) offers gaming and tourism-driven rental demand. Overall market growth is modest but yields can be strong.'
    },
    uniqueFacts: [
      'Lowest median home prices in the nation — exceptional cash flow potential',
      'No real estate transfer tax — investor-friendly',
      'Gulf Coast gaming industry creates unique short-term and workforce rental demand',
      'Timber and agricultural land are significant investment categories',
      'No mandatory seller disclosure — buyers must conduct thorough due diligence'
    ]
  },

  MO: {
    id: 'MO',
    name: 'Missouri',
    capital: 'Jefferson City',
    nickname: 'The Show Me State',
    flag: '⚖️',
    licensing: {
      preEducationHours: 72,
      examParts: ['National Portion (80 questions)', 'Missouri State Portion (40 questions)'],
      passingScore: '70%',
      applicationFee: '$110',
      examFee: '$55',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '12 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '2 years active as salesperson',
        additionalHours: '24 hours broker course',
        note: 'Missouri Real Estate Commission (MREC) regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '1.00% average effective rate',
      transferTax: { state: 'None — Missouri has no real estate transfer tax', note: 'Investor-friendly' },
      capitalGains: 'Taxed as ordinary income; Missouri top rate 5.4% (being phased down)',
      exemptions: [
        'Homestead Preservation: Limits annual assessment increase to CPI for homesteads',
        'Senior Property Tax Credit: Circuit breaker credit for seniors and disabled',
        'Agricultural Land: Assessed at agricultural productivity value'
      ]
    },
    laws: [
      { name: 'Missouri Real Estate License Law', description: 'Governs all licensing; MREC is the regulatory body.' },
      { name: 'Seller Disclosure Law', description: 'Sellers of residential property must disclose known material defects.' },
      { name: 'Missouri Landlord-Tenant Law', description: 'Landlord-friendly state; expedited eviction process available for non-payment.' },
      { name: 'Buyer Agent Agreement', description: 'Missouri requires written buyer representation agreements before showing property.' }
    ],
    contracts: {
      standardForms: 'Missouri Association of REALTORS® forms',
      attorneyReview: 'Not required; title companies handle most transactions',
      escrowAgent: 'Title companies',
      closingPractice: 'Title company closings typical',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$235,000 statewide; $290,000+ in Kansas City metro; $250,000+ in St. Louis metro',
      appreciation5yr: '~38% (2019–2024)',
      rentVacancyRate: '~6.5% statewide',
      topMarkets: ['Kansas City', 'St. Louis', 'Springfield', 'Columbia', 'Overland Park (border)'],
      insight: 'Missouri offers strong affordability with two major metros (KC and St. Louis) providing diverse economic bases. No transfer tax and relatively low taxes make it attractive for investors. Kansas City has seen particularly strong growth.'
    },
    uniqueFacts: [
      'No real estate transfer tax — investor-friendly',
      'Kansas City straddles Kansas and Missouri — investors must understand both states\' laws',
      'Missouri requires written buyer representation agreements before showing homes',
      'St. Louis has unique neighborhood dynamics — research micro-markets carefully',
      'Strong affordability and cash flow potential for landlords'
    ]
  },

  MT: {
    id: 'MT',
    name: 'Montana',
    capital: 'Helena',
    nickname: 'Big Sky Country',
    flag: '🦌',
    licensing: {
      preEducationHours: 70,
      examParts: ['National Portion (80 questions)', 'Montana State Portion (40 questions)'],
      passingScore: '70%',
      applicationFee: '$200',
      examFee: '$106',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '12 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '2 years active as salesperson',
        additionalHours: '60 hours broker course',
        note: 'Montana Board of Realty Regulation oversees licensees'
      }
    },
    taxes: {
      propertyTaxRate: '0.84% average effective rate',
      transferTax: { state: 'NONE — Montana has no real estate transfer tax' },
      capitalGains: 'Montana taxes capital gains; top rate 6.75%',
      exemptions: [
        'Residential Exemption: 34% reduction in taxable value for owner-occupied homes',
        'Senior/Disabled: Additional reductions for qualifying residents',
        'Agricultural Land: Taxed at agricultural productivity value'
      ]
    },
    laws: [
      { name: 'Montana Real Estate License Act', description: 'Governs licensing; Montana Board of Realty Regulation oversees.' },
      { name: 'Seller Disclosure', description: 'Sellers must disclose known material defects on residential property.' },
      { name: 'Water Rights', description: 'Montana follows prior appropriation doctrine — water rights critical for agricultural and ranch properties.' },
      { name: 'Landlord-Tenant Act', description: 'Relatively balanced landlord-tenant law with specific notice requirements.' }
    ],
    contracts: {
      standardForms: 'Montana Association of REALTORS® forms',
      attorneyReview: 'Not required; title companies handle most transactions',
      escrowAgent: 'Title companies',
      closingPractice: 'Title company closings typical',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$440,000 statewide; $600,000+ in Bozeman; $500,000+ in Missoula',
      appreciation5yr: '~65% in Bozeman (2019–2024); significant correction 2023',
      rentVacancyRate: '~4.5% statewide',
      topMarkets: ['Bozeman', 'Missoula', 'Billings', 'Kalispell', 'Helena'],
      insight: 'Montana experienced explosive demand 2020–2022 as remote workers sought outdoor lifestyle. Bozeman saw some of the highest appreciation rates nationally. Correction occurred in 2023 as affordability broke down. Long-term supply constraints remain.'
    },
    uniqueFacts: [
      'Bozeman was among the highest-appreciating markets in the U.S. 2020–2022',
      'No real estate transfer tax — investor-friendly',
      'Water rights are critical for ranch and agricultural land — research carefully',
      'Remote work and outdoor recreation driving sustained migration',
      'Trophy ranch properties are a specialized high-value market'
    ]
  },

  NE: {
    id: 'NE',
    name: 'Nebraska',
    capital: 'Lincoln',
    nickname: 'The Cornhusker State',
    flag: '🌽',
    licensing: {
      preEducationHours: 60,
      examParts: ['National Portion (80 questions)', 'Nebraska State Portion (30 questions)'],
      passingScore: '75%',
      applicationFee: '$190',
      examFee: '$63',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '18 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '2 years active as salesperson',
        additionalHours: '20 hours broker course',
        note: 'Nebraska Real Estate Commission (NREC) regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '1.73% average effective rate (one of the highest in the nation)',
      transferTax: { state: 'Documentary Stamp Tax: $2.25 per $1,000 of value' },
      capitalGains: 'Taxed as ordinary income; Nebraska top rate 6.64% (being reduced)',
      exemptions: [
        'Homestead Exemption: Up to $40,000 reduction for seniors/disabled with income limits',
        'Agricultural Land: Valued at 75% of market value',
        'Veterans: Additional exemptions for qualifying veterans'
      ]
    },
    laws: [
      { name: 'Nebraska Real Estate License Act', description: 'Governs all licensing; NREC is the regulatory body.' },
      { name: 'Seller Disclosure', description: 'Nebraska requires disclosure of known defects on 5 or fewer residential units.' },
      { name: 'Nebraska Landlord-Tenant Act', description: 'Balanced landlord-tenant law; eviction process typically 30–60 days.' },
      { name: 'Agricultural Exemptions', description: 'Nebraska has various agricultural land preservation and assessment programs.' }
    ],
    contracts: {
      standardForms: 'Nebraska Association of REALTORS® forms',
      attorneyReview: 'Not required; title companies and abstracters handle transactions',
      escrowAgent: 'Title companies',
      closingPractice: 'Title company closings typical',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$265,000 statewide; $300,000+ in Omaha metro',
      appreciation5yr: '~35% (2019–2024)',
      rentVacancyRate: '~5.8% statewide',
      topMarkets: ['Omaha', 'Lincoln', 'Bellevue', 'Grand Island', 'Kearney'],
      insight: 'Nebraska offers strong fundamentals — Omaha (Berkshire Hathaway HQ, Union Pacific, First Data) has a diversified economy. High property taxes are offset by lower home prices. Strong agricultural land market separately.'
    },
    uniqueFacts: [
      'Omaha is headquarters to multiple Fortune 500 companies including Berkshire Hathaway',
      'Among the highest property tax rates in the nation — significant ongoing cost',
      'Agricultural land is a major investment category with distinct valuation',
      'Solid cash flow market despite high property taxes due to low purchase prices',
      'Nebraska is a non-judicial foreclosure state — lenders can foreclose relatively quickly'
    ]
  },

  NV: {
    id: 'NV',
    name: 'Nevada',
    capital: 'Carson City',
    nickname: 'The Silver State',
    flag: '🎲',
    licensing: {
      preEducationHours: 120,
      examParts: ['National Portion (80 questions)', 'Nevada State Portion (40 questions)'],
      passingScore: '75%',
      applicationFee: '$160',
      examFee: '$100',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '24 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '2 years active as salesperson',
        additionalHours: '64 hours broker course',
        note: 'Nevada Real Estate Division (NRED) regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '0.60% average effective rate',
      transferTax: { state: 'Transfer Tax: $2.55 per $500 of value in most counties; Clark County (Las Vegas) has additional fees' },
      capitalGains: 'No Nevada state income tax — capital gains taxed only at federal level',
      exemptions: [
        'Owner-Occupied Abatement: Caps annual property tax increase at 3% for primary residences (vs. 8% for investment)',
        'Senior Citizens Exemption: Qualifying seniors may receive tax assistance',
        'Veterans: $2,000 assessed value reduction for qualifying veterans'
      ]
    },
    laws: [
      { name: 'Nevada Real Estate License Law (NRS 645)', description: 'Governs all licensing; NRED is the regulatory body.' },
      { name: 'Seller Real Property Disclosure Form (SRPD)', description: 'Sellers must provide disclosure; buyers have 10 days to rescind after receipt.' },
      { name: 'Nevada Landlord-Tenant Law', description: 'Landlord-friendly; expedited eviction for non-payment (3-day notice).' },
      { name: 'HOA Law (NRS 116)', description: 'Nevada\'s HOA laws (NRS 116) are among the most comprehensive in the U.S.; HOAs have super-priority lien rights.' },
      { name: 'Non-Judicial Foreclosure', description: 'Nevada is a non-judicial foreclosure state; foreclosure can be completed relatively quickly.' }
    ],
    contracts: {
      standardForms: 'Nevada Association of REALTORS® forms',
      attorneyReview: 'Not required; title companies handle most transactions',
      escrowAgent: 'Title companies (Nevada is a title company state)',
      closingPractice: 'Title company closings typical; dry funding common',
      dualAgency: 'Legal with written consent'
    },
    marketStats: {
      medianHomePrice: '$440,000 in Las Vegas metro; $490,000 in Reno metro; ~$430,000 statewide',
      appreciation5yr: '~45% Las Vegas (2019–2024); significant correction 2023',
      rentVacancyRate: '~7.5% in Las Vegas (elevated)',
      topMarkets: ['Las Vegas', 'Henderson', 'North Las Vegas', 'Reno', 'Sparks'],
      insight: 'Las Vegas had a dramatic boom 2020–2022 driven by California migration and corporate relocations (then correction 2023). No state income tax drives continued in-migration. Gaming/hospitality economy creates cyclical employment risk for investors.'
    },
    uniqueFacts: [
      'No state income tax — major draw for California/high-tax state migrants',
      'Owner-occupied homes have a 3% annual tax cap vs. 8% for investment properties — significant differential',
      'HOA super-priority lien rights under NRS 116 — critical for investors in HOA communities',
      'Las Vegas market is cyclical — gaming/hospitality employment is volatile',
      'Reno is growing as a tech hub (Tesla, Google, Apple) diversifying from gaming'
    ]
  },

  NH: {
    id: 'NH',
    name: 'New Hampshire',
    capital: 'Concord',
    nickname: 'The Granite State',
    flag: '🏔️',
    licensing: {
      preEducationHours: 40,
      examParts: ['National Portion (80 questions)', 'New Hampshire State Portion (40 questions)'],
      passingScore: '70%',
      applicationFee: '$90',
      examFee: '$60',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '15 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '3 years active as salesperson',
        additionalHours: '40 hours broker course',
        note: 'New Hampshire Real Estate Commission regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '1.93% average effective rate (one of the highest in U.S.)',
      transferTax: { state: 'Real Estate Transfer Tax: $1.50 per $100 of value (split 50/50 buyer/seller)', note: 'NH relies heavily on property taxes due to no income or sales tax' },
      capitalGains: 'No New Hampshire income tax (only interest/dividends taxed, being phased out); federal capital gains apply',
      exemptions: [
        'Elderly Exemption: Reduces taxable value for qualifying seniors',
        'Veterans\' Tax Credit: $100–$750 credit on property tax bill',
        'Blind Exemption: Assessment reduction for visually impaired residents'
      ]
    },
    laws: [
      { name: 'New Hampshire Real Estate License Law', description: 'Governs licensing; NH Real Estate Commission regulates.' },
      { name: 'Seller Property Condition Disclosure', description: 'Sellers must complete a disclosure form for residential property.' },
      { name: 'Lead Paint Disclosure', description: 'Federal and state lead paint disclosure requirements apply.' },
      { name: 'NH Landlord-Tenant Law', description: 'Relatively balanced; eviction requires 30 days notice for non-payment.' }
    ],
    contracts: {
      standardForms: 'NH Association of REALTORS® forms',
      attorneyReview: 'Attorneys commonly used for title review and closings',
      escrowAgent: 'Title companies and attorneys',
      closingPractice: 'Attorney involvement common',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$450,000 statewide; $500,000+ in southern NH (Boston commuter towns)',
      appreciation5yr: '~45% (2019–2024)',
      rentVacancyRate: '~3.8% statewide (very tight)',
      topMarkets: ['Manchester', 'Nashua', 'Concord', 'Portsmouth', 'Derry'],
      insight: 'Southern NH functions as a Boston suburb — lower cost than MA with access to Boston employment. No income or sales tax drives migration from MA. Very tight supply. Lake Winnipesaukee area is a strong vacation/second-home market.'
    },
    uniqueFacts: [
      'No income tax and no sales tax — significant draw from Massachusetts',
      'High property taxes compensate for no income/sales tax revenue',
      'Southern NH is effectively a Boston suburb — Boston commuter demand drives prices',
      'Lake Winnipesaukee is a premier New England vacation home market',
      'Among the tightest housing markets in New England'
    ]
  },

  NJ: {
    id: 'NJ',
    name: 'New Jersey',
    capital: 'Trenton',
    nickname: 'The Garden State',
    flag: '🌿',
    licensing: {
      preEducationHours: 75,
      examParts: ['National Portion (80 questions)', 'New Jersey State Portion (30 questions)'],
      passingScore: '70%',
      applicationFee: '$160',
      examFee: '$50',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '12 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '3 years active as salesperson',
        additionalHours: '150 hours broker course',
        note: 'New Jersey Real Estate Commission (NJREC) regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '2.23% average effective rate (highest in the nation)',
      transferTax: { state: 'Realty Transfer Tax: Progressive rate 0.4%–1.21% based on price', additional: 'Mansion Tax: 1% additional on sales over $1M (buyer pays); non-resident withholding 2–8.97%' },
      capitalGains: 'Taxed as ordinary income; New Jersey rate up to 10.75% (one of highest in U.S.)',
      exemptions: [
        'Homestead Benefit Program: Rebate/credit for qualifying homeowners',
        'Senior Freeze (PTR): Freezes property taxes for income-qualifying seniors 65+',
        'Veterans Exemption: $250 annual credit for honorably discharged veterans',
        'Disabled Veterans: Full exemption for 100% disabled veterans'
      ]
    },
    laws: [
      { name: 'New Jersey Real Estate License Act (NJSA 45:15)', description: 'Governs all licensing and real estate practice.' },
      { name: 'Seller\'s Property Condition Disclosure', description: 'Sellers of 1-4 family residential must complete disclosure.' },
      { name: 'Attorney Review Period', description: 'New Jersey contracts have a mandatory 3-business-day attorney review period — either attorney can cancel for any reason during this period.' },
      { name: 'New Jersey Landlord-Tenant Law', description: 'Extremely tenant-protective; just cause eviction required for most leases; landlords cannot raise rent unreasonably in many jurisdictions.' },
      { name: 'Non-Resident Withholding', description: 'Non-resident sellers must withhold 2–8.97% of sale price for NJ income taxes.' }
    ],
    contracts: {
      standardForms: 'NJ Association of REALTORS® forms; attorney review is mandatory',
      attorneyReview: 'New Jersey has a mandatory 3-business-day attorney review period for all residential contracts',
      escrowAgent: 'Title companies; attorneys hold escrow during attorney review',
      closingPractice: 'Attorneys are typically involved; title company closings common',
      dualAgency: 'Legal with written consent'
    },
    marketStats: {
      medianHomePrice: '$490,000 statewide; $600,000+ in northern NJ (NYC suburbs); $350,000+ in South Jersey',
      appreciation5yr: '~30% (2019–2024)',
      rentVacancyRate: '~4.5% statewide',
      topMarkets: ['Jersey City', 'Hoboken', 'Princeton', 'Summit', 'Montclair'],
      insight: 'New Jersey is heavily influenced by NYC proximity. North Jersey (Hudson County) functions as NYC overflow, with premium prices. Highest property taxes in the nation are a significant cost. Tenant protections are among the strongest.'
    },
    uniqueFacts: [
      'Highest property taxes in the U.S. — 2.23% effective rate significantly impacts returns',
      'Mandatory 3-business-day attorney review period on all residential contracts',
      'Among the most tenant-protective states in the nation',
      'Non-resident sellers face 2–8.97% withholding at closing',
      'Hudson County (Jersey City/Hoboken) functions as a NYC overflow market'
    ]
  },

  NM: {
    id: 'NM',
    name: 'New Mexico',
    capital: 'Santa Fe',
    nickname: 'The Land of Enchantment',
    flag: '☀️',
    licensing: {
      preEducationHours: 90,
      examParts: ['National Portion (80 questions)', 'New Mexico State Portion (50 questions)'],
      passingScore: '75%',
      applicationFee: '$270',
      examFee: '$95',
      licenseRenewal: 'Every 3 years',
      continuingEducation: '36 hours every 3 years',
      brokerRequirements: {
        experienceRequired: '2 years active as associate broker (NM uses Associate Broker/Qualifying Broker)',
        additionalHours: 'Additional qualifying broker coursework',
        note: 'New Mexico Real Estate Commission (NMREC) regulates licensees; NM uses unique terminology'
      }
    },
    taxes: {
      propertyTaxRate: '0.80% average effective rate',
      transferTax: { state: 'None — New Mexico has no real estate transfer tax' },
      capitalGains: 'Taxed as ordinary income; New Mexico top rate 5.9%',
      exemptions: [
        'Head of Household: $2,000 assessed value reduction',
        'Veterans Exemption: $4,000 assessed value reduction',
        'Low-Income Seniors: Up to 100% property tax exemption in some cases'
      ]
    },
    laws: [
      { name: 'New Mexico Real Estate License Law', description: 'Governs all licensing; NMREC regulates.' },
      { name: 'Seller Property Disclosure Statement', description: 'Sellers must complete disclosure of known conditions.' },
      { name: 'Water Rights', description: 'New Mexico follows prior appropriation doctrine — water rights are separate from real property and critical for rural/agricultural investment.' },
      { name: 'Pueblo Land', description: 'Lands adjacent to Pueblo tribes have complex land use and lease restrictions that require careful due diligence.' }
    ],
    contracts: {
      standardForms: 'New Mexico Association of REALTORS® forms',
      attorneyReview: 'Not standard; title companies handle most transactions',
      escrowAgent: 'Title companies',
      closingPractice: 'Title company closings typical',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$320,000 statewide; $450,000+ in Santa Fe; $290,000+ in Albuquerque',
      appreciation5yr: '~40% (2019–2024)',
      rentVacancyRate: '~6.2% statewide',
      topMarkets: ['Albuquerque', 'Santa Fe', 'Rio Rancho', 'Las Cruces', 'Taos'],
      insight: 'New Mexico offers affordability with unique lifestyle appeal. Santa Fe is a high-end second-home market with strong arts/culture demand. Albuquerque has diversified beyond government into tech and film production.'
    },
    uniqueFacts: [
      'Water rights are separate from real property and critical for rural investment',
      'No real estate transfer tax — investor-friendly',
      'Santa Fe has one of the most competitive luxury second-home markets in the Southwest',
      'Pueblo land adjacency creates complex due diligence requirements',
      'New Mexico\'s film industry (Netflix, AMC) is driving housing demand in Albuquerque'
    ]
  },

  NC: {
    id: 'NC',
    name: 'North Carolina',
    capital: 'Raleigh',
    nickname: 'The Tar Heel State',
    flag: '🌲',
    licensing: {
      preEducationHours: 75,
      examParts: ['National Portion (80 questions)', 'North Carolina State Portion (40 questions)'],
      passingScore: '75%',
      applicationFee: '$100',
      examFee: '$164',
      licenseRenewal: 'Every year (June 30)',
      continuingEducation: '8 hours annually',
      brokerRequirements: {
        experienceRequired: '2 years active as broker (NC uses broker for all licensees)',
        additionalHours: 'Broker-in-Charge (BIC) designation required to supervise',
        note: 'NC Real Estate Commission (NCREC) regulates; NC uses "broker" for all license levels'
      }
    },
    taxes: {
      propertyTaxRate: '0.80% average effective rate',
      transferTax: { state: 'Excise Tax (deed tax): $1.00 per $500 of value', note: 'Low transfer taxes' },
      capitalGains: 'Taxed as ordinary income; North Carolina flat rate 4.75% (being reduced)',
      exemptions: [
        'Homestead Exclusion: $25,000 or 50% of appraised value (whichever is greater) for seniors/disabled',
        'Circuit Breaker: Tax deferral for qualifying seniors',
        'Veterans: $45,000 exclusion for 100% disabled veterans'
      ]
    },
    laws: [
      { name: 'North Carolina Real Estate License Law (NCGS Chapter 93A)', description: 'Governs all licensing; NCREC is the regulatory body.' },
      { name: 'Residential Property Disclosure Act', description: 'Sellers of 1-4 residential units must provide disclosure form; buyers have option period to inspect.' },
      { name: 'Due Diligence Period', description: 'NC contracts include a paid Due Diligence period — buyer pays fee to seller for the right to terminate for any reason during this period; fee is NON-REFUNDABLE.' },
      { name: 'NC Landlord-Tenant Act', description: 'Relatively landlord-friendly; eviction process typically 30–45 days.' }
    ],
    contracts: {
      standardForms: 'NCREC-approved forms including the Offer to Purchase and Contract (Form 2-T) with Due Diligence period',
      attorneyReview: 'North Carolina is an attorney closing state — attorneys must certify title and conduct closings',
      escrowAgent: 'Attorneys hold earnest money; closing attorneys manage the process',
      closingPractice: 'Attorney-conducted closings required; buyer typically selects closing attorney',
      dualAgency: 'Legal with written consent'
    },
    marketStats: {
      medianHomePrice: '$330,000 statewide; $430,000+ in Raleigh metro; $380,000+ in Charlotte metro',
      appreciation5yr: '~50% in Raleigh/Durham (2019–2024)',
      rentVacancyRate: '~6.2% statewide',
      topMarkets: ['Raleigh', 'Charlotte', 'Durham', 'Chapel Hill', 'Cary', 'Asheville'],
      insight: 'North Carolina\'s Triangle (Raleigh-Durham-Chapel Hill) has been one of the hottest markets in the nation, driven by tech/pharma/research triangle growth. Charlotte is a major banking hub. Both metros have seen strong corporate relocations.'
    },
    uniqueFacts: [
      'Due Diligence fee is NON-REFUNDABLE — unique to North Carolina contracts',
      'Attorney closing state — attorneys required to certify title and close',
      'Research Triangle Park is a top-10 tech employment hub',
      'Charlotte is the second-largest U.S. banking center after New York',
      'NC uses "Broker" for all license tiers — no separate salesperson license'
    ]
  },

  ND: {
    id: 'ND',
    name: 'North Dakota',
    capital: 'Bismarck',
    nickname: 'The Peace Garden State',
    flag: '🦅',
    licensing: {
      preEducationHours: 90,
      examParts: ['National Portion (80 questions)', 'North Dakota State Portion (30 questions)'],
      passingScore: '70%',
      applicationFee: '$100',
      examFee: '$75',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '15 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '2 years active as salesperson',
        additionalHours: '45 hours broker course',
        note: 'North Dakota Real Estate Commission (NDREC) regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '0.98% average effective rate',
      transferTax: { state: 'None — North Dakota has no real estate transfer tax' },
      capitalGains: 'Taxed as ordinary income; North Dakota top rate 2.5% (very low)',
      exemptions: [
        'Homestead Credit: Up to $9,000 property tax credit for primary homeowners',
        'Veterans: Disabled veterans receive exemptions up to full exemption for 100% disabled',
        'Agricultural Land: Assessed at agricultural productivity value'
      ]
    },
    laws: [
      { name: 'North Dakota Real Estate License Law', description: 'Governs all licensing; NDREC regulates.' },
      { name: 'Seller Disclosure', description: 'North Dakota requires sellers to disclose known defects.' },
      { name: 'Mineral Rights', description: 'North Dakota has significant oil reserves (Bakken formation) — mineral rights are often severed and must be researched separately.' },
      { name: 'Landlord-Tenant Law', description: 'Landlord-friendly state with straightforward processes.' }
    ],
    contracts: {
      standardForms: 'North Dakota Association of REALTORS® forms',
      attorneyReview: 'Not required; title companies handle most transactions',
      escrowAgent: 'Title companies',
      closingPractice: 'Title company closings typical',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$250,000 statewide; $300,000 in Fargo metro',
      appreciation5yr: '~25% (2019–2024)',
      rentVacancyRate: '~7.5% statewide',
      topMarkets: ['Fargo', 'Bismarck', 'Grand Forks', 'Minot', 'Williston'],
      insight: 'North Dakota\'s market is heavily influenced by agriculture and energy (Bakken oil). Williston experiences boom-bust cycles tied to oil prices. Fargo is the largest and most stable market with a diversified economy including healthcare and education.'
    },
    uniqueFacts: [
      'Bakken oil formation drives energy sector employment and boom-bust cycles in western ND',
      'Mineral rights often severed from surface rights — critical for any rural purchase',
      'No real estate transfer tax — investor-friendly',
      'Very low income tax rate (2.5%) is one of the lowest in the nation',
      'Fargo-Moorhead metro area straddles ND/MN — understand both states\' regulations'
    ]
  },

  OH: {
    id: 'OH',
    name: 'Ohio',
    capital: 'Columbus',
    nickname: 'The Buckeye State',
    flag: '🌰',
    licensing: {
      preEducationHours: 120,
      examParts: ['National Portion (80 questions)', 'Ohio State Portion (40 questions)'],
      passingScore: '70%',
      applicationFee: '$60',
      examFee: '$58',
      licenseRenewal: 'Every 3 years',
      continuingEducation: '30 hours every 3 years',
      brokerRequirements: {
        experienceRequired: '2 years active as salesperson',
        additionalHours: '20 hours broker course + 10 hours brokerage management',
        note: 'Ohio Division of Real Estate and Professional Licensing (ODREPL) regulates'
      }
    },
    taxes: {
      propertyTaxRate: '1.62% average effective rate',
      transferTax: { state: 'Conveyance Fee: $1.00 per $1,000 of value; counties may charge additional $0.30+ per $1,000' },
      capitalGains: 'Taxed as ordinary income; Ohio top rate 3.99%',
      exemptions: [
        '2.5% Rollback: Owner-occupants receive a 2.5% reduction on their property tax bill',
        'Homestead Exemption: $25,000 reduction for seniors 65+ and disabled',
        'CAUV (Current Agricultural Use Value): Agricultural land taxed at productivity value'
      ]
    },
    laws: [
      { name: 'Ohio Real Estate License Law (ORC Chapter 4735)', description: 'Governs all licensing and practice; ODREPL is the regulatory body.' },
      { name: 'Residential Property Disclosure Form (RPDF)', description: 'Sellers of residential property must complete the RPDF; buyers have 3 days to rescind after receipt.' },
      { name: 'Ohio Landlord-Tenant Act', description: 'Balanced landlord-tenant law; security deposit rules and habitability standards specified.' },
      { name: 'CAUV (Current Agricultural Use Value)', description: 'Farmers who qualify for CAUV pay dramatically lower taxes — recoupment charges apply if land converted.' }
    ],
    contracts: {
      standardForms: 'Ohio Association of REALTORS® forms; Columbus Board of REALTORS® forms in central Ohio',
      attorneyReview: 'Not required; title companies handle most transactions',
      escrowAgent: 'Title companies',
      closingPractice: 'Title company closings typical',
      dualAgency: 'Legal with written consent'
    },
    marketStats: {
      medianHomePrice: '$250,000 statewide; $310,000+ in Columbus metro; $220,000 in Cleveland/Cincinnati',
      appreciation5yr: '~40% Columbus (2019–2024)',
      rentVacancyRate: '~6.8% statewide',
      topMarkets: ['Columbus', 'Cincinnati', 'Cleveland', 'Dublin', 'Westerville'],
      insight: 'Ohio is one of the best cash flow markets in the U.S. — Columbus is growing rapidly with Intel\'s massive chip plant bringing thousands of jobs. Cleveland and Cincinnati offer lower prices with solid rent yields. Ohio State drives Columbus housing demand.'
    },
    uniqueFacts: [
      'Columbus is experiencing a tech/manufacturing boom with Intel\'s $20B chip plant',
      'Among the best price-to-rent ratios in the nation for cash flow investors',
      'CAUV significantly reduces taxes on agricultural land — recoupment charges if converted',
      '2.5% homeowner rollback reduces property taxes for owner-occupants',
      'No income tax cities exist in Ohio — some municipalities have zero local income tax'
    ]
  },

  OK: {
    id: 'OK',
    name: 'Oklahoma',
    capital: 'Oklahoma City',
    nickname: 'The Sooner State',
    flag: '🦅',
    licensing: {
      preEducationHours: 90,
      examParts: ['National Portion (80 questions)', 'Oklahoma State Portion (30 questions)'],
      passingScore: '70%',
      applicationFee: '$200',
      examFee: '$75',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '21 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '2 years active as sales associate',
        additionalHours: 'Broker exam',
        note: 'Oklahoma Real Estate Commission (OREC) regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '0.90% average effective rate',
      transferTax: { state: 'Documentary Stamp Tax: $0.75 per $500 of value' },
      capitalGains: 'Taxed as ordinary income; Oklahoma top rate 4.75%',
      exemptions: [
        'Homestead Exemption: $1,000 assessed value reduction (small)',
        'Additional Homestead: Additional $1,000 reduction for lower income homeowners',
        'Veterans: Additional exemptions for qualifying veterans',
        'Farm Valuation: Agricultural use value assessment'
      ]
    },
    laws: [
      { name: 'Oklahoma Real Estate License Code', description: 'Governs licensing; OREC is the regulatory body.' },
      { name: 'Residential Property Condition Disclosure Act', description: 'Sellers must complete disclosure; buyers have right to inspect.' },
      { name: 'Oklahoma Landlord-Tenant Act', description: 'Landlord-friendly state with expedited eviction procedures.' },
      { name: 'Mineral Rights', description: 'Oklahoma has significant oil and gas activity — mineral rights frequently severed from surface; research required.' }
    ],
    contracts: {
      standardForms: 'Oklahoma Association of REALTORS® forms',
      attorneyReview: 'Not required; title companies handle most transactions',
      escrowAgent: 'Title companies',
      closingPractice: 'Title company closings typical',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$200,000 statewide; $260,000+ in Oklahoma City metro',
      appreciation5yr: '~35% (2019–2024)',
      rentVacancyRate: '~8.5% statewide',
      topMarkets: ['Oklahoma City', 'Tulsa', 'Edmond', 'Norman', 'Broken Arrow'],
      insight: 'Oklahoma offers exceptional affordability and solid cash flow. Energy sector (oil/gas) is the primary economic driver creating cyclicality. Oklahoma City has diversified into healthcare and aerospace. Tulsa is undergoing a tech hub development effort.'
    },
    uniqueFacts: [
      'Oil and gas mineral rights are frequently severed — due diligence critical for any rural purchase',
      'One of the most affordable housing markets in the nation',
      'Energy sector creates boom-bust economic cycles',
      'Oklahoma City has the largest stockyard in the world — agricultural economy is significant',
      'Tulsa Remote program paid $10K for remote workers to relocate — innovative growth strategy'
    ]
  },

  OR: {
    id: 'OR',
    name: 'Oregon',
    capital: 'Salem',
    nickname: 'The Beaver State',
    flag: '🌲',
    licensing: {
      preEducationHours: 150,
      examParts: ['National Portion (80 questions)', 'Oregon State Portion (50 questions)'],
      passingScore: '75%',
      applicationFee: '$300',
      examFee: '$75',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '30 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '3 years active as broker (Oregon uses Broker for all first-tier licensees)',
        additionalHours: 'Principal Broker requires additional coursework',
        note: 'Oregon Real Estate Agency (OREA) regulates; Oregon uses Broker/Principal Broker tiers'
      }
    },
    taxes: {
      propertyTaxRate: '0.97% average effective rate',
      transferTax: { state: 'None — Oregon has no real estate transfer tax statewide', note: 'Washington County charges a 0.1% transfer tax' },
      capitalGains: 'Oregon taxes capital gains as ordinary income; top rate 9.9%',
      exemptions: [
        'Assessed Value Limitation: Oregon limits annual increase in assessed value to 3% (similar to Prop 13)',
        'Senior Deferral: Tax deferral available for seniors meeting income requirements',
        'Veterans Exemption: Up to $24,793 assessed value reduction for qualifying veterans'
      ]
    },
    laws: [
      { name: 'Oregon Real Estate License Law (ORS Chapter 696)', description: 'Governs all licensing; OREA is the regulatory body.' },
      { name: 'Seller\'s Property Disclosure Statement', description: 'Sellers of 1-4 residential units must complete a disclosure statement.' },
      { name: 'Oregon Rent Control (SB 608, 2019)', description: 'Statewide rent control — annual increases limited to 7% + CPI; just cause eviction required for properties 15+ years old.' },
      { name: 'Urban Growth Boundary (UGB)', description: 'Oregon cities have legally designated growth boundaries — severely restricts suburban development and contributes to housing shortage.' }
    ],
    contracts: {
      standardForms: 'Oregon Association of REALTORS® (OAR) forms; specifically the Residential Real Estate Sale Agreement',
      attorneyReview: 'Not standard; title companies handle most transactions',
      escrowAgent: 'Title and escrow companies',
      closingPractice: 'Title company/escrow company closings typical',
      dualAgency: 'Legal with written consent'
    },
    marketStats: {
      medianHomePrice: '$450,000 statewide; $530,000+ in Portland metro; $450,000+ in Eugene/Salem',
      appreciation5yr: '~35% (2019–2024)',
      rentVacancyRate: '~4.8% in Portland metro',
      topMarkets: ['Portland', 'Beaverton', 'Salem', 'Eugene', 'Bend'],
      insight: 'Oregon\'s Urban Growth Boundaries create severe supply constraints. Rent control has dampened some investor enthusiasm for Portland. Bend has emerged as a high-growth outdoor lifestyle market. Portland market softened 2023–2024 after urban quality-of-life concerns.'
    },
    uniqueFacts: [
      'Urban Growth Boundaries legally restrict outward development — fundamental supply constraint',
      'Statewide rent control affects properties 15+ years old — significant investment factor',
      'Oregon has no sales tax — attractive for retail purchases',
      'Bend is a top outdoor recreation market with strong vacation/second-home demand',
      'Assessed value is capped at 3% annual increase — long-term owners pay much less than new buyers'
    ]
  },

  PA: {
    id: 'PA',
    name: 'Pennsylvania',
    capital: 'Harrisburg',
    nickname: 'The Keystone State',
    flag: '🦅',
    licensing: {
      preEducationHours: 75,
      examParts: ['National Portion (80 questions)', 'Pennsylvania State Portion (30 questions)'],
      passingScore: '75%',
      applicationFee: '$107',
      examFee: '$40',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '14 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '3 years active as salesperson',
        additionalHours: '240 hours broker courses',
        note: 'Pennsylvania Real Estate Commission (PREC) regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '1.58% average effective rate',
      transferTax: { state: '1% state realty transfer tax', local: '1% local transfer tax (municipality/school); total typically 2%; Philadelphia charges higher' },
      capitalGains: 'Taxed as ordinary income; Pennsylvania flat rate 3.07%',
      exemptions: [
        'Homestead Exemption: Locally determined; some jurisdictions offer significant reductions',
        'Senior Citizen Tax Freeze: Freezes assessment for qualifying seniors in some counties',
        'Disabled Veterans: Exemption for 100% disabled veterans'
      ]
    },
    laws: [
      { name: 'Pennsylvania Real Estate Licensing and Registration Act (RELRA)', description: 'Governs all licensing and practice.' },
      { name: 'Real Estate Seller Disclosure Law', description: 'Sellers must complete a disclosure; buyers have 5 days to rescind after receipt.' },
      { name: 'Attorney Closing State', description: 'Pennsylvania is an attorney closing state — attorneys must certify title and conduct closings.' },
      { name: 'Landlord-Tenant Act (Act 68)', description: 'Pennsylvania has specific landlord-tenant regulations; security deposits limited to 2 months first year, 1 month thereafter.' }
    ],
    contracts: {
      standardForms: 'Pennsylvania Association of REALTORS® (PAR) forms; Agreement of Sale is the primary contract',
      attorneyReview: 'Pennsylvania is an attorney closing state — attorneys required for title certification and closing',
      escrowAgent: 'Title companies and attorneys',
      closingPractice: 'Attorney-conducted closings required; both buyer and seller typically have attorneys',
      dualAgency: 'Legal with written consent'
    },
    marketStats: {
      medianHomePrice: '$260,000 statewide; $350,000+ in Philadelphia suburbs; $200,000 in Pittsburgh metro',
      appreciation5yr: '~30% (2019–2024)',
      rentVacancyRate: '~6.5% statewide',
      topMarkets: ['Philadelphia', 'Pittsburgh', 'Conshohocken', 'King of Prussia', 'Bethlehem'],
      insight: 'Pennsylvania has two distinct major metros (Philly and Pittsburgh) with very different market dynamics. Philadelphia suburbs (Chester, Montgomery, Delaware counties) are strong commuter markets. Pittsburgh offers exceptional affordability and a growing tech/healthcare economy.'
    },
    uniqueFacts: [
      'Attorney closing state — attorneys required for all closings',
      'Total transfer tax is typically 2% (1% state + 1% local) — significant closing cost',
      'Philadelphia has additional transfer tax and landlord-tenant regulations',
      'Pittsburgh has transformed from steel to tech/healthcare — Oakland is a biotech hub',
      'Pennsylvania Dutch/rural areas have unique agricultural easements and preservation programs'
    ]
  },

  RI: {
    id: 'RI',
    name: 'Rhode Island',
    capital: 'Providence',
    nickname: 'The Ocean State',
    flag: '⚓',
    licensing: {
      preEducationHours: 45,
      examParts: ['National Portion (80 questions)', 'Rhode Island State Portion (30 questions)'],
      passingScore: '70%',
      applicationFee: '$160',
      examFee: '$46',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '24 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '3 years active as salesperson',
        additionalHours: '90 hours broker course',
        note: 'Rhode Island Department of Business Regulation (DBR) oversees real estate'
      }
    },
    taxes: {
      propertyTaxRate: '1.63% average effective rate',
      transferTax: { state: 'Realty Excise Tax: $2.28 per $500 of value', note: 'Moderate transfer taxes' },
      capitalGains: 'Taxed as ordinary income; Rhode Island top rate 5.99%',
      exemptions: [
        'Homestead Exemption: Locally determined by each city/town',
        'Elderly Exemption: Significant reductions available in most municipalities for qualifying seniors',
        'Veterans: Various exemptions based on service'
      ]
    },
    laws: [
      { name: 'Rhode Island Real Estate License Law', description: 'Governs all licensing; DBR is the regulatory body.' },
      { name: 'Seller Disclosure of Real Property Condition', description: 'Sellers must complete a disclosure form; buyers have right to inspect.' },
      { name: 'Attorney Closing Practices', description: 'Attorneys are commonly involved in RI closings; not strictly required but customary.' },
      { name: 'Landlord-Tenant Law', description: 'Relatively tenant-protective; specific notice and habitability requirements.' }
    ],
    contracts: {
      standardForms: 'Rhode Island Association of REALTORS® forms',
      attorneyReview: 'Attorneys commonly involved; customary in most transactions',
      escrowAgent: 'Title companies and attorneys',
      closingPractice: 'Attorney involvement is customary',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$430,000 statewide; $500,000+ in Newport and Providence suburbs',
      appreciation5yr: '~45% (2019–2024)',
      rentVacancyRate: '~3.9% statewide (very tight)',
      topMarkets: ['Providence', 'Newport', 'Warwick', 'Cranston', 'Bristol'],
      insight: 'Rhode Island has seen dramatic appreciation driven by Boston and NYC demand spillover. Newport is a renowned luxury and yachting destination. Providence benefits from Brown University and RISD presence.'
    },
    uniqueFacts: [
      'Smallest state in the U.S. — geography severely limits supply expansion',
      'Newport is a top luxury and sailing destination with premium real estate',
      'Boston commuter demand (Providence is 45 min from Boston) drives sustained demand',
      'Brown University and RISD create sustained academic rental demand in Providence',
      'Waterfront and coastal properties command massive premiums'
    ]
  },

  SC: {
    id: 'SC',
    name: 'South Carolina',
    capital: 'Columbia',
    nickname: 'The Palmetto State',
    flag: '🌴',
    licensing: {
      preEducationHours: 90,
      examParts: ['National Portion (80 questions)', 'South Carolina State Portion (40 questions)'],
      passingScore: '70%',
      applicationFee: '$50',
      examFee: '$63',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '10 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '3 years active as salesperson',
        additionalHours: 'Broker exam',
        note: 'South Carolina Real Estate Commission (SCREC) regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '0.57% average effective rate (one of the lowest in U.S.)',
      transferTax: { state: 'Deed Recording Fee: $1.85 per $500 of value' },
      capitalGains: 'Taxed as ordinary income; South Carolina top rate 6.5%',
      exemptions: [
        '4% Assessment Ratio: Owner-occupied homes assessed at 4% of market value (vs. 6% for investment)',
        'Homestead Exemption: $50,000 assessed value reduction for residents 65+ or disabled',
        'Agricultural: Land in active agricultural use assessed at use value'
      ]
    },
    laws: [
      { name: 'South Carolina Real Estate License Law', description: 'Governs all licensing; SCREC is the regulatory body.' },
      { name: 'Residential Property Condition Disclosure', description: 'Sellers must complete a disclosure form.' },
      { name: 'Attorney Closing State', description: 'South Carolina requires a licensed SC attorney to conduct closings and certify title.' },
      { name: 'SC Landlord-Tenant Act', description: 'Relatively landlord-friendly; specific notice requirements for eviction.' }
    ],
    contracts: {
      standardForms: 'South Carolina Association of REALTORS® forms',
      attorneyReview: 'South Carolina is an attorney closing state — attorneys required',
      escrowAgent: 'Closing attorneys hold escrow',
      closingPractice: 'Attorney-conducted closings required',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$300,000 statewide; $380,000+ in Charleston; $450,000+ in Hilton Head area',
      appreciation5yr: '~50% in Charleston (2019–2024)',
      rentVacancyRate: '~6.5% statewide',
      topMarkets: ['Charleston', 'Myrtle Beach', 'Hilton Head', 'Greenville', 'Columbia'],
      insight: 'South Carolina has been transformed by migration from the Northeast and Midwest. Charleston is one of the hottest markets in the Southeast. Myrtle Beach offers strong vacation rental yields. Low property taxes (4% ratio) are a major investor advantage.'
    },
    uniqueFacts: [
      'Owner-occupied homes taxed at only 4% assessment ratio — dramatically lower than investment (6%)',
      'Attorney closing state — attorneys required for all closings',
      'Charleston was one of the fastest-appreciating U.S. markets 2020–2023',
      'Hilton Head has strong short-term vacation rental demand',
      'Myrtle Beach offers one of the strongest beach vacation rental markets on the East Coast'
    ]
  },

  SD: {
    id: 'SD',
    name: 'South Dakota',
    capital: 'Pierre',
    nickname: 'The Mount Rushmore State',
    flag: '🦅',
    licensing: {
      preEducationHours: 116,
      examParts: ['National Portion (80 questions)', 'South Dakota State Portion (40 questions)'],
      passingScore: '75%',
      applicationFee: '$225',
      examFee: '$83',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '24 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '3 years active as salesperson',
        additionalHours: '60 hours broker course',
        note: 'South Dakota Real Estate Commission (SDREC) regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '1.31% average effective rate',
      transferTax: { state: 'None — South Dakota has no real estate transfer tax' },
      capitalGains: 'No South Dakota state income tax — capital gains taxed only at federal level',
      exemptions: [
        'Owner-Occupied: Reduced assessment rate for primary residences',
        'Senior Citizen Assessment Freeze: Freezes assessed value for qualifying seniors',
        'Veterans: Exemptions for qualifying veterans'
      ]
    },
    laws: [
      { name: 'South Dakota Codified Laws — Real Estate', description: 'Governs all licensing and practice; SDREC regulates.' },
      { name: 'Seller Disclosure', description: 'Sellers must complete a disclosure of known property conditions.' },
      { name: 'Landlord-Tenant Law', description: 'Landlord-friendly; straightforward eviction process.' },
      { name: 'Trust Administration', description: 'South Dakota is a premier trust and asset protection jurisdiction — relevant for high-net-worth real estate ownership structures.' }
    ],
    contracts: {
      standardForms: 'South Dakota Association of REALTORS® forms',
      attorneyReview: 'Not required; title companies handle most transactions',
      escrowAgent: 'Title companies',
      closingPractice: 'Title company closings typical',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$300,000 statewide; $380,000+ in Sioux Falls metro',
      appreciation5yr: '~42% (2019–2024)',
      rentVacancyRate: '~5.5% statewide',
      topMarkets: ['Sioux Falls', 'Rapid City', 'Aberdeen', 'Brookings', 'Yankton'],
      insight: 'South Dakota has no income tax, no transfer tax, and is a premier trust jurisdiction. Sioux Falls is a financial services hub (many credit card companies incorporated here). Rapid City is the gateway to Black Hills tourism.'
    },
    uniqueFacts: [
      'No state income tax — one of only 9 states without income tax',
      'No real estate transfer tax — investor-friendly',
      'South Dakota is a premier trust and asset protection jurisdiction for high-net-worth investors',
      'Many major credit card companies are incorporated in SD for favorable regulations',
      'Black Hills and Mount Rushmore drive tourism real estate demand near Rapid City'
    ]
  },

  TN: {
    id: 'TN',
    name: 'Tennessee',
    capital: 'Nashville',
    nickname: 'The Volunteer State',
    flag: '🎸',
    licensing: {
      preEducationHours: 90,
      examParts: ['National Portion (80 questions)', 'Tennessee State Portion (30 questions)'],
      passingScore: '70%',
      applicationFee: '$91',
      examFee: '$63',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '16 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '3 years active as affiliate broker',
        additionalHours: '120 hours principal broker course',
        note: 'Tennessee Real Estate Commission (TREC) regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '0.71% average effective rate',
      transferTax: { state: 'State Transfer Tax: $0.37 per $100 of value', note: 'Very low transfer taxes' },
      capitalGains: 'No Tennessee income tax (Hall Income Tax on investment income was fully repealed Jan 1, 2021) — capital gains taxed only at federal level',
      exemptions: [
        'Elderly/Disabled Homeowner Program: Property tax relief for qualifying seniors',
        'Disabled Veterans: Full exemption for 100% service-connected disability',
        'Agricultural Land: Greenbelt law — agricultural/forest/open space land taxed at use value'
      ]
    },
    laws: [
      { name: 'Tennessee Real Estate Broker License Act', description: 'Governs all licensing; TREC is the regulatory body.' },
      { name: 'Residential Property Condition Disclosure', description: 'Sellers must disclose known material defects; buyers have 10 days to rescind after receipt.' },
      { name: 'Tennessee Landlord-Tenant Act', description: 'Tennessee is landlord-friendly; eviction process typically 30–45 days. Memphis and Nashville have slightly different local rules.' },
      { name: 'Greenbelt Law', description: 'Land in agricultural, forest, or open space use is taxed at use value — dramatically reduces taxes on rural acreage.' }
    ],
    contracts: {
      standardForms: 'Tennessee Association of REALTORS® forms; Purchase and Sale Agreement is standard',
      attorneyReview: 'Not required; title companies handle most transactions',
      escrowAgent: 'Title companies',
      closingPractice: 'Title company closings typical; attorneys sometimes used in complex transactions',
      dualAgency: 'Legal with written consent'
    },
    marketStats: {
      medianHomePrice: '$360,000 statewide; $500,000+ in Nashville metro; $250,000+ in Memphis',
      appreciation5yr: '~55% in Nashville (2019–2024)',
      rentVacancyRate: '~6.8% statewide',
      topMarkets: ['Nashville', 'Brentwood', 'Franklin', 'Chattanooga', 'Knoxville'],
      insight: 'Tennessee has no income tax, driving massive migration from high-tax states. Nashville is one of the nation\'s premier growth markets — music, healthcare, and tech. Brentwood/Franklin suburbs are among the most desirable communities in the South.'
    },
    uniqueFacts: [
      'No state income tax — eliminated completely in 2021 — drives in-migration from high-tax states',
      'Nashville is a top U.S. market for corporate relocations, healthcare, and music industry',
      'Greenbelt law significantly reduces taxes on agricultural and forest land',
      'Brentwood and Franklin (Williamson County) are among the wealthiest suburbs in the U.S.',
      'Memphis offers very low home prices with solid rental yields for cash flow investors'
    ]
  },

  UT: {
    id: 'UT',
    name: 'Utah',
    capital: 'Salt Lake City',
    nickname: 'The Beehive State',
    flag: '🏔️',
    licensing: {
      preEducationHours: 120,
      examParts: ['National Portion (80 questions)', 'Utah State Portion (50 questions)'],
      passingScore: '70%',
      applicationFee: '$157',
      examFee: '$59',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '18 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '3 years active as sales agent',
        additionalHours: '120 hours principal broker course',
        note: 'Utah Division of Real Estate (UDRE) regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '0.63% average effective rate',
      transferTax: { state: 'None — Utah has no real estate transfer tax', note: 'Investor-friendly' },
      capitalGains: 'Taxed as ordinary income; Utah flat rate 4.65%',
      exemptions: [
        'Primary Residence Exemption: 45% reduction in assessed value for primary homes',
        'Circuit Breaker: Property tax relief for low-income seniors and disabled',
        'Agricultural: Farming and grazing land assessed at productive value'
      ]
    },
    laws: [
      { name: 'Utah Real Estate Licensing and Practices Act', description: 'Governs all licensing; UDRE is the regulatory body.' },
      { name: 'Seller Property Condition Disclosure (SPCD)', description: 'Sellers must complete disclosure; buyers have right to inspect.' },
      { name: 'Utah Fit Premises Act', description: 'Establishes habitability standards for rental property.' },
      { name: 'Short-Term Rental Laws', description: 'Utah municipalities vary significantly in STR regulations — check local ordinances carefully.' }
    ],
    contracts: {
      standardForms: 'Utah Association of REALTORS® forms; Real Estate Purchase Contract (REPC) is standard',
      attorneyReview: 'Not required; title companies handle most transactions',
      escrowAgent: 'Title companies',
      closingPractice: 'Title company closings typical',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$520,000 statewide; $550,000+ in Salt Lake City metro; $600,000+ in Park City area',
      appreciation5yr: '~55% (2019–2024); significant correction 2023',
      rentVacancyRate: '~6.5% statewide',
      topMarkets: ['Salt Lake City', 'Provo/Orem', 'Park City', 'St. George', 'Ogden'],
      insight: 'Utah has the highest population growth rate in the nation driven by high birth rates and in-migration. Silicon Slopes (Utah County) is a major tech hub. Park City offers world-class ski resort real estate. Significant correction in 2023 after extreme 2021–2022 appreciation.'
    },
    uniqueFacts: [
      'Highest natural population growth rate in U.S. (birth rate + in-migration)',
      'Silicon Slopes in Utah County (Provo/Orem) is a major tech employment hub',
      'No real estate transfer tax — investor-friendly',
      'Park City has world-class ski resort real estate and Sundance Film Festival demand',
      'St. George is a rapidly growing retirement and vacation market in southern Utah'
    ]
  },

  VT: {
    id: 'VT',
    name: 'Vermont',
    capital: 'Montpelier',
    nickname: 'The Green Mountain State',
    flag: '🍁',
    licensing: {
      preEducationHours: 40,
      examParts: ['National Portion (80 questions)', 'Vermont State Portion (30 questions)'],
      passingScore: '70%',
      applicationFee: '$110',
      examFee: '$60',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '8 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '2 years active as salesperson',
        additionalHours: '40 hours broker course',
        note: 'Vermont Real Estate Commission regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '1.90% average effective rate (one of the highest in the nation)',
      transferTax: { state: 'Property Transfer Tax: 1.25% of value (first $100K at 0.5%); additional 0.5% for non-primary residences over $100K' },
      capitalGains: 'Taxed as ordinary income; Vermont top rate 8.75%',
      exemptions: [
        'Homestead Declaration: Must declare primary residence to receive homestead education tax rate',
        'Circuit Breaker: Property tax credit for lower-income homeowners',
        'Use Value Appraisal (Current Use): Agricultural/forest land taxed at use value instead of market value'
      ]
    },
    laws: [
      { name: 'Vermont Real Estate License Law', description: 'Governs all licensing; Vermont Real Estate Commission regulates.' },
      { name: 'Seller Property Disclosure', description: 'Sellers must complete a disclosure form for residential property.' },
      { name: 'Act 250 (Land Use and Development Control)', description: 'Vermont\'s Act 250 requires permits for significant development (10+ lots or 10+ acres) — complex environmental review process.' },
      { name: 'Vermont Landlord-Tenant Law', description: 'Tenant-protective; specific habitability and notice requirements.' }
    ],
    contracts: {
      standardForms: 'Vermont Association of REALTORS® forms',
      attorneyReview: 'Attorneys commonly involved in Vermont transactions',
      escrowAgent: 'Title companies and attorneys',
      closingPractice: 'Attorney involvement is common',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$380,000 statewide; $450,000+ in Burlington metro; ski areas much higher',
      appreciation5yr: '~52% (2019–2024)',
      rentVacancyRate: '~3.2% statewide (very tight)',
      topMarkets: ['Burlington', 'Stowe', 'Woodstock', 'Manchester', 'Barre'],
      insight: 'Vermont saw enormous demand from remote workers and urban escapees. Extremely tight supply (very little buildable land due to Act 250 and geography). Ski resort areas (Stowe, Killington) have premium real estate. One of the lowest vacancy rates in the nation.'
    },
    uniqueFacts: [
      'Act 250 severely restricts development — major supply constraint',
      'Among the lowest housing vacancy rates in the nation',
      'Stowe and Killington ski resorts command luxury premium prices',
      'Remote work migration from NYC/Boston was among the most dramatic nationally',
      'Current Use (use value) program dramatically reduces taxes on agricultural/forest land'
    ]
  },

  VA: {
    id: 'VA',
    name: 'Virginia',
    capital: 'Richmond',
    nickname: 'The Old Dominion',
    flag: '🏛️',
    licensing: {
      preEducationHours: 60,
      examParts: ['National Portion (80 questions)', 'Virginia State Portion (40 questions)'],
      passingScore: '75%',
      applicationFee: '$170',
      examFee: '$60',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '16 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '3 years active as salesperson',
        additionalHours: '180 hours broker education',
        note: 'Virginia Department of Professional and Occupational Regulation (DPOR) regulates'
      }
    },
    taxes: {
      propertyTaxRate: '0.82% average effective rate',
      transferTax: { state: 'State Grantor\'s Tax: 0.1%; localities add 0.1–0.25% more; Northern Virginia has additional regional taxes' },
      capitalGains: 'Taxed as ordinary income; Virginia top rate 5.75%',
      exemptions: [
        'Homestead Exemption: Limited — Virginia does not have a broad homestead exemption',
        'Elderly/Disabled Tax Relief: Localities offer various relief programs',
        'Disabled Veterans: 100% disabled veterans exempt from property taxes on primary residence'
      ]
    },
    laws: [
      { name: 'Virginia Real Estate License Law (§ 54.1-2100)', description: 'Governs all licensing; DPOR is the regulatory body.' },
      { name: 'Residential Property Disclosure Act', description: 'Sellers provide disclosure; Virginia uses an owner disclosure statement covering known conditions.' },
      { name: 'Virginia Landlord-Tenant Act (VRLTA)', description: 'Relatively balanced; applies to residential rentals. Specific notice and deposit requirements.' },
      { name: 'Northern Virginia (NOVA) Market Specifics', description: 'NOVA has unique dynamics driven by federal government/defense contractors. High-income workforce creates distinctive demand.' }
    ],
    contracts: {
      standardForms: 'Virginia Association of REALTORS® forms; NVAR (Northern Virginia Association) has own forms',
      attorneyReview: 'Not standard; title companies handle most transactions',
      escrowAgent: 'Title companies; attorneys used in some markets',
      closingPractice: 'Title company closings typical; some areas use settlement companies',
      dualAgency: 'Legal with written disclosure'
    },
    marketStats: {
      medianHomePrice: '$380,000 statewide; $600,000+ in Northern Virginia (NOVA); $350,000+ in Richmond',
      appreciation5yr: '~35% (2019–2024)',
      rentVacancyRate: '~4.5% statewide',
      topMarkets: ['Northern Virginia (Fairfax, Loudoun)', 'Richmond', 'Virginia Beach', 'Charlottesville', 'Roanoke'],
      insight: 'Northern Virginia (Amazon HQ2 in Arlington) has enormous federal government and defense contractor employment. Virginia Beach is a major military market. Richmond is growing as a tech and financial services hub.'
    },
    uniqueFacts: [
      'Amazon HQ2 in Arlington has significantly boosted Northern Virginia real estate',
      'Federal government and defense contractor employment creates stable, high-income demand in NOVA',
      'Virginia Beach has the largest concentration of military personnel in the world',
      'Charlottesville (UVA) has a strong academic market with limited supply',
      '100% disabled veterans are completely exempt from property taxes on primary residence'
    ]
  },

  WA: {
    id: 'WA',
    name: 'Washington',
    capital: 'Olympia',
    nickname: 'The Evergreen State',
    flag: '🌲',
    licensing: {
      preEducationHours: 90,
      examParts: ['National Portion (80 questions)', 'Washington State Portion (30 questions)'],
      passingScore: '70%',
      applicationFee: '$146',
      examFee: '$138',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '30 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '3 years active as broker (Washington uses Broker/Managing Broker)',
        additionalHours: '90 hours managing broker course',
        note: 'Washington Department of Licensing (DOL) regulates real estate licensees'
      }
    },
    taxes: {
      propertyTaxRate: '0.98% average effective rate',
      transferTax: { state: 'Real Estate Excise Tax (REET): 1.1% (under $525K); 1.28% ($525K–$1.5M); 2.75% ($1.5M–$3M); 3% (over $3M)', note: 'Progressive transfer tax enacted 2020 — significantly affects high-value transactions' },
      capitalGains: 'Washington enacted a 7% capital gains tax (2022) on gains over $250,000 on long-term assets; no general income tax',
      exemptions: [
        'Senior Citizen / Disabled Exemption: Significant property tax relief for qualifying residents',
        'Current Use: Agricultural, timber, and open space land taxed at use value',
        'Homestead: Washington provides limited homestead protection from creditors'
      ]
    },
    laws: [
      { name: 'Washington Real Estate License Law (RCW 18.85)', description: 'Governs all licensing; DOL is the regulatory body.' },
      { name: 'Seller Disclosure Act (RCW 64.06)', description: 'Sellers of residential property (1-4 units) must complete a seller disclosure statement; buyers have 3 business days to rescind.' },
      { name: 'Washington Landlord-Tenant Act (RCW 59.18)', description: 'Relatively tenant-protective; just cause eviction required in many jurisdictions; Seattle has additional protections.' },
      { name: 'Seattle Tenant Protections', description: 'Seattle has some of the most tenant-protective laws in the U.S. — first-in-time rental rules, extensive eviction protections, and relocation assistance requirements.' }
    ],
    contracts: {
      standardForms: 'Northwest MLS (NWMLS) forms are the standard in most of Washington; Form 21 is the primary purchase agreement',
      attorneyReview: 'Not required; escrow companies handle most transactions',
      escrowAgent: 'Independent escrow companies (unique to Washington)',
      closingPractice: 'Washington uses escrow companies (not title companies) as the primary closing agent — different from most states',
      dualAgency: 'Legal with written consent'
    },
    marketStats: {
      medianHomePrice: '$540,000 statewide; $750,000+ in Seattle metro; $500,000+ in Spokane area',
      appreciation5yr: '~35% (2019–2024)',
      rentVacancyRate: '~5.2% statewide',
      topMarkets: ['Seattle', 'Bellevue', 'Redmond', 'Kirkland', 'Spokane'],
      insight: 'Seattle is dominated by tech (Amazon, Microsoft, Boeing) creating high-income demand. No state income tax drives migration. Progressive REET (transfer tax) significantly impacts high-end investment math. Eastside (Bellevue/Redmond) is the heart of tech.'
    },
    uniqueFacts: [
      'Washington uses independent escrow companies (not title companies) as primary closing agent',
      'Progressive REET (transfer tax) reaches 3% on transactions over $3M — significant cost',
      'Seattle has some of the most extensive tenant protections in the nation',
      'No state income tax — 7% capital gains tax on long-term gains over $250K is new (2022)',
      'Amazon and Microsoft headquarters in King County create enormous tech employment demand'
    ]
  },

  WV: {
    id: 'WV',
    name: 'West Virginia',
    capital: 'Charleston',
    nickname: 'The Mountain State',
    flag: '⛏️',
    licensing: {
      preEducationHours: 90,
      examParts: ['National Portion (80 questions)', 'West Virginia State Portion (30 questions)'],
      passingScore: '75%',
      applicationFee: '$75',
      examFee: '$60',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '7 hours annually',
      brokerRequirements: {
        experienceRequired: '2 years active as salesperson',
        additionalHours: '30 hours broker course',
        note: 'West Virginia Real Estate Commission (WVREC) regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '0.59% average effective rate (one of the lowest in U.S.)',
      transferTax: { state: 'Excise Tax: $1.10 per $500 of value' },
      capitalGains: 'Taxed as ordinary income; West Virginia top rate 6.5%',
      exemptions: [
        'Homestead Exemption: $20,000 assessed value reduction for residents 65+ or disabled',
        'Veterans: Exemptions for qualifying veterans',
        'Agricultural: Farm and timber land assessed at use value'
      ]
    },
    laws: [
      { name: 'West Virginia Real Estate License Law', description: 'Governs all licensing; WVREC regulates.' },
      { name: 'Residential Property Disclosure', description: 'Sellers must complete a disclosure of known conditions.' },
      { name: 'Attorney Closing State', description: 'West Virginia is an attorney closing state — attorneys must conduct closings.' },
      { name: 'Mineral Rights', description: 'West Virginia has significant coal, natural gas, and oil — mineral rights are commonly severed and require separate investigation.' }
    ],
    contracts: {
      standardForms: 'West Virginia Association of REALTORS® forms',
      attorneyReview: 'West Virginia is an attorney closing state — attorneys required',
      escrowAgent: 'Closing attorneys hold escrow',
      closingPractice: 'Attorney-conducted closings required',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$155,000 statewide — lowest median in the nation',
      appreciation5yr: '~35% (2019–2024)',
      rentVacancyRate: '~10.5% statewide (highest in nation)',
      topMarkets: ['Charleston', 'Huntington', 'Morgantown', 'Parkersburg', 'Martinsburg'],
      insight: 'West Virginia has the lowest median home prices and highest vacancy rates in the nation, reflecting economic challenges. Morgantown (WVU) is the strongest market. Martinsburg (Eastern Panhandle, near DC) has growing commuter demand.'
    },
    uniqueFacts: [
      'Lowest median home prices in the continental U.S.',
      'Mineral rights (coal, gas, oil) commonly severed — critical due diligence on any rural purchase',
      'Attorney closing state — attorneys required for all closings',
      'Eastern Panhandle (Martinsburg) serves as a DC/Northern VA commuter market',
      'Morgantown is stabilized by WVU enrollment and healthcare employment'
    ]
  },

  WI: {
    id: 'WI',
    name: 'Wisconsin',
    capital: 'Madison',
    nickname: 'The Badger State',
    flag: '🧀',
    licensing: {
      preEducationHours: 72,
      examParts: ['National Portion (80 questions)', 'Wisconsin State Portion (40 questions)'],
      passingScore: '75%',
      applicationFee: '$75',
      examFee: '$65',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '18 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '2 years active as salesperson',
        additionalHours: '36 hours broker course',
        note: 'Wisconsin Department of Safety and Professional Services (DSPS) regulates'
      }
    },
    taxes: {
      propertyTaxRate: '1.73% average effective rate',
      transferTax: { state: 'Real Estate Transfer Fee: $3.00 per $1,000 of value' },
      capitalGains: 'Taxed as ordinary income; Wisconsin top rate 7.65%',
      exemptions: [
        'Lottery and Gaming Credit: Annual credit for primary residences ($73–$184 depending on school district)',
        'First Dollar Credit: Available to all property owners; reduces school levy taxes',
        'Manufacturing: Significant property tax reduction for qualifying manufacturing properties'
      ]
    },
    laws: [
      { name: 'Wisconsin Real Estate License Law (Ch. 452)', description: 'Governs all licensing; DSPS is the regulatory body.' },
      { name: 'Condition Report (WB-11)', description: 'Sellers of 1-4 unit residential must complete a Condition Report; buyers have 5 business days to rescind after receipt.' },
      { name: 'Wisconsin Landlord-Tenant Law (Ch. 704)', description: 'Relatively balanced; specific requirements for leases, deposits, and notices.' },
      { name: 'Offer to Purchase', description: 'Wisconsin uses standardized WB (Wisconsin Bureau) offer forms; the Offer to Purchase is the primary contract form.' }
    ],
    contracts: {
      standardForms: 'Wisconsin Bureau (WB) standardized forms — WB-11 Residential Offer to Purchase is the primary form',
      attorneyReview: 'Not required; title companies handle most transactions',
      escrowAgent: 'Title companies',
      closingPractice: 'Title company closings typical',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$280,000 statewide; $350,000+ in Madison metro; $280,000+ in Milwaukee metro',
      appreciation5yr: '~38% (2019–2024)',
      rentVacancyRate: '~6.5% statewide',
      topMarkets: ['Madison', 'Milwaukee', 'Green Bay', 'Appleton', 'Waukesha'],
      insight: 'Madison (UW-Madison, state government) is Wisconsin\'s strongest market with low vacancy and strong demand. Milwaukee has distinct neighborhood quality variation. Lake properties (Door County, Lake Geneva) are premium vacation/second-home markets.'
    },
    uniqueFacts: [
      'Lake Geneva and Door County are premier Midwest vacation/second-home markets',
      'Madison (UW-Madison, Epic Systems) has very tight housing supply',
      'Wisconsin uses standardized WB forms — agents must use these forms',
      'High property tax rates are a significant ongoing cost for investors',
      'Manufacturing property tax credit can significantly reduce costs for industrial investors'
    ]
  },

  WY: {
    id: 'WY',
    name: 'Wyoming',
    capital: 'Cheyenne',
    nickname: 'The Equality State',
    flag: '🦬',
    licensing: {
      preEducationHours: 54,
      examParts: ['National Portion (80 questions)', 'Wyoming State Portion (30 questions)'],
      passingScore: '75%',
      applicationFee: '$300',
      examFee: '$100',
      licenseRenewal: 'Every 2 years',
      continuingEducation: '15 hours every 2 years',
      brokerRequirements: {
        experienceRequired: '2 years active as salesperson',
        additionalHours: 'Broker exam',
        note: 'Wyoming Real Estate Commission (WREC) regulates licensees'
      }
    },
    taxes: {
      propertyTaxRate: '0.61% average effective rate (one of the lowest in U.S.)',
      transferTax: { state: 'NONE — Wyoming has no real estate transfer tax' },
      capitalGains: 'No Wyoming state income tax — capital gains taxed only at federal level',
      exemptions: [
        'Homestead: $20,000 assessed value protection from creditors',
        'Veterans: $3,000 assessed value reduction',
        'Agricultural: Land used for agriculture taxed at 9.5% of fair market value (vs. 11.5% for residential)'
      ]
    },
    laws: [
      { name: 'Wyoming Real Estate License Act', description: 'Governs all licensing; WREC regulates.' },
      { name: 'Seller Disclosure', description: 'Wyoming requires sellers to disclose known material defects.' },
      { name: 'Water Rights', description: 'Wyoming follows prior appropriation doctrine for water — water rights are separate and critical for any property with water use.' },
      { name: 'Landlord-Tenant Law', description: 'Wyoming is very landlord-friendly; expedited eviction process.' }
    ],
    contracts: {
      standardForms: 'Wyoming Association of REALTORS® forms',
      attorneyReview: 'Not required; title companies handle most transactions',
      escrowAgent: 'Title companies',
      closingPractice: 'Title company closings typical',
      dualAgency: 'Legal with disclosure'
    },
    marketStats: {
      medianHomePrice: '$330,000 statewide; $1M+ in Jackson Hole/Teton County',
      appreciation5yr: '~40% statewide; ~60%+ in Jackson Hole',
      rentVacancyRate: '~5.8% statewide',
      topMarkets: ['Cheyenne', 'Casper', 'Jackson Hole', 'Laramie', 'Gillette'],
      insight: 'Wyoming has no income tax, no transfer tax, and very low property taxes — making it attractive for high-net-worth individuals (Jackson Hole is a billionaire enclave). Jackson Hole is among the most expensive markets in the nation due to scarcity and national park adjacency.'
    },
    uniqueFacts: [
      'No state income tax, no transfer tax, very low property taxes — among the most tax-friendly states',
      'Jackson Hole / Teton County is one of the most expensive markets in the U.S. — billionaire enclave',
      'Grand Teton and Yellowstone National Park adjacency drives extreme Jackson Hole premiums',
      'Water rights under prior appropriation doctrine are separate from real property',
      'Wyoming is a premier asset protection and trust jurisdiction — used by wealthy investors nationwide'
    ]
  }
};

export const statesList = [
  { id: 'AL', name: 'Alabama' },
  { id: 'AK', name: 'Alaska' },
  { id: 'AZ', name: 'Arizona' },
  { id: 'AR', name: 'Arkansas' },
  { id: 'CA', name: 'California' },
  { id: 'CO', name: 'Colorado' },
  { id: 'CT', name: 'Connecticut' },
  { id: 'DE', name: 'Delaware' },
  { id: 'FL', name: 'Florida' },
  { id: 'GA', name: 'Georgia' },
  { id: 'HI', name: 'Hawaii' },
  { id: 'ID', name: 'Idaho' },
  { id: 'IL', name: 'Illinois' },
  { id: 'IN', name: 'Indiana' },
  { id: 'IA', name: 'Iowa' },
  { id: 'KS', name: 'Kansas' },
  { id: 'KY', name: 'Kentucky' },
  { id: 'LA', name: 'Louisiana' },
  { id: 'ME', name: 'Maine' },
  { id: 'MD', name: 'Maryland' },
  { id: 'MA', name: 'Massachusetts' },
  { id: 'MI', name: 'Michigan' },
  { id: 'MN', name: 'Minnesota' },
  { id: 'MS', name: 'Mississippi' },
  { id: 'MO', name: 'Missouri' },
  { id: 'MT', name: 'Montana' },
  { id: 'NE', name: 'Nebraska' },
  { id: 'NV', name: 'Nevada' },
  { id: 'NH', name: 'New Hampshire' },
  { id: 'NJ', name: 'New Jersey' },
  { id: 'NM', name: 'New Mexico' },
  { id: 'NY', name: 'New York' },
  { id: 'NC', name: 'North Carolina' },
  { id: 'ND', name: 'North Dakota' },
  { id: 'OH', name: 'Ohio' },
  { id: 'OK', name: 'Oklahoma' },
  { id: 'OR', name: 'Oregon' },
  { id: 'PA', name: 'Pennsylvania' },
  { id: 'RI', name: 'Rhode Island' },
  { id: 'SC', name: 'South Carolina' },
  { id: 'SD', name: 'South Dakota' },
  { id: 'TN', name: 'Tennessee' },
  { id: 'TX', name: 'Texas' },
  { id: 'UT', name: 'Utah' },
  { id: 'VT', name: 'Vermont' },
  { id: 'VA', name: 'Virginia' },
  { id: 'WA', name: 'Washington' },
  { id: 'WV', name: 'West Virginia' },
  { id: 'WI', name: 'Wisconsin' },
  { id: 'WY', name: 'Wyoming' }
];
