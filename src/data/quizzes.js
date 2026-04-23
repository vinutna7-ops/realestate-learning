export const rajivInsults = [
  "Come on Rajiv, even a rookie investor would know that one! 😄",
  "Rajiv... we might need to revisit that lesson. Maybe twice. 😂",
  "Is this your first time hearing about real estate, Rajiv? That's okay, we all start somewhere! 🤔",
  "Rajiv, your realtor license is gonna have to wait just a little longer! 😅",
  "Even the house plants in the listing photos know that answer, Rajiv! 🌿😂",
  "Rajiv, that answer was as off-market as it gets! 😆",
  "Don't worry Rajiv — Rome wasn't built in a day, but it WAS built by people who knew their zoning laws! 😄",
  "Rajiv, I've seen better investment instincts from a Monopoly board! 🎲😂",
  "Rajiv, your future clients might want to double check you know this stuff... 😏",
  "Oh Rajiv. Sweet, loveable Rajiv. Not quite right on that one, buddy! 💙",
  "That answer, Rajiv, would make your managing broker very nervous! 😂",
  "Rajiv! That wasn't even close! But hey, that's what the lessons are for! 🚀"
];

export const getRajivInsult = () => {
  return rajivInsults[Math.floor(Math.random() * rajivInsults.length)];
};

export const quizzes = [
  {
    id: 'fundamentals-quiz',
    moduleId: 'fundamentals',
    title: 'Real Estate Fundamentals Quiz',
    description: 'Test your knowledge of core real estate concepts, market mechanics, and key players.',
    difficulty: 'beginner',
    timeLimit: 600,
    questions: [
      {
        id: 'f1',
        text: 'Which of the following is considered "real property"?',
        options: {
          A: 'A freestanding refrigerator',
          B: 'A built-in dishwasher permanently installed in a kitchen',
          C: 'Your personal furniture inside the home',
          D: 'Your car parked in the garage'
        },
        correct: 'B',
        explanation: 'Real property is land and anything permanently attached to it. A built-in dishwasher that is affixed to the structure is real property. A freestanding refrigerator and personal furniture are personal property because they are movable.'
      },
      {
        id: 'f2',
        text: 'The U.S. real estate market is best described as:',
        options: {
          A: 'A single national market with uniform prices',
          B: 'A centralized exchange like the stock market',
          C: 'A collection of hyper-local markets with different conditions',
          D: 'Primarily driven by national economic trends'
        },
        correct: 'C',
        explanation: 'Real estate is hyper-local. What is happening in Dallas can be completely different from Detroit or San Francisco. National headlines can be very misleading — always research specific local market conditions.'
      },
      {
        id: 'f3',
        text: 'Which phase of the real estate cycle is generally the BEST time to buy investment properties at the lowest prices?',
        options: {
          A: 'Expansion',
          B: 'Hyper-Supply',
          C: 'Recovery',
          D: 'Boom'
        },
        correct: 'C',
        explanation: 'The Recovery phase is when the market has bottomed — vacancies are high, prices are at their lowest, and competition from other buyers is minimal. Smart investors buy during recovery before prices rise in the expansion phase.'
      },
      {
        id: 'f4',
        text: 'A real estate BROKER differs from an agent primarily because a broker:',
        options: {
          A: 'Can represent only buyers, not sellers',
          B: 'Can own a brokerage and supervise other agents',
          C: 'Has a lower level of education requirements',
          D: 'Can only work with commercial properties'
        },
        correct: 'B',
        explanation: 'A broker holds a higher-level license that allows them to own a brokerage and supervise other agents. All real estate agents must work under a supervising broker. Brokers typically have additional education and experience requirements.'
      },
      {
        id: 'f5',
        text: 'When a home inspector is hired during a real estate transaction, who do they primarily work for?',
        options: {
          A: 'The seller',
          B: 'The lender',
          C: 'The buyer',
          D: 'The listing agent'
        },
        correct: 'C',
        explanation: 'Home inspectors are hired and paid by the BUYER. They work for the buyer\'s interests and have no financial stake in whether the deal closes. They provide an independent assessment of the property\'s condition.'
      },
      {
        id: 'f6',
        text: 'Which of the following is NOT a primary driver of housing demand?',
        options: {
          A: 'Job growth and employment rates',
          B: 'Population growth and in-migration',
          C: 'Number of new building permits issued',
          D: 'Interest rate levels'
        },
        correct: 'C',
        explanation: 'Building permits are a SUPPLY driver, not a demand driver. They indicate how much new housing is coming to market. Demand drivers include job growth, population growth, household formation, and interest rates (which affect affordability).'
      },
      {
        id: 'f7',
        text: 'An appraiser is hired during a real estate transaction. Who does the appraiser primarily protect?',
        options: {
          A: 'The buyer',
          B: 'The seller',
          C: 'The lender',
          D: 'The real estate agent'
        },
        correct: 'C',
        explanation: 'The appraiser is hired by the lender (ordered through an AMC) and protects the lender\'s collateral. The appraiser confirms the property is worth at least the loan amount. While buyers pay the appraisal fee, the appraiser\'s primary purpose is protecting the bank.'
      },
      {
        id: 'f8',
        text: 'The term "Days on Market" (DOM) is used to measure:',
        options: {
          A: 'How long you\'ve owned a property',
          B: 'How long a listing has been active before going under contract',
          C: 'The number of days from contract to closing',
          D: 'How many days a property must be listed before receiving offers'
        },
        correct: 'B',
        explanation: 'Days on Market (DOM) measures how long a property has been listed for sale before going under contract. High DOM indicates less demand or overpricing. Low DOM indicates strong demand. It\'s a key metric for understanding current market conditions.'
      },
      {
        id: 'f9',
        text: 'Dual agency in a real estate transaction means:',
        options: {
          A: 'Two agents from different brokerages each representing a party',
          B: 'One agent (or brokerage) representing both buyer and seller in the same transaction',
          C: 'Both agents share the listing commission equally',
          D: 'A buyer uses two different agents simultaneously'
        },
        correct: 'B',
        explanation: 'Dual agency occurs when one agent or brokerage represents both the buyer and seller in the same transaction. This creates a conflict of interest since the agent cannot fully advocate for either side. It is legal in most states but requires written disclosure and consent.'
      },
      {
        id: 'f10',
        text: 'Which of the following is a major advantage of real estate investment compared to other asset classes?',
        options: {
          A: 'Real estate is always guaranteed to appreciate',
          B: 'Real estate is highly liquid and easy to sell quickly',
          C: 'Real estate allows the use of leverage to control large assets with smaller capital',
          D: 'Real estate requires no management or maintenance'
        },
        correct: 'C',
        explanation: 'Leverage is one of real estate\'s most powerful advantages. You can typically control a $400,000 property with $80,000 down (20%), meaning a 10% appreciation creates a 50% return on your investment. Real estate is NOT liquid, is NOT guaranteed to appreciate, and DOES require management.'
      }
    ]
  },

  {
    id: 'buying-quiz',
    moduleId: 'buying-process',
    title: 'The Buying Process Quiz',
    description: 'Test your knowledge of pre-approval, offers, due diligence, and navigating the path to closing.',
    difficulty: 'beginner',
    timeLimit: 600,
    questions: [
      {
        id: 'b1',
        text: 'What is the difference between mortgage pre-qualification and pre-approval?',
        options: {
          A: 'They are essentially the same thing',
          B: 'Pre-qualification involves verified documentation; pre-approval is just an estimate',
          C: 'Pre-approval involves verified documentation; pre-qualification is based on self-reported information',
          D: 'Pre-qualification gives you a higher loan amount'
        },
        correct: 'C',
        explanation: 'Pre-approval requires the lender to actually verify your income, assets, employment, and credit through documentation. Pre-qualification is informal and based on information you report without verification. Sellers take pre-approval letters seriously; pre-qualification means very little in a competitive market.'
      },
      {
        id: 'b2',
        text: 'What is "earnest money" in a real estate transaction?',
        options: {
          A: 'The buyer\'s down payment at closing',
          B: 'A good-faith deposit from buyer to seller held in escrow',
          C: 'The buyer\'s agent commission',
          D: 'A fee paid to the home inspector'
        },
        correct: 'B',
        explanation: 'Earnest money is a good-faith deposit (typically 1-3% of purchase price) that the buyer submits to demonstrate serious intent. It goes into escrow and is applied to the purchase price at closing. If the buyer backs out without a valid contingency, they forfeit the earnest money.'
      },
      {
        id: 'b3',
        text: 'An escalation clause in a real estate offer means:',
        options: {
          A: 'The price automatically rises each year after closing',
          B: 'The buyer\'s offer increases by a set amount above any competing offer, up to a ceiling',
          C: 'The seller must accept the highest offer received',
          D: 'The buyer can increase their offer once during negotiations'
        },
        correct: 'B',
        explanation: 'An escalation clause automatically raises your offer above any legitimate competing offer by a specified amount (e.g., "$2,000 above any competing offer"), up to a maximum price ceiling. It\'s a tool to win competitive bidding situations without blindly overbidding.'
      },
      {
        id: 'b4',
        text: 'During the due diligence period, which specialty inspection is MOST recommended for homes over 30 years old?',
        options: {
          A: 'Pool inspection',
          B: 'Chimney inspection',
          C: 'Sewer scope inspection',
          D: 'Mold inspection'
        },
        correct: 'C',
        explanation: 'A sewer scope (camera inspection of the sewer line) is particularly important for older homes because clay and cast-iron pipes deteriorate and can collapse, crack, or become infiltrated by tree roots. Sewer line replacement can cost $5,000-$20,000+. It\'s cheap insurance at $150-$300.'
      },
      {
        id: 'b5',
        text: 'Which of the following is NOT a standard buyer closing cost?',
        options: {
          A: 'Loan origination fee',
          B: 'Appraisal fee',
          C: 'Real estate agent commission',
          D: 'Title insurance for the lender'
        },
        correct: 'C',
        explanation: 'Real estate agent commissions are typically paid by the SELLER from the sale proceeds — not by the buyer as a closing cost. Buyers pay loan fees, appraisal, title insurance for the lender, recording fees, and prepaid items like property taxes and insurance.'
      },
      {
        id: 'b6',
        text: 'What does DTI stand for, and what does lenders typically use as the maximum DTI for mortgage qualification?',
        options: {
          A: 'Down payment to income ratio; maximum 50%',
          B: 'Debt-to-income ratio; maximum 43-45%',
          C: 'Debt-to-investment ratio; maximum 30%',
          D: 'Dollar transaction index; maximum 60%'
        },
        correct: 'B',
        explanation: 'DTI is Debt-to-Income Ratio — your total monthly debt payments divided by gross monthly income. Most conventional lenders cap DTI at 43-45%. FHA allows up to 57% in some cases. Lower DTI is always better as it indicates less financial stress and more borrowing capacity.'
      },
      {
        id: 'b7',
        text: 'A buyer has an inspection contingency in their contract. After the inspection, they find issues. What is generally the BEST approach to negotiating?',
        options: {
          A: 'Request every single item in the inspection report be repaired',
          B: 'Immediately cancel the contract and find another home',
          C: 'Accept everything as-is to keep the deal moving',
          D: 'Focus on major safety hazards and significant defects; skip cosmetic items'
        },
        correct: 'D',
        explanation: 'Effective inspection negotiation focuses on major items — structural issues, safety hazards, failing mechanical systems. Requesting every minor cosmetic item often creates an adversarial situation, may kill the deal, and is considered inexperienced. Prioritize the big-ticket items that significantly affect value or safety.'
      },
      {
        id: 'b8',
        text: 'In a seller\'s market with multiple offers, which of the following is LEAST effective at winning a bidding war?',
        options: {
          A: 'Offering above list price',
          B: 'Increasing your earnest money deposit',
          C: 'Adding a home sale contingency (your offer is contingent on selling your current home)',
          D: 'Offering a flexible closing date that meets the seller\'s timeline'
        },
        correct: 'C',
        explanation: 'A home sale contingency is extremely unattractive to sellers because it makes your offer dependent on someone ELSE\'s transaction closing. It adds significant uncertainty and is often immediately rejected in competitive markets. In multiple offer situations, sellers want certainty and speed — a sale contingency provides neither.'
      },
      {
        id: 'b9',
        text: 'What is a Title Search designed to uncover?',
        options: {
          A: 'The physical condition of the property',
          B: 'Outstanding liens, ownership disputes, or encumbrances on the property',
          C: 'The buyer\'s creditworthiness',
          D: 'The property\'s zoning classification'
        },
        correct: 'B',
        explanation: 'A title search reviews public records to verify the seller\'s legal right to sell, and uncovers any claims against the property: unpaid property taxes, contractor liens (mechanic\'s liens), judgments against the owner, easements, or disputed ownership. Title insurance then protects against any defects the search missed.'
      },
      {
        id: 'b10',
        text: 'What does it mean when a lender "locks" your mortgage rate?',
        options: {
          A: 'Your loan is guaranteed to be approved',
          B: 'The lender guarantees a specific interest rate for a defined period',
          C: 'You cannot shop other lenders after locking',
          D: 'The rate will decrease if market rates fall'
        },
        correct: 'B',
        explanation: 'A rate lock is the lender\'s guarantee to hold a specific interest rate for a defined period (typically 30-60 days). This protects you from rate increases while your loan processes. If rates fall, you typically can\'t take advantage (unless you have a "float down" option). Lock only after you\'re under contract.'
      }
    ]
  },

  {
    id: 'financing-quiz',
    moduleId: 'financing',
    title: 'Financing & Mortgages Quiz',
    description: 'Master mortgage types, qualifying criteria, loan math, and comparing loan offers.',
    difficulty: 'intermediate',
    timeLimit: 720,
    questions: [
      {
        id: 'fi1',
        text: 'Which mortgage loan program allows eligible veterans to purchase a home with ZERO down payment?',
        options: {
          A: 'FHA Loan',
          B: 'USDA Loan',
          C: 'VA Loan',
          D: 'Conventional Loan'
        },
        correct: 'C',
        explanation: 'VA loans, backed by the Department of Veterans Affairs, allow eligible veterans, active-duty service members, and surviving spouses to purchase homes with no down payment and no PMI. This is widely considered the best mortgage product available for those who qualify.'
      },
      {
        id: 'fi2',
        text: 'What is PMI and when is it typically required?',
        options: {
          A: 'Property Management Insurance; required on all investment properties',
          B: 'Private Mortgage Insurance; required on conventional loans with less than 20% down',
          C: 'Permanent Mortgage Insurance; required for the life of all loans',
          D: 'Property Market Index; a rate adjustment mechanism'
        },
        correct: 'B',
        explanation: 'PMI (Private Mortgage Insurance) protects the lender if you default on a conventional loan. It\'s required when your down payment is less than 20% (loan-to-value > 80%). Once you reach 20% equity (78% LTV), PMI can be cancelled. On FHA loans, the equivalent is MIP, which typically cannot be removed.'
      },
      {
        id: 'fi3',
        text: 'What is the key difference between APR and the mortgage interest rate?',
        options: {
          A: 'APR is always lower than the interest rate',
          B: 'APR includes the interest rate plus lender fees, expressed as a yearly percentage',
          C: 'APR only applies to adjustable-rate mortgages',
          D: 'The interest rate includes all fees; APR is just the base rate'
        },
        correct: 'B',
        explanation: 'APR (Annual Percentage Rate) includes the interest rate PLUS all lender fees (origination, underwriting, discount points, etc.) expressed as a yearly cost. Always compare APR when shopping lenders — a loan with a lower interest rate but high fees can have a higher APR than a higher rate with no fees.'
      },
      {
        id: 'fi4',
        text: 'On a $400,000 30-year mortgage at 7%, approximately how much of the FIRST monthly payment goes toward principal?',
        options: {
          A: 'About half of the payment ($1,330)',
          B: 'About $1,000',
          C: 'Only about $330',
          D: 'About $700'
        },
        correct: 'C',
        explanation: 'In the early stages of amortization, almost all of your payment is interest. Month 1: Payment = ~$2,661; Interest = 7%/12 × $400,000 = ~$2,333; Principal = only ~$328. This is why extra principal payments early in the loan are so powerful — they eliminate years of future interest.'
      },
      {
        id: 'fi5',
        text: 'What does "buying points" mean in mortgage terminology?',
        options: {
          A: 'Accumulating rewards points for mortgage payments',
          B: 'Paying upfront fees (1 point = 1% of loan) to reduce the interest rate',
          C: 'Getting credit for good payment history',
          D: 'A government program to reduce mortgage costs for first-time buyers'
        },
        correct: 'B',
        explanation: 'Discount points are prepaid interest. One point equals 1% of the loan amount. Paying points buys down your interest rate (typically 0.25% per point). Calculate the break-even: if 1 point saves $65/month and costs $4,000, break-even = 61 months. Worthwhile only if you keep the loan longer than the break-even.'
      },
      {
        id: 'fi6',
        text: 'A 5/1 ARM mortgage means:',
        options: {
          A: 'Fixed for 5 months, then adjusts every month',
          B: 'Fixed for 5 years, then adjusts every 1 year',
          C: '5% maximum rate for 1 year',
          D: 'Rate can adjust up to 5% in the first year'
        },
        correct: 'B',
        explanation: 'A 5/1 ARM is fixed for the first 5 years, then adjusts every 1 year based on a market index (plus a margin). ARMs typically start with a lower rate than fixed-rate mortgages. They make sense when you\'ll sell or refinance before the fixed period ends, or when rates are expected to decline.'
      },
      {
        id: 'fi7',
        text: 'A borrower has a DTI of 48% and a credit score of 640. They want a conventional loan. What\'s the most likely outcome?',
        options: {
          A: 'Easy approval with the best rates',
          B: 'Approval but with PMI required',
          C: 'Likely denied for conventional; may qualify for FHA',
          D: 'Automatic approval because their DTI is under 50%'
        },
        correct: 'C',
        explanation: 'Conventional loans typically max DTI at 43-45% and prefer credit scores 620+. A 640 score is marginal for conventional, and 48% DTI exceeds most conventional limits. FHA allows higher DTI ratios (up to 57% in some cases) and has more lenient credit guidelines, making it a better fit for this borrower.'
      },
      {
        id: 'fi8',
        text: 'What is the conforming loan limit and why does it matter?',
        options: {
          A: 'A limit on how much buyers can offer for a home',
          B: 'The maximum loan amount eligible for purchase by Fannie Mae and Freddie Mac',
          C: 'The minimum loan amount most banks will originate',
          D: 'The interest rate maximum set by the federal government'
        },
        correct: 'B',
        explanation: 'The conforming loan limit is the maximum loan amount that Fannie Mae and Freddie Mac will purchase from lenders. In 2024, it\'s $766,550 in most areas. Loans above this limit are "jumbo loans" with stricter requirements and typically higher rates. The limit is higher in designated high-cost areas.'
      },
      {
        id: 'fi9',
        text: 'Which of the following would most INCREASE a mortgage applicant\'s chances of approval?',
        options: {
          A: 'Opening two new credit cards the month before applying',
          B: 'Changing jobs to a higher-paying position two weeks before closing',
          C: 'Paying down credit card balances to reduce utilization before applying',
          D: 'Requesting a credit limit decrease on existing cards'
        },
        correct: 'C',
        explanation: 'Paying down credit card balances reduces credit utilization, which is 30% of your FICO score — directly improving your credit score and thus your rate. Opening new credit adds hard inquiries and new accounts (hurts score). Changing jobs creates income instability that raises red flags for lenders. Decreasing credit limits increases utilization.'
      },
      {
        id: 'fi10',
        text: 'USDA loans are available for:',
        options: {
          A: 'Properties anywhere in the United States',
          B: 'Only properties used for farming',
          C: 'Properties in designated rural/suburban areas meeting USDA eligibility criteria',
          D: 'Only government employees and military personnel'
        },
        correct: 'C',
        explanation: 'USDA loans are available for properties in areas designated as rural or suburban by the USDA (including many suburban areas that most people wouldn\'t consider rural). Income limits also apply based on area median income. The property must be the buyer\'s primary residence, not a farm. Always check the USDA eligibility map for specific addresses.'
      }
    ]
  },

  {
    id: 'credit-rates-quiz',
    moduleId: 'credit-rates',
    title: 'Credit Scores & Interest Rates Quiz',
    description: 'Test your knowledge of FICO scoring, rate mechanics, and their real-world impact on real estate.',
    difficulty: 'beginner',
    timeLimit: 600,
    questions: [
      {
        id: 'cr1',
        text: 'What is the most heavily weighted factor in a FICO credit score?',
        options: {
          A: 'Credit mix (types of accounts)',
          B: 'New credit (recent inquiries)',
          C: 'Payment history',
          D: 'Length of credit history'
        },
        correct: 'C',
        explanation: 'Payment history accounts for 35% of your FICO score — by far the largest factor. A single 30-day late payment can drop your score by 60-110 points. This is why consistently paying bills on time is the most important thing you can do for your credit score.'
      },
      {
        id: 'cr2',
        text: 'A borrower has a $10,000 credit card limit and currently carries a $4,000 balance. Their credit utilization is:',
        options: {
          A: '10%',
          B: '20%',
          C: '40%',
          D: '60%'
        },
        correct: 'C',
        explanation: 'Credit utilization = balance ÷ credit limit = $4,000 ÷ $10,000 = 40%. For best credit scores, aim to keep utilization below 30% on each card, ideally below 10%. High utilization signals financial stress and significantly damages credit scores.'
      },
      {
        id: 'cr3',
        text: 'What is the primary benchmark that 30-year fixed mortgage rates track most closely?',
        options: {
          A: 'The Federal Funds Rate set by the Federal Reserve',
          B: 'The Prime Rate',
          C: 'The 10-year U.S. Treasury yield',
          D: 'LIBOR (London Interbank Offered Rate)'
        },
        correct: 'C',
        explanation: '30-year fixed mortgage rates track the 10-year U.S. Treasury yield, not the Fed Funds Rate directly. The spread between the 10-year Treasury and 30-year mortgage rates is typically 1.5-2%. When the economy is uncertain, investors buy Treasuries, driving yields (and thus mortgage rates) down.'
      },
      {
        id: 'cr4',
        text: 'When the Federal Reserve raises interest rates, what is the most direct impact on home buyers?',
        options: {
          A: 'Home prices immediately drop by the same percentage',
          B: 'Monthly mortgage payments increase, reducing buying power',
          C: 'Property taxes decrease to offset higher borrowing costs',
          D: 'Down payment requirements are reduced'
        },
        correct: 'B',
        explanation: 'When rates rise, monthly payments on the same loan amount increase, which means buyers can afford less home at the same monthly payment. A 1% rate increase eliminates roughly $30,000-$40,000 in buying power at a $2,000/month payment. This directly reduces demand and can cool housing prices.'
      },
      {
        id: 'cr5',
        text: 'You close an old credit card you haven\'t used in years. What will most likely happen to your credit score?',
        options: {
          A: 'Nothing — unused cards have no impact on scores',
          B: 'Score improves because you have fewer open accounts',
          C: 'Score may drop because it reduces available credit and average account age',
          D: 'Score automatically improves after 6 months'
        },
        correct: 'C',
        explanation: 'Closing a credit card hurts your score in two ways: (1) it reduces your total available credit, increasing your overall utilization ratio, and (2) it can lower your average account age, which affects the "length of credit history" factor. Keep old accounts open even if unused (unless there\'s an annual fee you can\'t justify).'
      },
      {
        id: 'cr6',
        text: 'On a $350,000 mortgage, what is the approximate monthly payment difference between a 6.5% rate and a 7.5% rate (30-year fixed)?',
        options: {
          A: 'About $35/month',
          B: 'About $85/month',
          C: 'About $230/month',
          D: 'About $500/month'
        },
        correct: 'C',
        explanation: 'At 6.5%: ~$2,213/month. At 7.5%: ~$2,447/month. Difference = ~$234/month, or about $84,000 over 30 years. This illustrates why even small rate differences matter enormously over the life of a loan — and why improving your credit score before applying for a mortgage is so valuable.'
      },
      {
        id: 'cr7',
        text: 'What FICO score range generally qualifies a borrower for the BEST available mortgage interest rates?',
        options: {
          A: '620-659',
          B: '680-700',
          C: '700-720',
          D: '740 and above'
        },
        correct: 'D',
        explanation: 'A FICO score of 740 and above typically qualifies borrowers for the best available mortgage rates. The difference between 740+ and 620 can be 1.5-2% in interest rate, translating to hundreds of dollars per month in payment difference on a $300,000+ loan.'
      },
      {
        id: 'cr8',
        text: 'Which strategy is most effective for quickly improving a credit score before a mortgage application?',
        options: {
          A: 'Opening several new credit cards to increase available credit',
          B: 'Paying off credit card balances to reduce utilization',
          C: 'Requesting credit limit decreases to show financial discipline',
          D: 'Closing old accounts to simplify your credit profile'
        },
        correct: 'B',
        explanation: 'Paying down credit card balances reduces utilization (30% of FICO score) and can significantly improve scores within 1-2 billing cycles. This is the fastest, most effective strategy. Opening new cards adds inquiries and reduces account age. Closing accounts hurts score. Decreasing limits raises utilization.'
      },
      {
        id: 'cr9',
        text: 'The phrase "Marry the house, date the rate" means:',
        options: {
          A: 'Buy any house available regardless of condition',
          B: 'Buy the right home even if current rates are high; refinance when rates improve',
          C: 'Always wait until rates drop below 5% to buy',
          D: 'Get married before buying a home for better qualification'
        },
        correct: 'B',
        explanation: '"Marry the house, date the rate" is real estate wisdom meaning: commit long-term to the right property (you can always refinance the rate later), but don\'t be stuck with a bad property just because the rate was low. Rates are temporary; location, layout, and value are permanent.'
      },
      {
        id: 'cr10',
        text: 'How many times per year can you check your own credit report for FREE under federal law?',
        options: {
          A: 'Once per year per bureau (3 bureaus = 3 free reports)',
          B: 'Only once every 2 years',
          C: 'Unlimited, as self-checks are soft inquiries',
          D: 'Only once in a lifetime'
        },
        correct: 'A',
        explanation: 'Under the Fair Credit Reporting Act (FCRA), you are entitled to one free credit report per year from each of the three major bureaus (Equifax, Experian, TransUnion) at AnnualCreditReport.com — that\'s 3 free reports per year. During COVID, all three offered weekly free reports; some of these policies have continued. Checking your own credit is always a SOFT inquiry and never hurts your score.'
      }
    ]
  },

  {
    id: 'investing-quiz',
    moduleId: 'investing',
    title: 'Real Estate Investing Quiz',
    description: 'Advanced questions on investment strategies, deal analysis, BRRRR, and building a portfolio.',
    difficulty: 'advanced',
    timeLimit: 720,
    questions: [
      {
        id: 'inv1',
        text: 'A property generates $24,000 in annual gross rent. With a 5% vacancy allowance and $9,000 in annual operating expenses, what is the NOI?',
        options: {
          A: '$15,000',
          B: '$13,800',
          C: '$14,200',
          D: '$13,600'
        },
        correct: 'B',
        explanation: 'NOI = Gross Rent – Vacancy – Operating Expenses. $24,000 – ($24,000 × 5%) – $9,000 = $24,000 – $1,200 – $9,000 = $13,800. Remember: NOI does NOT include mortgage payments (debt service). It\'s the income before financing costs.'
      },
      {
        id: 'inv2',
        text: 'Using the 70% rule for fix and flip, if a property\'s ARV is $300,000 and estimated repair costs are $40,000, what is the Maximum Allowable Offer (MAO)?',
        options: {
          A: '$175,000',
          B: '$170,000',
          C: '$210,000',
          D: '$200,000'
        },
        correct: 'B',
        explanation: 'MAO = (ARV × 70%) – Repair Costs = ($300,000 × 70%) – $40,000 = $210,000 – $40,000 = $170,000. The 70% rule reserves 30% of ARV for profit, holding costs, and contingencies. If you can\'t acquire the property at or below $170,000, the deal doesn\'t work as a flip.'
      },
      {
        id: 'inv3',
        text: 'In the BRRRR strategy, what is the primary purpose of the "Refinance" step?',
        options: {
          A: 'Getting a lower interest rate on the acquisition loan',
          B: 'Pulling out equity to recover invested capital and fund the next purchase',
          C: 'Switching from a fixed-rate to adjustable-rate mortgage',
          D: 'Converting the property to a rental'
        },
        correct: 'B',
        explanation: 'In BRRRR, the refinance (typically a cash-out refinance) allows you to pull out equity created through the purchase below market value and the rehabilitation. The goal is to recover most or all of your invested capital while leaving a performing rental in place, then deploy that capital into the next deal.'
      },
      {
        id: 'inv4',
        text: 'A property is purchased for $500,000 and generates an NOI of $35,000. What is the cap rate?',
        options: {
          A: '6.5%',
          B: '7.0%',
          C: '5.5%',
          D: '7.5%'
        },
        correct: 'B',
        explanation: 'Cap Rate = NOI ÷ Purchase Price = $35,000 ÷ $500,000 = 0.07 = 7.0%. Cap rates are the universal language of commercial real estate — they allow apples-to-apples comparison of investment properties regardless of financing structure. The cap rate tells you the unlevered yield.'
      },
      {
        id: 'inv5',
        text: 'What is "house hacking"?',
        options: {
          A: 'Using software to find off-market properties before they list',
          B: 'Living in one unit of a multi-family property while renting out the other units',
          C: 'Flipping homes extremely quickly for small profits',
          D: 'Converting a single-family home into multiple rental units'
        },
        correct: 'B',
        explanation: 'House hacking means living in one unit of a multi-family property (duplex, triplex, fourplex) while renting out the others. The rental income offsets or eliminates your housing cost. It\'s often cited as the fastest path to real estate wealth because you can use owner-occupied financing (lower down payment, better rates) while generating rental income.'
      },
      {
        id: 'inv6',
        text: 'An investor purchases a rental property for $200,000 (land = $50,000; building = $150,000). What is the annual depreciation deduction for this residential rental?',
        options: {
          A: '$5,455',
          B: '$7,273',
          C: '$3,846',
          D: '$5,128'
        },
        correct: 'A',
        explanation: 'Residential rental properties depreciate over 27.5 years. Annual depreciation = Building Value ÷ 27.5 = $150,000 ÷ 27.5 = $5,455. Land is NOT depreciated. This $5,455 annual paper deduction offsets rental income for tax purposes — even if the property is cash-flow positive, you may show a tax loss.'
      },
      {
        id: 'inv7',
        text: 'What is the primary benefit of a 1031 Exchange?',
        options: {
          A: 'Eliminating all capital gains taxes permanently',
          B: 'Deferring capital gains taxes by rolling sale proceeds into a like-kind replacement property',
          C: 'Getting a 1% reduction in mortgage rate',
          D: 'Avoiding transfer taxes when selling investment property'
        },
        correct: 'B',
        explanation: 'A 1031 exchange defers (not eliminates) capital gains taxes when you sell one investment property and buy another "like-kind" property. You must identify a replacement within 45 days and close within 180 days. By doing successive 1031 exchanges, you can defer taxes indefinitely — and at death, heirs receive a stepped-up basis that can eliminate the deferred gain entirely.'
      },
      {
        id: 'inv8',
        text: 'An investor buys a duplex for $300,000, puts $60,000 down, and the property generates $500/month net cash flow. What is the cash-on-cash return?',
        options: {
          A: '8%',
          B: '10%',
          C: '12%',
          D: '15%'
        },
        correct: 'B',
        explanation: 'Cash-on-Cash Return = Annual Cash Flow ÷ Total Cash Invested. Annual cash flow = $500 × 12 = $6,000. Total cash invested = $60,000 (down payment + closing costs, though here we only have the down payment figure). $6,000 ÷ $60,000 = 10%. CoC return measures the actual cash yield on your invested capital, ignoring appreciation and loan paydown.'
      },
      {
        id: 'inv9',
        text: 'Wholesaling real estate requires which of the following to generate income?',
        options: {
          A: 'Owning the property outright before selling it',
          B: 'A licensed general contractor\'s expertise',
          C: 'Getting a property under contract and assigning that contract to another buyer for a fee',
          D: 'A large amount of capital to fund purchases'
        },
        correct: 'C',
        explanation: 'Wholesalers never actually purchase or own the property. They get a property under contract from a motivated seller at a below-market price, then assign (sell) that contract to an investor for an "assignment fee." Capital requirements are minimal (just earnest money), making it an accessible entry point — though it requires strong marketing, deal-finding skills, and an investor network.'
      },
      {
        id: 'inv10',
        text: 'REITs (Real Estate Investment Trusts) are legally required to distribute what percentage of taxable income to shareholders as dividends?',
        options: {
          A: '50%',
          B: '75%',
          C: '90%',
          D: '100%'
        },
        correct: 'C',
        explanation: 'REITs are legally required to distribute at least 90% of their taxable income as dividends to maintain their tax-advantaged REIT status. This is why REITs typically have higher dividend yields than regular stocks. In exchange for this distribution requirement, REITs pay no corporate income tax on distributed income.'
      }
    ]
  },

  {
    id: 'taxes-legal-quiz',
    moduleId: 'taxes-legal',
    title: 'Taxes & Legal Quiz',
    description: 'Advanced questions on depreciation, 1031 exchanges, entity structures, and capital gains.',
    difficulty: 'advanced',
    timeLimit: 720,
    questions: [
      {
        id: 'tl1',
        text: 'A married couple has lived in their primary residence for 3 years and sells it for a $400,000 gain. How much is subject to federal capital gains tax?',
        options: {
          A: '$400,000 (entire gain is taxable)',
          B: '$150,000 (gain above the $250,000 single-filer exclusion)',
          C: '$0 (entire gain is excluded under the primary residence exclusion)',
          D: '$100,000 (gain above the $300,000 married exclusion)'
        },
        correct: 'C',
        explanation: 'Married couples filing jointly can exclude up to $500,000 in capital gains on the sale of a primary residence (single filers: $250,000). They must have lived in the home for 2 of the last 5 years. Their $400,000 gain is below the $500,000 exclusion, so $0 is subject to federal capital gains tax.'
      },
      {
        id: 'tl2',
        text: 'A commercial property depreciates over how many years under IRS rules?',
        options: {
          A: '15 years',
          B: '27.5 years',
          C: '39 years',
          D: '50 years'
        },
        correct: 'C',
        explanation: 'Commercial (non-residential) real property depreciates over 39 years under IRS rules. Residential rental property depreciates over 27.5 years. This shorter depreciation period is one of the tax advantages of residential rental investing versus commercial.'
      },
      {
        id: 'tl3',
        text: 'In a 1031 exchange, the replacement property must be identified within how many days of the sale?',
        options: {
          A: '30 days',
          B: '45 days',
          C: '60 days',
          D: '90 days'
        },
        correct: 'B',
        explanation: 'The 1031 exchange rules are strict: the replacement property must be identified within 45 days of closing the relinquished (sold) property. The exchange must be fully completed (closing on replacement) within 180 days. These deadlines are absolute — missing them destroys the exchange and triggers capital gains taxes.'
      },
      {
        id: 'tl4',
        text: 'What is "stepped-up basis" and how does it benefit heirs who inherit real estate?',
        options: {
          A: 'The basis is reduced at inheritance, creating a larger taxable gain when sold',
          B: 'The basis is reset to fair market value at the date of death, potentially eliminating deferred gains',
          C: 'The basis increases by 5% per year during ownership',
          D: 'The basis is transferred unchanged from the deceased to the heir'
        },
        correct: 'B',
        explanation: 'When someone dies, heirs inherit the property\'s tax basis "stepped up" to the fair market value at date of death. This can eliminate decades of deferred capital gains. Example: Grandparent bought property for $100,000, now worth $1,000,000. If sold during life: $900,000 taxable gain. Inherited by heir: their basis is $1,000,000 — zero gain if sold immediately.'
      },
      {
        id: 'tl5',
        text: 'An LLC is the most popular legal structure for real estate investors primarily because:',
        options: {
          A: 'It eliminates all property taxes',
          B: 'It provides liability protection and pass-through taxation',
          C: 'It allows investors to avoid mortgage documentation',
          D: 'It guarantees lower insurance premiums'
        },
        correct: 'B',
        explanation: 'LLCs are popular for real estate because they combine liability protection (your personal assets are protected from lawsuits related to the property) with pass-through taxation (profits and losses flow to your personal tax return, avoiding corporate double-taxation). They\'re flexible, relatively inexpensive to form and maintain, and widely recognized.'
      }
    ]
  },

  {
    id: 'ethics-quiz',
    moduleId: 'ethics',
    title: 'Ethics & Fair Housing Quiz',
    description: 'Test your knowledge of the Fair Housing Act, fiduciary duties, and professional ethics.',
    difficulty: 'intermediate',
    timeLimit: 600,
    questions: [
      {
        id: 'e1',
        text: 'Which of the following is a protected class under the federal Fair Housing Act?',
        options: {
          A: 'Income level',
          B: 'Age',
          C: 'Familial status (families with children under 18)',
          D: 'Occupation'
        },
        correct: 'C',
        explanation: 'The seven federal protected classes under the Fair Housing Act are: Race, Color, National Origin, Religion, Sex, Familial Status (families with children under 18, pregnant women), and Disability. Age and income level are NOT federal protected classes (though some states and municipalities add additional protected classes).'
      },
      {
        id: 'e2',
        text: 'An agent directing a buyer away from a neighborhood based on the racial composition of that neighborhood is committing:',
        options: {
          A: 'Blockbusting',
          B: 'Steering',
          C: 'Redlining',
          D: 'Churning'
        },
        correct: 'B',
        explanation: 'Steering is the illegal practice of directing buyers toward or away from neighborhoods based on protected class characteristics (race, religion, national origin, etc.). It is a Fair Housing violation even if the buyer did not explicitly object. Agents must let buyers choose their own neighborhoods based on their own criteria.'
      },
      {
        id: 'e3',
        text: 'A real estate agent\'s fiduciary duty of CONFIDENTIALITY means:',
        options: {
          A: 'Keeping the listing price confidential from buyers',
          B: 'Not sharing client information that could harm their negotiating position, even after the transaction ends',
          C: 'Keeping all property defects confidential from buyers',
          D: 'Maintaining the confidentiality of all MLS listing information'
        },
        correct: 'B',
        explanation: 'The fiduciary duty of confidentiality means agents must protect information that could harm their client\'s negotiating position — such as their maximum budget, motivation to sell quickly, or bottom-line price. Importantly, this duty continues AFTER the transaction closes. However, it does NOT allow concealing material defects from buyers.'
      },
      {
        id: 'e4',
        text: 'A buyer\'s agent learns during due diligence that the property has a significant foundation issue the seller didn\'t disclose. The agent\'s duty is to:',
        options: {
          A: 'Keep it confidential to keep the deal together',
          B: 'Tell only the seller\'s agent, not the buyer',
          C: 'Immediately disclose this material fact to their buyer client',
          D: 'Wait until after closing to mention it'
        },
        correct: 'C',
        explanation: 'The fiduciary duty of disclosure requires an agent to promptly share all material information with their client. A significant foundation issue is clearly material — it affects value and safety. The buyer\'s agent must immediately inform their client. Concealing material facts is a violation of fiduciary duty, license law, and potentially fraud.'
      },
      {
        id: 'e5',
        text: 'The NAR Code of Ethics requires REALTORS® to complete ethics training:',
        options: {
          A: 'Once, upon joining NAR',
          B: 'Every year',
          C: 'Every 3 years',
          D: 'Only when ethics complaints are filed against them'
        },
        correct: 'C',
        explanation: 'NAR requires all REALTORS® to complete a minimum of 2.5 hours of ethics training every 3-year cycle. This is in addition to whatever continuing education the state requires. The current cycle runs 2022-2024. Failure to complete ethics training results in loss of REALTOR® membership.'
      }
    ]
  },

  {
    id: 'licensing-quiz',
    moduleId: 'licensing',
    title: 'Licensing Requirements Quiz',
    description: 'State licensing rules, exam requirements, and professional obligations.',
    difficulty: 'intermediate',
    timeLimit: 600,
    questions: [
      {
        id: 'lic1',
        text: 'In most states, a new real estate salesperson must:',
        options: {
          A: 'Work independently from day one',
          B: 'Affiliate with a supervising broker before practicing',
          C: 'Complete 2 years of on-the-job training before receiving a license',
          D: 'Have a minimum of $100,000 in net worth'
        },
        correct: 'B',
        explanation: 'In all states, newly licensed salespersons must work under the supervision of a licensed real estate broker. Agents cannot practice independently. The broker provides oversight, training, systems, and professional guidance. Choosing your first broker — particularly one with strong training — is one of the most important early career decisions.'
      },
      {
        id: 'lic2',
        text: 'Which state requires the MOST pre-licensing education hours before a salesperson can take the exam?',
        options: {
          A: 'California (135 hours)',
          B: 'New York (77 hours)',
          C: 'Texas (180 hours)',
          D: 'Florida (63 hours)'
        },
        correct: 'C',
        explanation: 'Texas requires 180 hours of pre-licensing education — more than any other state in the nation. Florida requires the fewest at 63 hours. The amount of education required generally reflects the state\'s approach to consumer protection and professional standards.'
      },
      {
        id: 'lic3',
        text: 'What does "license reciprocity" between states mean?',
        options: {
          A: 'You must pay double licensing fees in both states',
          B: 'An agreement allowing you to get a license in one state based on your existing license in another (with conditions)',
          C: 'Automatically being licensed in all states after passing one exam',
          D: 'The ability to work in another state without any license at all'
        },
        correct: 'B',
        explanation: 'License reciprocity (or portability) is an agreement between states that allows someone licensed in one state to get licensed in another without completing all the standard education/exam requirements. Requirements vary — some states offer full reciprocity, others require a state exam, and some have no reciprocity agreements. Always verify current reciprocity rules with the target state\'s real estate commission.'
      },
      {
        id: 'lic4',
        text: 'The difference between a real estate "salesperson" and a "broker" license primarily involves:',
        options: {
          A: 'Salespersons can only work with buyers; brokers can work with sellers',
          B: 'Brokers can own a brokerage and supervise agents; salespersons must work under a broker',
          C: 'Salespersons earn higher commissions than brokers',
          D: 'Only brokers can list properties on the MLS'
        },
        correct: 'B',
        explanation: 'The key difference is the ability to practice independently and supervise. Brokers can open their own brokerage and supervise other agents. Salespersons must always work under a supervising broker and cannot practice independently. Brokers generally have additional education, experience requirements, and pass a separate, more comprehensive exam.'
      },
      {
        id: 'lic5',
        text: 'If a licensed agent moves to a new state, they must:',
        options: {
          A: 'Continue using their original state license nationwide',
          B: 'Check the new state\'s reciprocity rules and obtain appropriate licensing for that state',
          C: 'Practice without a license for up to 6 months while applying',
          D: 'Take the national exam again but are exempt from state education requirements'
        },
        correct: 'B',
        explanation: 'Real estate licenses are state-issued and state-specific. Moving to a new state requires compliance with that state\'s licensing requirements. Some states have reciprocity agreements allowing expedited licensing; others require completing full education and exam requirements. Never practice real estate in any state without a current, valid license in that state.'
      }
    ]
  },

  // ── BATCH 1 ──────────────────────────────────────────────────────────────

  {
    id: 'property-types-quiz',
    moduleId: 'property-types',
    title: 'Property Types Quiz',
    description: 'Test your knowledge of residential, commercial, and land property classifications.',
    difficulty: 'beginner',
    timeLimit: 600,
    questions: [
      { id: 'pt1', text: 'A duplex is best classified as:', options: { A: 'Commercial property', B: 'Single-family residential', C: 'Multifamily residential', D: 'Mixed-use property' }, correct: 'C', explanation: 'A duplex has two separate dwelling units and is classified as multifamily residential. Single-family refers to one unit on one lot. Multifamily includes duplexes, triplexes, fourplexes, and apartment buildings.' },
      { id: 'pt2', text: 'Which property type is typically assessed using a capitalization rate (cap rate)?', options: { A: 'Single-family home', B: 'Vacant residential lot', C: 'Income-producing commercial property', D: 'Primary residence' }, correct: 'C', explanation: 'Cap rates are used to value income-producing properties by dividing NOI by price. Residential homes are typically valued using the sales comparison approach, not cap rates.' },
      { id: 'pt3', text: 'Raw land differs from improved land in that raw land:', options: { A: 'Has utilities and infrastructure already in place', B: 'Has no improvements, utilities, or infrastructure', C: 'Always has a higher value than improved land', D: 'Is restricted to agricultural use only' }, correct: 'B', explanation: 'Raw land is unimproved — no utilities, roads, or structures. Improved land has infrastructure like roads, sewer, water, and electricity. Raw land generally requires significantly more development cost before it can be built on.' },
      { id: 'pt4', text: 'A triple net (NNN) lease is most commonly used in which property type?', options: { A: 'Residential single-family', B: 'Multifamily apartment buildings', C: 'Commercial retail and industrial properties', D: 'Vacant land' }, correct: 'C', explanation: 'NNN leases are standard in commercial real estate — retail, industrial, and office. The tenant pays rent plus property taxes, insurance, and maintenance costs. This shifts operating expense risk from landlord to tenant.' },
      { id: 'pt5', text: 'Which of the following is considered "special purpose" real estate?', options: { A: 'Office building', B: 'Strip mall', C: 'Hospital or school', D: 'Apartment complex' }, correct: 'C', explanation: 'Special purpose properties are designed for a specific use and have limited alternative uses — hospitals, schools, churches, gas stations, and self-storage facilities. They are harder to value because comparable sales are scarce.' },
      { id: 'pt6', text: 'A mixed-use development most commonly combines:', options: { A: 'Only office and industrial uses', B: 'Residential units with retail or commercial space in the same building or area', C: 'Single-family homes with manufactured housing', D: 'Agricultural land with residential zoning' }, correct: 'B', explanation: 'Mixed-use developments combine residential living with retail, restaurant, office, or commercial space. Examples include live-work buildings, urban transit-oriented developments, and main street districts with apartments above retail.' }
    ]
  },

  {
    id: 'terminology-quiz',
    moduleId: 'terminology',
    title: 'Real Estate Terminology Quiz',
    description: 'Know the vocabulary agents, investors, and lenders use every day.',
    difficulty: 'beginner',
    timeLimit: 600,
    questions: [
      { id: 'term1', text: 'What does "encumbrance" mean in real estate?', options: { A: 'A type of property tax', B: 'Any claim, lien, or liability attached to a property that may reduce its value or restrict transfer', C: 'A disclosure required at closing', D: 'The process of removing a boundary dispute' }, correct: 'B', explanation: 'An encumbrance is anything that affects or limits the owner\'s free use of the property — liens, easements, deed restrictions, and mortgages are all encumbrances. They survive ownership transfer unless specifically released.' },
      { id: 'term2', text: 'An "easement" gives someone the right to:', options: { A: 'Own a strip of your property permanently', B: 'Use a portion of another\'s property for a specific purpose', C: 'Foreclose on your mortgage', D: 'Build any structure they want on your land' }, correct: 'B', explanation: 'An easement is the legal right to use another\'s land for a specific purpose — a utility company running power lines, a neighbor\'s driveway crossing your parcel, or a public path. The property owner retains ownership but cannot block the easement use.' },
      { id: 'term3', text: 'What is "equity" in a real estate context?', options: { A: 'The total purchase price of a property', B: 'The outstanding balance on your mortgage', C: 'The difference between a property\'s market value and the amount owed on it', D: 'The annual property tax bill' }, correct: 'C', explanation: 'Equity = Market Value − Amount Owed. If your home is worth $400,000 and you owe $250,000, you have $150,000 in equity. Equity grows as you pay down the mortgage and as the property appreciates.' },
      { id: 'term4', text: 'The term "contingency" in a purchase contract means:', options: { A: 'The transaction is already finalized', B: 'A condition that must be met for the contract to become binding', C: 'The buyer has waived all inspection rights', D: 'An earnest money penalty clause' }, correct: 'B', explanation: 'Contingencies are conditions that must be satisfied for the deal to proceed. Common contingencies include financing (buyer must get a loan), inspection (buyer must approve the inspection report), and appraisal (property must appraise at contract price). If a contingency isn\'t met, the buyer can typically cancel and recover their earnest money.' },
      { id: 'term5', text: 'What is "amortization" in a mortgage context?', options: { A: 'The process of increasing your monthly payment over time', B: 'The gradual reduction of a loan balance through scheduled payments of principal and interest', C: 'A penalty for paying off your loan early', D: 'The interest-only period of a loan' }, correct: 'B', explanation: 'Amortization is the process of paying down a loan over time through regular payments. In early years, most of the payment goes toward interest. Over time, more goes toward principal. A 30-year fixed mortgage fully amortizes over 360 monthly payments.' },
      { id: 'term6', text: '"Appreciation" in real estate refers to:', options: { A: 'A decrease in property value over time', B: 'Annual property tax adjustments', C: 'An increase in a property\'s value over time', D: 'The depreciation deduction on your tax return' }, correct: 'C', explanation: 'Appreciation is the increase in a property\'s market value over time. It can be natural (driven by market demand) or forced (through renovations and improvements). Long-term appreciation is one of the primary wealth-building mechanisms in real estate.' }
    ]
  },

  {
    id: 'agency-law-quiz',
    moduleId: 'agency-law',
    title: 'Agency Law Quiz',
    description: 'Test your understanding of fiduciary duties, agency relationships, and disclosure requirements.',
    difficulty: 'intermediate',
    timeLimit: 600,
    questions: [
      { id: 'al1', text: 'Which of the following is NOT one of a real estate agent\'s fiduciary duties to their client?', options: { A: 'Loyalty', B: 'Disclosure', C: 'Profit maximization', D: 'Obedience' }, correct: 'C', explanation: 'The fiduciary duties owed to a client are often remembered by the acronym OLDCAR: Obedience, Loyalty, Disclosure, Confidentiality, Accounting, and Reasonable care. Profit maximization is not a duty — the agent must act in the client\'s best interest, not their own.' },
      { id: 'al2', text: 'A buyer\'s agent has a written buyer representation agreement. This creates what type of agency?', options: { A: 'Implied agency', B: 'Express agency', C: 'Ostensible agency', D: 'General agency' }, correct: 'B', explanation: 'Express agency is created by a written or verbal agreement (a contract). A buyer representation agreement is a written contract explicitly creating an agency relationship. Implied agency arises through conduct without a formal agreement.' },
      { id: 'al3', text: 'In a dual agency situation, the agent must:', options: { A: 'Advocate fully for both buyer and seller simultaneously', B: 'Act as a neutral facilitator and cannot advocate for either party\'s financial interest', C: 'Always recommend the buyer accepts the seller\'s asking price', D: 'Refer one party to another agent automatically' }, correct: 'B', explanation: 'In dual agency, one agent represents both buyer and seller. The agent must be neutral and cannot give negotiating advice, price opinions, or advocacy to either side. Both parties must provide written consent. Dual agency is prohibited in a few states.' },
      { id: 'al4', text: 'The duty of "confidentiality" requires the agent to:', options: { A: 'Share all information about the property with the buyer', B: 'Never disclose any information about a client, even after the transaction ends', C: 'Protect client information that could harm their negotiating position, such as their maximum price or motivation to sell quickly', D: 'Keep all known property defects confidential from buyers' }, correct: 'C', explanation: 'Confidentiality means protecting information that could hurt your client\'s bargaining position — their true motivation, financial limits, or timeline. However, confidentiality does NOT allow you to conceal material property defects from a buyer. Disclosure of defects is required regardless.' },
      { id: 'al5', text: 'A listing agent who knows the seller wants to accept any offer above $280,000, and shares this with the buyer, has violated which duty?', options: { A: 'Disclosure', B: 'Loyalty and Confidentiality', C: 'Accounting', D: 'Obedience' }, correct: 'B', explanation: 'Sharing the seller\'s bottom line with a buyer is a clear violation of Loyalty (acting in the client\'s best interest) and Confidentiality (protecting the client\'s negotiating position). This is grounds for disciplinary action and potential loss of license.' },
      { id: 'al6', text: 'What is a "subagent" in real estate?', options: { A: 'An agent who works part-time at two brokerages', B: 'An agent who represents the seller through another brokerage by working with a buyer customer', C: 'A transaction coordinator who assists the primary agent', D: 'An agent with less than one year of experience' }, correct: 'B', explanation: 'Historically, subagents were agents from other brokerages who helped sell a listing while legally working for the seller, not the buyer. Most states have moved away from subagency. Today, agents typically represent buyers as buyer\'s agents rather than as subagents of the seller.' }
    ]
  },

  {
    id: 'contracts-quiz',
    moduleId: 'contracts',
    title: 'Real Estate Contracts Quiz',
    description: 'Essential contract law, offer mechanics, and purchase agreement structure.',
    difficulty: 'intermediate',
    timeLimit: 600,
    questions: [
      { id: 'con1', text: 'For a real estate contract to be legally enforceable, it must contain all of the following EXCEPT:', options: { A: 'Offer and acceptance', B: 'Consideration', C: 'Notarization by a notary public', D: 'Legal purpose and competent parties' }, correct: 'C', explanation: 'The essential elements of a valid contract are: offer and acceptance (mutual consent), consideration (something of value exchanged), legal purpose, and competent parties (legal age, sound mind). Notarization is not required for a valid purchase contract — it may be required for deeds and other recorded documents.' },
      { id: 'con2', text: 'A counteroffer legally:', options: { A: 'Keeps the original offer on the table while adding new terms', B: 'Rejects the original offer and creates a new offer', C: 'Automatically creates a binding contract', D: 'Only changes the price; all other terms remain' }, correct: 'B', explanation: 'A counteroffer is a rejection of the original offer AND a new offer. Once a counteroffer is made, the original offer is dead — the offeror cannot go back and accept the original. This is why buyers sometimes accept quickly before a seller can reconsider.' },
      { id: 'con3', text: 'The "time is of the essence" clause in a contract means:', options: { A: 'Deadlines are suggestions and can be extended informally', B: 'All contract deadlines are strictly enforceable — missing them can void the contract or cause default', C: 'The transaction must close within 30 days', D: 'Only the closing date is a firm deadline' }, correct: 'B', explanation: '"Time is of the essence" makes every deadline in the contract strictly enforceable. If a party misses a deadline (inspection period, loan commitment, closing date), the other party may have the right to declare default and cancel the contract. Always track every contract date carefully.' },
      { id: 'con4', text: 'Earnest money is typically held by:', options: { A: 'The listing agent personally', B: 'The buyer\'s bank account', C: 'An escrow agent, title company, or broker\'s trust account', D: 'The seller until closing' }, correct: 'C', explanation: 'Earnest money must be held in a neutral escrow account — a title company, attorney escrow account, or broker\'s trust account. It cannot be held by either party directly to prevent misappropriation. The disposition of earnest money on cancellation depends on contract terms and state law.' },
      { id: 'con5', text: 'What does "specific performance" mean as a contract remedy?', options: { A: 'A monetary penalty paid by the defaulting party', B: 'A court order requiring the defaulting party to complete the transaction as agreed', C: 'A requirement to renegotiate the contract terms', D: 'The right to recover only attorney fees' }, correct: 'B', explanation: 'Specific performance is a legal remedy that compels the breaching party to actually perform the contract — i.e., sell or buy the property. It is available in real estate because each property is unique (unlike commodities). It is more common when sellers back out, since the buyer wants that specific property.' },
      { id: 'con6', text: 'An "as-is" clause in a purchase contract primarily means:', options: { A: 'The buyer waives their right to a home inspection', B: 'The seller will make all requested repairs', C: 'The seller will not make repairs but the buyer typically retains the right to inspect and cancel based on findings', D: 'The property is exempt from all disclosures' }, correct: 'C', explanation: '"As-is" means the seller won\'t negotiate repairs after the inspection. However, the buyer typically retains the right to inspect and can still cancel if findings are unacceptable — they just can\'t demand fixes. Sellers still have full disclosure obligations. "As-is" does not mean no inspections or no disclosures.' }
    ]
  },

  {
    id: 'contracts-advanced-quiz',
    moduleId: 'contracts-advanced',
    title: 'Advanced Contracts Quiz',
    description: 'Option contracts, land contracts, lease-options, and special contract provisions.',
    difficulty: 'advanced',
    timeLimit: 660,
    questions: [
      { id: 'ca1', text: 'In a land contract (contract for deed), title to the property:', options: { A: 'Transfers to the buyer immediately at signing', B: 'Remains with the seller until the buyer completes all payments', C: 'Is held by a neutral escrow company', D: 'Is split equally between buyer and seller' }, correct: 'B', explanation: 'In a land contract, the seller retains legal title while the buyer receives equitable title and takes possession. Only after all payments are made does the seller transfer the deed. This gives sellers strong protection — if the buyer defaults, the seller may reclaim the property without a full foreclosure in some states.' },
      { id: 'ca2', text: 'An option contract in real estate gives the buyer:', options: { A: 'The obligation to purchase the property within a set period', B: 'The right but not the obligation to purchase at a set price within a set period', C: 'Immediate equitable title to the property', D: 'The right to list the property for sale' }, correct: 'B', explanation: 'An option contract gives the buyer the right — but not the obligation — to purchase at a locked-in price within a specific time. The buyer pays an option fee (consideration). If they exercise the option, they buy. If not, they lose the fee. Sellers cannot sell to anyone else during the option period.' },
      { id: 'ca3', text: 'A lease-option arrangement differs from a lease-purchase in that:', options: { A: 'A lease-option requires the tenant to purchase at the end of the lease', B: 'A lease-option gives the tenant the right but not the obligation to buy; a lease-purchase obligates both parties to complete the sale', C: 'A lease-purchase never includes rent credits', D: 'There is no legal difference between the two' }, correct: 'B', explanation: 'This is a critical distinction. In a lease-option, the tenant has the right to buy — they can walk away. In a lease-purchase, both the tenant and landlord are obligated to complete the sale. Tenants should be very careful signing a lease-purchase since they could be sued for specific performance if they fail to close.' },
      { id: 'ca4', text: 'An escalation clause in a purchase offer means:', options: { A: 'The price automatically decreases if the property doesn\'t appraise', B: 'The buyer agrees to outbid competing offers by a set increment up to a stated maximum price', C: 'The seller can increase the price after acceptance', D: 'The agent\'s commission increases in competitive markets' }, correct: 'B', explanation: 'Escalation clauses are used in competitive markets. Example: "I offer $400,000, and will beat any bona fide offer by $5,000 up to a maximum of $435,000." They allow buyers to compete without blindly overbidding. Sellers must usually provide proof of the competing offer that triggered the escalation.' },
      { id: 'ca5', text: 'A "right of first refusal" (ROFR) clause gives a party the right to:', options: { A: 'Refuse any inspections on the property', B: 'Match any third-party offer before the owner can accept it', C: 'Cancel the contract within 72 hours of signing', D: 'Assign the contract to another buyer without consent' }, correct: 'B', explanation: 'A ROFR gives the holder the right to match (not beat) any bona fide third-party offer. If the owner gets an offer at $350,000, the ROFR holder has the opportunity to buy at that same price. ROFRs are common in commercial leases, partnership agreements, and sometimes in residential purchase contracts.' }
    ]
  },

  {
    id: 'federal-laws-quiz',
    moduleId: 'federal-real-estate-laws',
    title: 'Federal Real Estate Laws Quiz',
    description: 'RESPA, Fair Housing Act, TILA, and other federal regulations shaping real estate practice.',
    difficulty: 'intermediate',
    timeLimit: 660,
    questions: [
      { id: 'fed1', text: 'The Fair Housing Act prohibits discrimination based on which protected classes?', options: { A: 'Race, color, and national origin only', B: 'Race, color, religion, national origin, sex, familial status, and disability', C: 'Age, income, and credit score', D: 'Only race and religion' }, correct: 'B', explanation: 'The federal Fair Housing Act (1968, amended 1988) protects seven classes: race, color, religion, national origin, sex, familial status (families with children under 18), and disability. Many states and localities add additional protected classes such as sexual orientation, marital status, or source of income.' },
      { id: 'fed2', text: 'RESPA (Real Estate Settlement Procedures Act) primarily regulates:', options: { A: 'How agents advertise properties', B: 'Kickbacks, referral fees, and disclosure of closing costs in federally related mortgage transactions', C: 'The interest rate a lender can charge', D: 'Environmental disclosures for commercial property' }, correct: 'B', explanation: 'RESPA prohibits kickbacks and unearned referral fees in connection with federally related mortgage transactions. It requires lenders to provide borrowers with a Loan Estimate and Closing Disclosure so they can compare costs and understand what they\'re paying at closing.' },
      { id: 'fed3', text: 'Under the Americans with Disabilities Act (ADA), which properties are primarily required to be accessible?', options: { A: 'All single-family homes built after 1990', B: 'Public accommodations and commercial facilities', C: 'Any property with more than 2 bedrooms', D: 'Only federally owned buildings' }, correct: 'B', explanation: 'The ADA requires accessibility in places of public accommodation (retail, restaurants, hotels, theaters) and commercial facilities. It does not generally apply to private single-family housing or owner-occupied small rental properties. The Fair Housing Act addresses accessibility requirements for multifamily housing.' },
      { id: 'fed4', text: 'The Dodd-Frank Act\'s Ability-to-Repay rule requires lenders to:', options: { A: 'Approve all loan applications within 30 days', B: 'Verify a borrower\'s ability to repay before issuing a mortgage', C: 'Offer sub-prime loans to all applicants', D: 'Cap interest rates at 5%' }, correct: 'B', explanation: 'The Ability-to-Repay (ATR) rule, created by Dodd-Frank after the 2008 mortgage crisis, requires lenders to make a good-faith assessment that the borrower can actually repay the loan. Qualified Mortgage (QM) loans have specific features (debt-to-income limits, no negative amortization) that provide lenders safe harbor.' },
      { id: 'fed5', text: '"Blockbusting" is the illegal practice of:', options: { A: 'Selling a property below market value', B: 'Inducing owners to sell by suggesting a neighborhood\'s racial composition is changing, in order to profit from resulting panic sales', C: 'Refusing to show homes in certain neighborhoods to minorities', D: 'Setting maximum rents in a rental market' }, correct: 'B', explanation: 'Blockbusting (also called panic peddling) is explicitly prohibited by the Fair Housing Act. It involves inducing homeowners to sell cheaply by exploiting racial fears, then reselling to minority buyers at inflated prices. Redlining — refusing to lend in minority neighborhoods — is a related prohibited practice.' },
      { id: 'fed6', text: 'Which federal disclosure is required for homes built before 1978?', options: { A: 'Mold disclosure form', B: 'Lead-based paint disclosure', C: 'Asbestos clearance certificate', D: 'Radon test results' }, correct: 'B', explanation: 'Federal law (EPA/HUD rule under the Toxic Substances Control Act) requires sellers and landlords of pre-1978 homes to disclose known lead-based paint hazards and provide buyers with the EPA pamphlet "Protect Your Family from Lead in Your Home." Buyers must be given a 10-day period to test for lead.' }
    ]
  },

  {
    id: 'government-powers-quiz',
    moduleId: 'government-powers-zoning',
    title: 'Government Powers & Zoning Quiz',
    description: 'Eminent domain, police power, zoning classifications, and land use regulations.',
    difficulty: 'intermediate',
    timeLimit: 600,
    questions: [
      { id: 'gp1', text: 'Which government power allows the government to take private property for public use?', options: { A: 'Police power', B: 'Taxation', C: 'Eminent domain', D: 'Escheat' }, correct: 'C', explanation: 'Eminent domain is the government\'s right to take private property for public use with just compensation (5th Amendment). The process of exercising eminent domain is called condemnation. The property owner must be paid fair market value. "Just compensation" disputes often lead to litigation.' },
      { id: 'gp2', text: 'A "variance" in zoning law is:', options: { A: 'A blanket change to the zoning map for an entire area', B: 'An exception granted to a specific property allowing deviation from current zoning requirements', C: 'An automatic right of any property owner to build what they want', D: 'A temporary zoning change that expires in one year' }, correct: 'B', explanation: 'A variance is an exception granted to one specific property when strict enforcement of zoning rules would cause unnecessary hardship. The property owner must apply to the zoning board and show hardship. A variance runs with the land and stays with the property even if it changes ownership.' },
      { id: 'gp3', text: 'Police power in real estate allows the government to:', options: { A: 'Search a property without a warrant', B: 'Regulate the use of private property to protect public health, safety, and welfare through zoning and building codes', C: 'Arrest property owners who violate HOA rules', D: 'Take property without compensation' }, correct: 'B', explanation: 'Police power is the government\'s authority to regulate private property to protect the public — through zoning ordinances, building codes, environmental regulations, and land use restrictions. Unlike eminent domain, police power regulation does not require compensation (unless it goes so far as to constitute a "taking").' },
      { id: 'gp4', text: 'Escheat is the government power that allows the state to:', options: { A: 'Force the sale of a property for unpaid taxes', B: 'Take ownership of property when a person dies intestate (without a will) and has no heirs', C: 'Condemn a blighted property', D: 'Set maximum rents in a housing market' }, correct: 'B', explanation: 'Escheat is the right of the government to take title to property when the owner dies without a will and no legal heirs can be located. It prevents property from becoming ownerless. States also use escheat for abandoned bank accounts and unclaimed property.' },
      { id: 'gp5', text: 'A "nonconforming use" in zoning refers to:', options: { A: 'A new development that violates the current zoning code', B: 'A use that legally existed before current zoning regulations and is allowed to continue under the new rules', C: 'Any commercial use in a residential zone', D: 'A variance that was improperly granted' }, correct: 'B', explanation: 'A legal nonconforming use (grandfathered use) is a use that was lawful when it began but no longer conforms to current zoning. It can generally continue but cannot be expanded. If the use is abandoned for a period of time (typically 6–12 months), the nonconforming status is lost.' },
      { id: 'gp6', text: 'Buffer zones in zoning are used to:', options: { A: 'Increase property taxes in transition areas', B: 'Separate incompatible uses such as industrial and residential with a transitional land use', C: 'Create tax-free enterprise zones', D: 'Mark flood plain boundaries' }, correct: 'B', explanation: 'Buffer zones are transitional areas between incompatible land uses — often commercial or light industrial between a factory and a residential neighborhood. They reduce the impact of incompatible uses through physical distance, landscaping, or transitional land uses.' }
    ]
  },

  {
    id: 'legal-descriptions-quiz',
    moduleId: 'legal-descriptions',
    title: 'Legal Descriptions Quiz',
    description: 'Metes and bounds, rectangular survey, lot and block, and property boundary concepts.',
    difficulty: 'intermediate',
    timeLimit: 600,
    questions: [
      { id: 'ld1', text: 'Which legal description method uses a point of beginning, compass directions, and distances to describe a property boundary?', options: { A: 'Lot and block', B: 'Rectangular survey (Government Survey)', C: 'Metes and bounds', D: 'Plat map reference' }, correct: 'C', explanation: 'Metes (distances) and bounds (directions/boundaries) starts at a Point of Beginning (POB) and traces the property perimeter using compass bearings and distances. It is the oldest U.S. method and is used mainly in the original 13 colonies and states that predate the Public Land Survey System.' },
      { id: 'ld2', text: 'In the rectangular survey system, a "township" contains how many square miles?', options: { A: '1 square mile', B: '6 square miles', C: '36 square miles', D: '144 square miles' }, correct: 'C', explanation: 'A township is a 6-mile by 6-mile square = 36 square miles. It is divided into 36 sections, each 1 square mile (640 acres). The rectangular survey system (Public Land Survey System) is used primarily in states west of Ohio.' },
      { id: 'ld3', text: 'One acre equals how many square feet?', options: { A: '5,280 square feet', B: '43,560 square feet', C: '27,878 square feet', D: '10,000 square feet' }, correct: 'B', explanation: 'One acre = 43,560 square feet. This is a critical number for the real estate exam. One square mile = 640 acres. A football field (including end zones) is approximately 1.3 acres.' },
      { id: 'ld4', text: 'The "lot and block" (recorded plat) method is most commonly used for:', options: { A: 'Large rural farms and ranches', B: 'Subdivisions where land has been platted and recorded with a county', C: 'Properties in states west of the Mississippi only', D: 'Describing mineral rights and subsurface interests' }, correct: 'B', explanation: 'Lot and block descriptions reference a recorded subdivision plat map filed with the county recorder. Example: "Lot 12, Block 4, Sunset Hills Subdivision, as recorded in Plat Book 22, Page 15, County Recorder." This is the most common description type for residential properties in modern subdivisions.' },
      { id: 'ld5', text: 'A "datum" in legal descriptions refers to:', options: { A: 'A compass bearing used in metes and bounds', B: 'A reference point or level from which heights or depths are measured', C: 'The county recorder\'s filing number', D: 'A type of survey used only for commercial property' }, correct: 'B', explanation: 'A datum is a reference point for measuring elevations and depths — important for construction, flood maps, and subsurface rights. The most common national datum is sea level, established by the U.S. Geological Survey. It is used when legal descriptions need to address vertical dimensions.' }
    ]
  },

  // ── BATCH 2 ──────────────────────────────────────────────────────────────

  {
    id: 'license-law-quiz',
    moduleId: 'license-law',
    title: 'License Law & Professional Conduct Quiz',
    description: 'Broker supervision, trust accounts, disciplinary actions, and conduct standards.',
    difficulty: 'intermediate',
    timeLimit: 600,
    questions: [
      { id: 'll1', text: 'Commingling in real estate refers to:', options: { A: 'Mixing personal funds with client trust account funds', B: 'Representing both buyer and seller in the same transaction', C: 'Advertising a property on multiple listing platforms', D: 'Combining two properties into a single listing' }, correct: 'A', explanation: 'Commingling is the illegal act of mixing client funds (earnest money, security deposits) with the agent\'s or broker\'s personal or business funds. All client funds must be kept in a separate trust account. Commingling is grounds for license revocation in every state.' },
      { id: 'll2', text: 'A real estate broker who converts client funds to personal use is guilty of:', options: { A: 'Commingling', B: 'Conversion', C: 'Misrepresentation', D: 'Steering' }, correct: 'B', explanation: 'Conversion is the unauthorized use of another person\'s funds or property for personal gain. It is a step beyond commingling — the agent or broker is actually spending the client\'s money. Conversion is a criminal act and results in immediate license revocation and potential prosecution.' },
      { id: 'll3', text: 'The supervising broker is responsible for:', options: { A: 'Only their own transactions', B: 'The actions of all licensed agents operating under their license', C: 'Setting commission rates for the entire MLS', D: 'Providing home warranties to buyers' }, correct: 'B', explanation: 'The supervising (or designated) broker is legally responsible for the professional conduct of all agents in their brokerage. If an agent violates license law, the broker can also face disciplinary action for failure to supervise. This is why choosing a brokerage with strong compliance culture matters.' },
      { id: 'll4', text: 'An agent who tells a buyer a neighborhood is "great for families like yours" when showing only certain areas based on the buyer\'s race is committing:', options: { A: 'Blockbusting', B: 'Steering', C: 'Redlining', D: 'Commingling' }, correct: 'B', explanation: 'Steering is the illegal practice of guiding buyers toward or away from neighborhoods based on protected class characteristics (race, religion, national origin, etc.). It is a Fair Housing violation even if the agent believes they are being helpful. Always let buyers choose which neighborhoods to explore.' },
      { id: 'll5', text: 'Which of the following is a requirement for maintaining an active real estate license in most states?', options: { A: 'Closing at least 5 transactions per year', B: 'Completing continuing education (CE) requirements and paying renewal fees', C: 'Maintaining membership in the NAR', D: 'Passing a background check every year' }, correct: 'B', explanation: 'License renewal requires completing state-mandated continuing education (CE) hours and paying renewal fees. CE topics often include core law updates, ethics, and elective hours. Failing to renew on time results in license lapse. NAR membership is optional, not a license requirement.' }
    ]
  },

  {
    id: 'listing-agreements-quiz',
    moduleId: 'listing-agreements',
    title: 'Listing Agreements Quiz',
    description: 'Types of listing agreements, agent duties, MLS rules, and compensation structures.',
    difficulty: 'intermediate',
    timeLimit: 600,
    questions: [
      { id: 'la1', text: 'In an exclusive right-to-sell listing, the listing broker earns a commission if the property sells:', options: { A: 'Only if the broker personally finds the buyer', B: 'No matter who finds the buyer — even the seller', C: 'Only if the property sells above the listing price', D: 'Only through other MLS brokers' }, correct: 'B', explanation: 'An exclusive right-to-sell listing guarantees the listing broker a commission regardless of who produces the buyer — even if the seller finds their own buyer. This is the most common listing type because it protects the broker\'s investment of time and money in marketing the property.' },
      { id: 'la2', text: 'An exclusive agency listing differs from an exclusive right-to-sell in that:', options: { A: 'There is no difference', B: 'The seller can sell the property themselves without owing the broker a commission', C: 'The broker earns a higher commission', D: 'Multiple brokers share the listing' }, correct: 'B', explanation: 'In an exclusive agency listing, the broker earns a commission if they or another broker finds the buyer — but if the seller personally finds a buyer, no commission is owed. Sellers sometimes prefer this but brokers often refuse or charge more, since they may market a property only to have the seller sell it themselves.' },
      { id: 'la3', text: 'A net listing is one where:', options: { A: 'The commission is a flat fee', B: 'The broker keeps everything above a set price the seller wants to net', C: 'The price is set by the MLS', D: 'The listing is shared between multiple brokers equally' }, correct: 'B', explanation: 'In a net listing, the seller sets a minimum price they want to receive, and the broker keeps everything above that amount as commission. Net listings are illegal in many states because they create a conflict of interest — the broker is incentivized to keep the sale price as low as possible above the minimum.' },
      { id: 'la4', text: 'A listing agreement is a contract between the seller and:', options: { A: 'The listing agent personally', B: 'The buyer', C: 'The brokerage firm', D: 'The MLS' }, correct: 'C', explanation: 'The listing agreement is a contract between the property seller and the BROKERAGE — not the individual agent. The agent signs on behalf of the brokerage. This is why listings belong to the brokerage, not the individual agent. If an agent leaves the brokerage, the listings stay with the brokerage.' },
      { id: 'la5', text: 'What is a "safety clause" (protection period) in a listing agreement?', options: { A: 'A clause requiring the seller to install safety features before listing', B: 'A period after listing expiration during which the broker can still earn a commission if the property sells to a buyer the broker introduced', C: 'A guarantee the property will sell within 90 days', D: 'A clause limiting the seller\'s liability for undisclosed defects' }, correct: 'B', explanation: 'A safety clause (or extender clause) protects the broker after the listing expires. If the property sells to a buyer the broker registered or introduced during the listing period, the broker still earns a commission for a specified time (usually 30–90 days). This prevents sellers from waiting out the listing, then closing without paying commission.' }
    ]
  },

  {
    id: 'property-disclosures-quiz',
    moduleId: 'property-disclosures',
    title: 'Property Disclosures Quiz',
    description: 'Seller disclosure obligations, material facts, and agent disclosure requirements.',
    difficulty: 'intermediate',
    timeLimit: 600,
    questions: [
      { id: 'pd1', text: 'A "material fact" that must be disclosed is best defined as:', options: { A: 'Any fact the seller thinks is interesting about the property', B: 'A fact that would likely influence a reasonable person\'s decision to buy or the price they would pay', C: 'Only structural defects over $10,000 to repair', D: 'Any fact the buyer directly asks about' }, correct: 'B', explanation: 'A material fact is any information that a reasonable buyer would want to know because it could affect their decision to buy or the price they\'d offer. Material facts include structural defects, water damage, past flooding, HOA issues, neighborhood nuisances, and anything else significantly affecting value or desirability.' },
      { id: 'pd2', text: 'In most states, must a seller disclose that a death (non-violent/natural causes) occurred in the home?', options: { A: 'Yes, all deaths must always be disclosed', B: 'No, deaths are never a material fact', C: 'It depends on state law — some states require disclosure of murder/suicide but not natural deaths', D: 'Only if the death occurred within the past 6 months' }, correct: 'C', explanation: 'Disclosure requirements for stigmatized properties (deaths, crimes) vary widely by state. California requires disclosure of deaths within 3 years. Most states require disclosure of violent or criminal deaths (murder, suicide) regardless of timing. Natural deaths generally don\'t require disclosure in most states. Always know your state\'s specific rules.' },
      { id: 'pd3', text: 'The seller\'s agent discovers a hidden leak behind a wall that the seller did not disclose. The agent must:', options: { A: 'Keep it confidential since it is the seller\'s property', B: 'Disclose the known defect to potential buyers', C: 'Only disclose it if the buyer asks specifically about water damage', D: 'Tell the seller and defer the disclosure decision to them' }, correct: 'B', explanation: 'Both sellers AND their agents are required to disclose known material defects. An agent who knowingly conceals a material defect can face license discipline, civil liability, and potential criminal charges for fraud. "I didn\'t tell my client so they couldn\'t tell me" is not a defense — agents must use diligence in their own observations.' },
      { id: 'pd4', text: 'Which federal law requires disclosure of lead-based paint hazards for homes built before 1978?', options: { A: 'RESPA', B: 'The Toxic Substances Control Act (TSCA) / HUD-EPA Lead Disclosure Rule', C: 'The Clean Water Act', D: 'Dodd-Frank Act' }, correct: 'B', explanation: 'The HUD/EPA Lead Disclosure Rule under the Toxic Substances Control Act requires sellers and landlords of pre-1978 properties to disclose any known lead-based paint hazards, provide the EPA lead disclosure pamphlet, and give buyers a 10-day inspection period. Violations carry civil penalties up to $10,000 per violation.' },
      { id: 'pd5', text: 'A seller is NOT required to disclose which of the following in most states?', options: { A: 'A roof that leaks during heavy rain', B: 'Foundation cracks causing structural instability', C: 'The fact that a neighbor is unpleasant to deal with', D: 'A history of flooding in the basement' }, correct: 'C', explanation: 'Sellers are required to disclose material physical defects that affect the property\'s value or safety — leaks, structural issues, flooding history, etc. Personality disputes with neighbors are generally not considered material facts requiring disclosure, though known boundary disputes or easement conflicts would be.' }
    ]
  },

  {
    id: 'property-ownership-quiz',
    moduleId: 'property-ownership-title',
    title: 'Property Ownership & Title Quiz',
    description: 'Forms of ownership, concurrent ownership, title defects, and title insurance.',
    difficulty: 'intermediate',
    timeLimit: 600,
    questions: [
      { id: 'po1', text: 'Joint tenancy differs from tenancy in common primarily because joint tenancy includes:', options: { A: 'Equal ownership shares only', B: 'The right of survivorship — a deceased owner\'s share passes automatically to surviving joint tenants', C: 'The ability to sell without other owners\' consent', D: 'Protection from creditors\' claims' }, correct: 'B', explanation: 'The defining feature of joint tenancy is the right of survivorship. When one joint tenant dies, their interest automatically passes to the surviving joint tenants — outside of probate. Tenancy in common has no survivorship — a deceased owner\'s share passes to their heirs or by their will, not automatically to co-owners.' },
      { id: 'po2', text: 'In a tenancy in common, owners:', options: { A: 'Must hold equal ownership percentages', B: 'Can hold unequal percentages and can sell, will, or transfer their interest independently', C: 'Cannot sell their share without all other owners\' written consent', D: 'Share the right of survivorship equally' }, correct: 'B', explanation: 'Tenancy in common allows unequal ownership (one person can own 60%, another 40%). Each owner can sell, mortgage, or will their interest independently — without the other owners\' consent. This makes it the default form of co-ownership for investment partnerships and inherited property.' },
      { id: 'po3', text: 'A general warranty deed provides the MOST protection to the buyer because:', options: { A: 'It guarantees the property has no liens', B: 'The seller warrants title against defects for the current ownership period only', C: 'The seller warrants title against all defects throughout the entire chain of title, not just their ownership period', D: 'It is automatically insured by a title company' }, correct: 'C', explanation: 'A general warranty deed contains the strongest covenants — the seller (grantor) guarantees the title going back through the entire chain of ownership, not just their own period. If a title defect emerges from a previous owner\'s time, the grantor is responsible. This is the preferred deed type in most residential sales.' },
      { id: 'po4', text: 'A quitclaim deed:', options: { A: 'Provides the same protection as a warranty deed', B: 'Transfers whatever interest the grantor has (which may be nothing) with no warranties whatsoever', C: 'Guarantees title for the current owner\'s period only', D: 'Is only used in foreclosure sales' }, correct: 'B', explanation: 'A quitclaim deed transfers whatever interest (if any) the grantor has — no more, no less — with zero warranties. It is used to clear title defects, add/remove a spouse from title, transfer between family members, and in trust/estate planning. Never accept a quitclaim from a stranger in an arms-length transaction.' },
      { id: 'po5', text: 'Title insurance protects against:', options: { A: 'Future physical damage to the property', B: 'Undiscovered defects in title that existed before the policy date, such as forged deeds, undisclosed heirs, or recording errors', C: 'The property\'s value decreasing after purchase', D: 'Environmental contamination discovered after closing' }, correct: 'B', explanation: 'Title insurance protects against pre-existing title defects — forged signatures in the chain of title, undisclosed liens, errors in public records, undisclosed heirs, or fraud. Owner\'s title insurance (one-time premium) protects the buyer for as long as they own the property. Lender\'s title insurance (required by the lender) protects only the lender.' }
    ]
  },

  {
    id: 'lease-types-quiz',
    moduleId: 'lease-types',
    title: 'Lease Types & Tenancy Quiz',
    description: 'Lease structures, tenancy classifications, landlord-tenant rights, and eviction basics.',
    difficulty: 'beginner',
    timeLimit: 600,
    questions: [
      { id: 'lt1', text: 'A gross lease is one where:', options: { A: 'The tenant pays rent plus all operating expenses', B: 'The landlord pays all operating expenses and the tenant pays a fixed rent', C: 'Rent increases automatically each year by a set percentage', D: 'The tenant is responsible only for property taxes' }, correct: 'B', explanation: 'In a gross lease (common in residential and some office leases), the tenant pays a flat rent and the landlord pays all or most operating expenses — property taxes, insurance, and maintenance. From the tenant\'s perspective, it is simpler and more predictable. From the landlord\'s, expense increases reduce NOI.' },
      { id: 'lt2', text: 'In a triple net (NNN) lease, the tenant pays:', options: { A: 'Only base rent', B: 'Base rent plus property taxes, insurance, and maintenance costs', C: 'Base rent plus utilities only', D: 'A percentage of their gross sales revenue only' }, correct: 'B', explanation: 'NNN leases shift three major operating expenses to the tenant: property taxes (net 1), building insurance (net 2), and maintenance/repairs (net 3). The landlord receives a net rent with minimal expense exposure. NNN leases are the standard in retail, industrial, and free-standing commercial properties.' },
      { id: 'lt3', text: 'A tenancy at will exists when:', options: { A: 'The lease has a fixed end date', B: 'The tenancy can be terminated by either party at any time with proper notice', C: 'The tenant stays past the lease expiration and the landlord accepts rent', D: 'The tenant has no legal right to occupy the property' }, correct: 'B', explanation: 'A tenancy at will has no fixed term and can be ended by either the landlord or tenant with proper notice (often 30 days). It is an informal arrangement — sometimes created by handshake agreement or after a fixed lease expires without renewal. It offers flexibility but less stability for both parties.' },
      { id: 'lt4', text: 'A holdover tenant is one who:', options: { A: 'Leaves before the lease expiration', B: 'Remains in possession after the lease term ends without a new agreement', C: 'Has a co-signer on their lease', D: 'Pays rent in advance for the entire year' }, correct: 'B', explanation: 'A holdover tenant stays in the property after the lease expires. The landlord can choose to treat this as a month-to-month tenancy (if they accept rent) or as an illegal occupancy and pursue eviction. In commercial leases, landlords sometimes charge 150–200% of regular rent for holdover periods to incentivize timely departure.' },
      { id: 'lt5', text: 'The "implied warranty of habitability" requires a landlord to:', options: { A: 'Provide all furnishings and appliances', B: 'Maintain the rental unit in a condition fit for human habitation — working heat, plumbing, and structural safety', C: 'Renovate the unit between every tenancy', D: 'Pay all utility bills for the tenant' }, correct: 'B', explanation: 'The implied warranty of habitability is a legal doctrine that requires landlords to maintain rental units meeting basic living standards — working plumbing, heat, electricity, structurally sound walls and roof, and freedom from vermin infestations. Tenants can withhold rent, repair-and-deduct, or terminate leases in many states if this warranty is breached.' }
    ]
  },

  {
    id: 'selling-process-quiz',
    moduleId: 'selling-process',
    title: 'The Selling Process Quiz',
    description: 'Pricing strategy, listing prep, marketing, negotiating offers, and managing the sale.',
    difficulty: 'beginner',
    timeLimit: 600,
    questions: [
      { id: 'sp1', text: 'A Comparative Market Analysis (CMA) is used to:', options: { A: 'Determine the legal value of a property for tax purposes', B: 'Help a seller price their property by comparing recent sales of similar nearby homes', C: 'Calculate the cost to rebuild a property from scratch', D: 'Measure a buyer\'s maximum mortgage qualification' }, correct: 'B', explanation: 'A CMA (also called a broker price opinion or BPO) is a pricing tool agents use to recommend a listing price by analyzing recently sold comparable properties. It is not the same as an appraisal but serves a similar analytical purpose. The seller agent\'s pricing accuracy directly impacts days on market and final sale price.' },
      { id: 'sp2', text: 'Overpricing a listing typically results in:', options: { A: 'A higher final sale price because buyers will negotiate up', B: 'Faster sale since buyers assume quality correlates with price', C: 'Extended days on market, price reductions, and often a lower final sale price than if priced correctly from the start', D: 'Attracting only cash buyers' }, correct: 'C', explanation: 'Overpriced listings sit on market. As days on market increase, buyers assume something is wrong. Price reductions signal desperation. The final negotiated price is often lower than if the home had been priced correctly from day one. Data consistently shows that homes priced right from the start sell faster and closer to asking price.' },
      { id: 'sp3', text: 'What is the primary purpose of staging a home before listing?', options: { A: 'To conceal known defects from buyers', B: 'To help buyers emotionally connect with the space and visualize living there, which typically increases perceived value', C: 'To meet lender appraisal requirements', D: 'To reduce the agent\'s marketing costs' }, correct: 'B', explanation: 'Staging presents the home in its best light — decluttered, depersonalized, and arranged to highlight space and flow. Studies show staged homes sell faster and for more money. Professional staging creates an emotional response in buyers that empty or overfurnished rooms cannot replicate.' },
      { id: 'sp4', text: 'When a seller receives multiple offers, the listing agent should:', options: { A: 'Automatically accept the highest price offer', B: 'Present all offers to the seller and help them evaluate the complete terms of each offer', C: 'Keep competing offers secret from the seller to avoid confusion', D: 'Counter only the offer from the buyer represented by another agent' }, correct: 'B', explanation: 'The listing agent has a fiduciary duty to present ALL offers to the seller (unless instructed otherwise in writing). The seller evaluates the full package — price, financing, contingencies, closing timeline, earnest money, and buyer qualifications. The strongest offer is rarely always the highest price.' },
      { id: 'sp5', text: 'A seller\'s net proceeds at closing are calculated as:', options: { A: 'Sale price minus only the mortgage payoff', B: 'Sale price minus mortgage payoff, agent commissions, closing costs, taxes, and any seller concessions', C: 'Sale price plus all seller concessions granted', D: 'Sale price minus only the agent commission' }, correct: 'B', explanation: 'Net proceeds = Sale Price − (Mortgage Payoff + Agent Commissions + Closing Costs + Seller Concessions + Unpaid Taxes/HOA + Other Liens). A good listing agent runs a seller net sheet before the listing goes live so the seller has a clear picture of what they will walk away with at various price points.' }
    ]
  },

  {
    id: 'closing-quiz',
    moduleId: 'closing',
    title: 'The Closing Process Quiz',
    description: 'Closing costs, HUD-1/CD, title transfer, prorations, and what to expect at the closing table.',
    difficulty: 'intermediate',
    timeLimit: 600,
    questions: [
      { id: 'cl1', text: 'The Closing Disclosure (CD) must be provided to the buyer at least how many business days before closing?', options: { A: '1 business day', B: '3 business days', C: '7 business days', D: '10 business days' }, correct: 'B', explanation: 'Under TRID (TILA-RESPA Integrated Disclosure) rules, lenders must provide the Closing Disclosure at least 3 business days before closing. This gives buyers time to review and compare final costs to the Loan Estimate. Certain changes (like APR increases over 0.125%) reset the 3-day clock.' },
      { id: 'cl2', text: 'Recording the deed at closing is important because it:', options: { A: 'Triggers the lender to fund the loan', B: 'Provides constructive notice of ownership to the public and establishes priority against future claims', C: 'Is required before the home inspection can occur', D: 'Determines the property\'s assessed value for tax purposes' }, correct: 'B', explanation: 'Recording the deed with the county creates public notice (constructive notice) of the ownership change. Recording establishes priority — "first in time, first in right." If a deed is never recorded, a subsequent buyer who records first may have a stronger claim. Always record deeds promptly.' },
      { id: 'cl3', text: 'Which of the following closing costs is typically paid by the SELLER?', options: { A: 'Loan origination fee', B: 'Appraisal fee', C: 'Real estate agent commissions', D: 'Title insurance (lender\'s policy)' }, correct: 'C', explanation: 'Real estate agent commissions (listing agent + buyer\'s agent) are customarily paid by the seller from the sale proceeds. Buyers typically pay loan origination fees, appraisal fees, and title insurance for the lender\'s policy. All fees are negotiable and vary by market and contract terms.' },
      { id: 'cl4', text: 'Prorations at closing are used to:', options: { A: 'Determine the agent\'s commission percentage', B: 'Fairly divide ongoing expenses (property taxes, HOA dues, rent) between buyer and seller based on the closing date', C: 'Calculate the buyer\'s down payment', D: 'Set the mortgage interest rate' }, correct: 'B', explanation: 'Prorations ensure each party pays only for the time they own the property. If property taxes are paid in arrears and the seller has used 8 months of the tax year, the seller credits the buyer for 8 months of taxes at closing. Prorations are calculated for property taxes, HOA dues, prepaid rent on tenant-occupied properties, and similar items.' },
      { id: 'cl5', text: 'What is "title seasoning" and why do lenders require it?', options: { A: 'The period a title company must hold funds before disbursing', B: 'A minimum period a buyer must own a property before the lender will allow a cash-out refinance or resale — used to prevent mortgage fraud flipping', C: 'The time required for a deed to be legally recognized after recording', D: 'An insurance waiting period before a title policy becomes effective' }, correct: 'B', explanation: 'Title seasoning (or ownership seasoning) is a lender\'s requirement that a borrower own the property for a minimum period (often 90 days to 1 year) before refinancing with cash-out or reselling to a buyer using certain loan types. It prevents fraudulent property flipping schemes where properties are artificially inflated and immediately sold.' }
    ]
  },

  // ── BATCH 3 ──────────────────────────────────────────────────────────────

  {
    id: 'negotiation-quiz',
    moduleId: 'negotiation',
    title: 'Negotiation Mastery Quiz',
    description: 'Negotiation strategy, tactics, counteroffers, and closing the deal.',
    difficulty: 'intermediate',
    timeLimit: 600,
    questions: [
      { id: 'neg1', text: 'The concept of BATNA in negotiation stands for:', options: { A: 'Best Adjusted Terms Negotiated by Agent', B: 'Best Alternative To a Negotiated Agreement', C: 'Buyer\'s Accepted Terms and Net Amount', D: 'Broker\'s Authority To Negotiate Agreement' }, correct: 'B', explanation: 'BATNA is the strongest negotiation concept to understand. Your BATNA is what you\'ll do if the current negotiation fails. The stronger your BATNA (more alternatives), the more negotiating power you have. The weaker your BATNA (need this deal desperately), the less leverage you have.' },
      { id: 'neg2', text: 'Anchoring in negotiation refers to:', options: { A: 'Requiring a large earnest money deposit', B: 'Setting an initial number that influences the entire negotiation range', C: 'Insisting all negotiations happen in writing', D: 'Tying the deal to current interest rate conditions' }, correct: 'B', explanation: 'Anchoring is a cognitive bias where the first number stated strongly influences the final outcome. Whoever names a price first sets the anchor. In real estate, the listing price is the seller\'s anchor. An aggressive opening offer from the buyer shifts the anchor lower. Understanding anchoring helps agents advise clients on offer strategy.' },
      { id: 'neg3', text: 'When a buyer is in a multiple offer situation, which is generally the MOST effective strategy?', options: { A: 'Always submit the lowest offer and negotiate up', B: 'Submit a clean, strong offer with minimal contingencies and a compelling personal letter', C: 'Wait until other offers expire before submitting', D: 'Always match the listing price exactly' }, correct: 'B', explanation: 'In a competitive situation, a clean offer (fewer contingencies, strong earnest money, flexible closing) is often more compelling than a slightly higher price with many conditions. Sellers want certainty. Removing unnecessary contingencies, using an escalation clause, and shortening timelines communicates seriousness.' },
      { id: 'neg4', text: 'The "feel-felt-found" technique in real estate negotiations is used to:', options: { A: 'Describe the physical condition of the property', B: 'Empathize with objections and redirect with a positive outcome others have experienced', C: 'Calculate the emotional value premium of a property', D: 'Negotiate repair credits after an inspection' }, correct: 'B', explanation: '"I understand how you feel. Others have felt the same way. But what they found was..." This technique validates the other party\'s concern (feel), normalizes it (felt), and redirects to a positive outcome (found). It defuses emotional resistance without dismissing the concern.' },
      { id: 'neg5', text: 'In a buyer\'s market, which negotiating position does the buyer typically hold?', options: { A: 'Weak — sellers have all the leverage', B: 'Strong — more inventory means sellers compete for buyers and buyers can negotiate better terms', C: 'Neutral — neither side has an advantage in any market', D: 'Irrelevant — prices are always set by the MLS' }, correct: 'B', explanation: 'In a buyer\'s market, supply exceeds demand. Sellers compete for fewer buyers. Buyers can negotiate price reductions, seller concessions (closing cost credits, repair allowances), and favorable contract terms. Understanding market conditions is the foundation of negotiation strategy.' }
    ]
  },

  {
    id: 'transfer-alienation-quiz',
    moduleId: 'transfer-alienation',
    title: 'Transfer of Property Quiz',
    description: 'Voluntary and involuntary transfer, deeds, wills, foreclosure, and adverse possession.',
    difficulty: 'intermediate',
    timeLimit: 600,
    questions: [
      { id: 'ta1', text: 'Adverse possession allows someone to gain title to land by:', options: { A: 'Paying all back taxes on an abandoned property', B: 'Openly, continuously, and exclusively using another\'s land for a statutory period without the owner\'s permission', C: 'Recording a quitclaim deed with the county', D: 'Building a structure on vacant land' }, correct: 'B', explanation: 'Adverse possession (squatter\'s rights) requires the use to be OCHA: Open (visible), Continuous, Hostile (without owner\'s permission), and Actual possession for the statutory period (varies by state, typically 5–20 years). After the period, the possessor can file to quiet title. This is why landowners should post "No Trespassing" signs and periodically check their property.' },
      { id: 'ta2', text: 'A person who dies without a will is said to die:', options: { A: 'In trust', B: 'Intestate', C: 'In escrow', D: 'In fee simple' }, correct: 'B', explanation: 'Dying intestate means dying without a valid will. The estate passes according to the state\'s intestate succession laws, which typically favor a spouse, then children, then more distant relatives. If no heirs can be found, the property escheats to the state.' },
      { id: 'ta3', text: 'In a judicial foreclosure, the lender must:', options: { A: 'Send one written notice to the borrower and then seize the property', B: 'File a lawsuit, get a court judgment, and then sell the property through a court-supervised auction', C: 'Wait 5 years before initiating foreclosure proceedings', D: 'Allow the borrower to pay off the debt with cryptocurrency' }, correct: 'B', explanation: 'In judicial foreclosure states, lenders must go through the court system. This protects borrowers with more process but is slower and more expensive for lenders. Non-judicial foreclosure (power of sale) states allow lenders to foreclose without a court case using a trustee, which is faster.' },
      { id: 'ta4', text: 'A deed in lieu of foreclosure means the borrower:', options: { A: 'Files for bankruptcy to stop the foreclosure', B: 'Voluntarily transfers the deed to the lender to avoid the foreclosure process', C: 'Refinances the property to pay off the defaulted loan', D: 'Sells the home at auction before the lender can foreclose' }, correct: 'B', explanation: 'In a deed in lieu of foreclosure, the borrower voluntarily deeds the property to the lender in exchange for release from the mortgage debt, avoiding the formal foreclosure process. It is faster, less damaging to credit than a full foreclosure, and saves both parties time and legal costs. Lenders must agree to this arrangement.' },
      { id: 'ta5', text: 'The right of redemption allows a defaulting borrower to:', options: { A: 'Negotiate a lower interest rate after missing payments', B: 'Reclaim the property by paying the full debt owed, plus costs, within a statutory period', C: 'Convert the mortgage to a lease', D: 'File a lien against the lender' }, correct: 'B', explanation: 'The right of redemption lets a borrower reclaim their property by paying the full foreclosure judgment amount — typically within a period set by state law (can be before or after the foreclosure sale, depending on the state). Equitable redemption occurs before sale; statutory redemption occurs after. The redemption period discourages investors from bidding at foreclosure auctions in some states.' }
    ]
  },

  {
    id: 'prorations-math-quiz',
    moduleId: 'prorations-closing-math',
    title: 'Prorations & Closing Math Quiz',
    description: 'Calculate prorations, closing costs, and key real estate math at settlement.',
    difficulty: 'intermediate',
    timeLimit: 720,
    questions: [
      { id: 'pm1', text: 'A property sells on July 1. Annual property taxes are $3,600 paid in arrears. The seller owes the buyer a proration for how much? (assume 30-day months / 360-day year)', options: { A: '$1,800', B: '$1,500', C: '$2,100', D: '$300' }, correct: 'A', explanation: 'Using a 360-day banker\'s year: $3,600 ÷ 360 = $10/day. The seller owns the property from Jan 1 through June 30 = 180 days. 180 × $10 = $1,800 credit to the buyer. The seller is responsible for taxes during their ownership period.' },
      { id: 'pm2', text: 'A buyer obtains a $200,000 mortgage at 6% interest. What is the daily interest charge for prepaid interest at closing?', options: { A: '$12,000', B: '$1,000', C: '$32.88', D: '$16.44' }, correct: 'C', explanation: '$200,000 × 6% = $12,000 annual interest. $12,000 ÷ 365 = $32.88 per day. At closing, buyers typically prepay interest from the closing date through the end of the month. If they close on the 15th, they\'d prepay 16 days × $32.88 = $526.08.' },
      { id: 'pm3', text: 'The seller\'s net commission on a $350,000 sale at a 5.5% commission rate is:', options: { A: '$19,250', B: '$17,500', C: '$9,625', D: '$330,750' }, correct: 'A', explanation: '$350,000 × 5.5% = $19,250 total commission paid by the seller at closing. This is typically split between listing and buyer\'s brokerages. The seller\'s net proceeds would be the sale price minus this commission and all other closing costs.' },
      { id: 'pm4', text: 'Transfer taxes (doc stamps) in a state are $0.70 per $100 of sale price. On a $275,000 sale, the transfer tax is:', options: { A: '$275', B: '$1,925', C: '$19,250', D: '$192.50' }, correct: 'B', explanation: '$275,000 ÷ $100 = 2,750 units × $0.70 = $1,925. Transfer taxes (documentary stamps, deed stamps) are typically paid by the seller and are based on the sale price. Rates vary significantly by state — always check your state\'s specific rate.' },
      { id: 'pm5', text: 'A loan origination fee of 1 point on a $240,000 mortgage equals:', options: { A: '$2,400', B: '$240', C: '$24,000', D: '$24' }, correct: 'A', explanation: 'One discount point = 1% of the loan amount. $240,000 × 1% = $2,400. Points are paid upfront at closing and can either buy down the interest rate (discount points) or be an origination fee. Each discount point typically reduces the rate by 0.125%–0.25%.' }
    ]
  },

  {
    id: 'real-estate-math-quiz',
    moduleId: 'real-estate-math',
    title: 'Real Estate Math & Financial Analysis Quiz',
    description: 'GRM, cap rates, ROI, cash-on-cash return, and key investment calculations.',
    difficulty: 'advanced',
    timeLimit: 720,
    questions: [
      { id: 'rem1', text: 'A property has a Gross Rent Multiplier (GRM) of 120. Monthly rent is $1,500. What is the estimated property value?', options: { A: '$180,000', B: '$1,800', C: '$18,000', D: '$1,800,000' }, correct: 'A', explanation: 'GRM = Price ÷ Monthly Rent. Solving for price: $1,500 × 120 = $180,000. The GRM is a quick valuation shortcut — it doesn\'t account for expenses, but lets investors quickly screen deals. Lower GRM = better price relative to rent.' },
      { id: 'rem2', text: 'A property generates $42,000 NOI annually and is purchased for $600,000. The cap rate is:', options: { A: '5.0%', B: '7.0%', C: '14.3%', D: '4.2%' }, correct: 'B', explanation: 'Cap Rate = NOI ÷ Property Value. $42,000 ÷ $600,000 = 0.07 = 7.0%. Cap rate measures the return on a property as if purchased with all cash. Higher cap rate = higher return (and typically higher risk). Use cap rates to compare properties in the same market.' },
      { id: 'rem3', text: 'An investor puts $60,000 down on a rental property that generates $6,000 annual cash flow after all expenses and debt service. The cash-on-cash return is:', options: { A: '6%', B: '10%', C: '4%', D: '15%' }, correct: 'B', explanation: 'Cash-on-cash return = Annual Cash Flow ÷ Cash Invested. $6,000 ÷ $60,000 = 10%. Cash-on-cash measures the return on the actual cash you invested (not the total property value), making it the most relevant metric for leveraged real estate investments.' },
      { id: 'rem4', text: 'Debt Service Coverage Ratio (DSCR) of 1.25 means:', options: { A: 'The property is over-leveraged by 25%', B: 'The property\'s NOI is 25% more than the annual mortgage payment', C: 'The loan-to-value ratio is 125%', D: 'The property generates 1.25% return annually' }, correct: 'B', explanation: 'DSCR = NOI ÷ Annual Debt Service. A DSCR of 1.25 means the property generates $1.25 in income for every $1.00 of debt payment — 25% cushion. Most lenders require minimum 1.20–1.25 DSCR. Below 1.0 means the property doesn\'t cover its own debt payments.' },
      { id: 'rem5', text: 'A property has an effective gross income of $80,000, vacancy and credit loss of $4,000, and operating expenses of $28,000. What is the NOI?', options: { A: '$76,000', B: '$48,000', C: '$52,000', D: '$56,000' }, correct: 'B', explanation: 'NOI = Effective Gross Income − Vacancy − Operating Expenses. $80,000 − $4,000 = $76,000 (Effective Gross Income after vacancy) − $28,000 = $48,000 NOI. Note: NOI does NOT subtract mortgage payments — it is a pre-debt metric.' }
    ]
  },

  {
    id: 'inspections-quiz',
    moduleId: 'inspections',
    title: 'Inspections & Appraisals Quiz',
    description: 'Home inspection process, appraisal methods, and how they affect transactions.',
    difficulty: 'intermediate',
    timeLimit: 600,
    questions: [
      { id: 'ins1', text: 'The three main approaches to value used by appraisers are:', options: { A: 'Cost, income, and sales comparison', B: 'CMA, BPO, and AVM', C: 'Depreciation, appreciation, and regression', D: 'Market, assessed, and appraised' }, correct: 'A', explanation: 'Appraisers use three approaches: (1) Sales Comparison — comparing recent sales of similar properties; (2) Cost Approach — land value + cost to rebuild minus depreciation; (3) Income Approach — value based on income generated (used for rentals and commercial). For residential properties, the sales comparison approach carries the most weight.' },
      { id: 'ins2', text: 'A home appraises for $280,000 on a contract price of $295,000. The buyer has a conventional loan with 10% down. What happens?', options: { A: 'The lender automatically loans the full $295,000', B: 'The buyer must renegotiate, pay the $15,000 gap in cash, or cancel via the appraisal contingency', C: 'The seller is required by law to reduce the price to $280,000', D: 'The appraisal is automatically challenged and redone' }, correct: 'B', explanation: 'The lender will only lend based on the appraised value ($280,000), not the contract price. The buyer can: (1) renegotiate the price down to $280,000; (2) pay the $15,000 gap out of pocket on top of the down payment; or (3) cancel via the appraisal contingency and recover earnest money. This is why appraisal gaps matter in hot markets.' },
      { id: 'ins3', text: 'Which item would a licensed home inspector typically NOT inspect?', options: { A: 'Electrical panel and wiring', B: 'HVAC systems', C: 'Active mold testing and air quality sampling', D: 'Roof and attic' }, correct: 'C', explanation: 'Standard home inspectors perform visual inspections of accessible components — structure, roof, electrical, plumbing, HVAC, and foundation. Active mold testing, air quality sampling, radon testing, and sewer scopes are specialty inspections beyond the standard home inspection scope and require separate certified specialists.' },
      { id: 'ins4', text: 'The cost approach to value is MOST useful for:', options: { A: 'Single-family homes in active resale markets', B: 'Income-producing rental properties', C: 'Special purpose properties and new construction where few comparable sales exist', D: 'Vacant land with no improvements' }, correct: 'C', explanation: 'The cost approach (land value + cost new − depreciation) is most reliable for special use properties (churches, schools, government buildings) and new construction where finding true comparable sales is difficult. It is less reliable for older properties because estimating accrued depreciation becomes increasingly subjective.' },
      { id: 'ins5', text: 'What is "functional obsolescence" in an appraisal context?', options: { A: 'Physical deterioration from normal wear and tear', B: 'A loss in value due to a feature that is inadequate or superfluous given current market standards', C: 'Depreciation caused by external factors like a nearby landfill', D: 'The age of the property\'s roof' }, correct: 'B', explanation: 'Functional obsolescence is value loss due to outdated features or design flaws — a one-bathroom home in a market where buyers expect two baths, a kitchen with poor flow, or an outdated floor plan. Some functional obsolescence is curable (renovate the kitchen) and some is incurable (low ceiling heights in a basement).' }
    ]
  },

  {
    id: 'property-valuation-quiz',
    moduleId: 'property-valuation',
    title: 'Property Valuation & Appraisal Quiz',
    description: 'Valuation principles, market value concepts, adjustments, and appraisal standards.',
    difficulty: 'advanced',
    timeLimit: 660,
    questions: [
      { id: 'pv1', text: 'The principle of "substitution" in real estate valuation states:', options: { A: 'A seller can substitute a different property if the first falls through', B: 'A rational buyer will not pay more for a property than the cost of acquiring a comparable substitute property', C: 'Comparable sales can substitute for an appraisal in most transactions', D: 'Older properties can be substituted for newer ones in appraisals' }, correct: 'B', explanation: 'The principle of substitution is the foundation of the sales comparison approach. A buyer won\'t pay $400,000 for a home if they can buy a comparable home for $360,000. This principle drives appraisers to find the most similar comparable sales and make adjustments for differences.' },
      { id: 'pv2', text: 'When an appraiser makes a positive adjustment to a comparable sale, it means:', options: { A: 'The comparable is superior to the subject and the appraiser adds value', B: 'The comparable is inferior to the subject in that feature, so the appraiser adds value to the comparable\'s sale price', C: 'The subject property is overpriced', D: 'The comparable had more upgrades than the subject' }, correct: 'B', explanation: 'Appraisal adjustments are made TO the comparable to make it equivalent to the subject. If the comparable has one less bathroom than the subject, it is inferior in that feature — the appraiser adds value to the comparable\'s price. "Positive to comp = comp is inferior to subject" is the key rule to remember.' },
      { id: 'pv3', text: 'The principle of "highest and best use" requires that a property be valued:', options: { A: 'At whatever use generates the most tax revenue for the government', B: 'At the use that is legally permissible, physically possible, financially feasible, and maximally productive', C: 'Based on its current use regardless of alternatives', D: 'Only at its residential use even in commercial zones' }, correct: 'B', explanation: 'Highest and best use is the foundation of real estate value. The four tests must all be met: legally permissible (zoning allows it), physically possible (site can support it), financially feasible (use generates sufficient return), and maximally productive (generates the highest value). Failing any test disqualifies that use.' },
      { id: 'pv4', text: 'External obsolescence (economic obsolescence) in an appraisal is caused by:', options: { A: 'Outdated floor plans or design features', B: 'Physical deterioration from deferred maintenance', C: 'Factors outside the property boundaries — like a nearby industrial plant, declining neighborhood, or freeway noise', D: 'An improperly permitted addition' }, correct: 'C', explanation: 'External obsolescence is value loss caused by forces outside the property itself — a new highway entrance ramp, industrial odors from a nearby plant, declining school district quality, or rising crime rates. External obsolescence is almost always incurable since the property owner cannot control the external factor.' },
      { id: 'pv5', text: 'An appraisal\'s "date of value" is significant because:', options: { A: 'It determines when the appraiser gets paid', B: 'Market conditions change over time — the appraisal reflects value on a specific date, not current or future value', C: 'It sets the property\'s tax assessment date', D: 'It determines the title insurance effective date' }, correct: 'B', explanation: 'An appraisal is a snapshot of value on a specific date. As market conditions change, so does value. A 6-month-old appraisal in a rapidly rising or falling market may be significantly different from current value. Lenders typically want appraisals performed within 120–180 days of closing.' }
    ]
  },

  {
    id: 'deal-analysis-quiz',
    moduleId: 'deal-analysis',
    title: 'Deal Analysis Quiz',
    description: 'Underwriting rentals, running pro formas, and evaluating investment returns.',
    difficulty: 'advanced',
    timeLimit: 720,
    questions: [
      { id: 'da1', text: 'The "50% rule" in rental property investing is a quick estimate that:', options: { A: 'You should always put 50% down on a rental property', B: 'Operating expenses (excluding mortgage) are approximately 50% of gross rents', C: 'Your cap rate should be at least 50% above the 10-year Treasury rate', D: 'You need a 50% occupancy rate to break even' }, correct: 'B', explanation: 'The 50% rule states that roughly half of gross rents will go to operating expenses (taxes, insurance, maintenance, management, capex, vacancy). It\'s a screening tool — not perfect, but useful for quickly filtering deals. If a property can\'t generate positive cash flow after 50% expenses and debt service, it likely won\'t work.' },
      { id: 'da2', text: 'When analyzing a rental deal, which metric specifically measures return on the actual cash you invested (down payment + closing costs)?', options: { A: 'Cap rate', B: 'GRM', C: 'Cash-on-cash return', D: 'Internal Rate of Return (IRR)' }, correct: 'C', explanation: 'Cash-on-cash return = Annual Pre-Tax Cash Flow ÷ Total Cash Invested. It measures what you actually get back on the cash you put in, accounting for financing. Cap rate measures unlevered return. IRR accounts for the full investment lifecycle including sale proceeds.' },
      { id: 'da3', text: 'A pro forma income statement for a rental property typically projects:', options: { A: 'Only purchase price and sale price', B: 'Gross rents, vacancy, operating expenses, NOI, debt service, and cash flow', C: 'Only the first year of cash flow', D: 'Tax benefits only' }, correct: 'B', explanation: 'A full rental pro forma flows from top to bottom: Gross Potential Rent → minus Vacancy → Effective Gross Income → minus Operating Expenses → NOI → minus Debt Service → Cash Flow Before Tax. A thorough underwriting model projects these for 5–10 years with realistic expense growth and rent escalations.' },
      { id: 'da4', text: 'Which of the following would NOT be included in operating expenses when calculating NOI?', options: { A: 'Property taxes', B: 'Property management fees', C: 'Mortgage payments', D: 'Insurance premiums' }, correct: 'C', explanation: 'NOI (Net Operating Income) = Effective Gross Income minus all Operating Expenses. Operating expenses include taxes, insurance, management, maintenance, utilities, and reserves. Mortgage payments (debt service) are NOT operating expenses — they are deducted AFTER NOI to arrive at cash flow. This is why NOI is a pre-financing metric useful for comparing properties regardless of how they\'re financed.' },
      { id: 'da5', text: 'When a deal\'s going-in cap rate is LOWER than the market cap rate (exit cap rate), this generally means:', options: { A: 'The deal is a strong buy', B: 'You are buying at a higher price relative to income than you may be able to sell — potential value compression risk', C: 'The property will automatically appreciate', D: 'Financing costs will be lower' }, correct: 'B', explanation: 'Buying at a low cap rate and selling at a higher cap rate (cap rate expansion) compresses value at exit. If you buy a property at a 4% cap and exit at a 6% cap, the same NOI is now worth significantly less. This is a key risk in markets where cap rates rise (often due to rising interest rates or softening demand).' }
    ]
  },

  // ── BATCH 4 ──────────────────────────────────────────────────────────────

  {
    id: 'environmental-issues-quiz',
    moduleId: 'environmental-issues',
    title: 'Environmental Issues Quiz',
    description: 'Hazardous materials, contamination liability, Phase I/II ESAs, and environmental disclosures.',
    difficulty: 'intermediate',
    timeLimit: 600,
    questions: [
      { id: 'ei1', text: 'A Phase I Environmental Site Assessment (ESA) is designed to:', options: { A: 'Test soil and groundwater for chemical contamination', B: 'Identify recognized environmental conditions (RECs) through records review and site inspection — no sampling', C: 'Determine if asbestos is present in building materials', D: 'Certify a property as contamination-free' }, correct: 'B', explanation: 'A Phase I ESA reviews historical records, aerial photos, regulatory databases, and performs a site walk — but does NOT involve sampling. It identifies "recognized environmental conditions" (RECs). If RECs are found, a Phase II ESA (with actual soil/water sampling) is recommended. Phase I is standard due diligence in commercial transactions.' },
      { id: 'ei2', text: 'CERCLA (Superfund) holds property owners liable for environmental cleanup costs even if they:', options: { A: 'Purchased the property after the contamination was caused by a prior owner', B: 'Conducted a Phase I ESA before purchase', C: 'Properly disclosed the contamination at closing', D: 'Obtained an environmental indemnity from the seller' }, correct: 'A', explanation: 'CERCLA (Comprehensive Environmental Response, Compensation, and Liability Act) imposes joint and several, strict, and retroactive liability — meaning current owners can be held responsible for contamination they didn\'t cause. The "innocent landowner defense" requires conducting a thorough Phase I (All Appropriate Inquiry) before purchase.' },
      { id: 'ei3', text: 'Asbestos in a property built before 1980 is most dangerous when:', options: { A: 'It is intact and undisturbed in walls or floor tiles', B: 'It is friable — crumbling or deteriorating, releasing fibers into the air', C: 'It is encapsulated with a new layer of material', D: 'It is located in exterior siding only' }, correct: 'B', explanation: 'Asbestos that is intact and undisturbed (non-friable) poses minimal immediate risk. Friable asbestos — crumbling, damaged, or disturbed during renovation — releases microscopic fibers that can cause mesothelioma and lung disease. Encapsulation or professional abatement is required before any demolition or renovation that would disturb asbestos.' },
      { id: 'ei4', text: 'Radon is a concern in real estate because it is:', options: { A: 'A visible mold that grows in basements', B: 'A colorless, odorless radioactive gas that enters homes from soil and is the second leading cause of lung cancer in the U.S.', C: 'A chemical found in old paint that affects children\'s health', D: 'A gas used in older HVAC refrigerants that depletes the ozone layer' }, correct: 'B', explanation: 'Radon is a naturally occurring radioactive gas produced by uranium decay in soil. It enters homes through foundation cracks and is odorless and invisible. The EPA action level is 4 pCi/L. Mitigation (sub-slab depressurization systems) can reduce levels significantly. Radon testing is strongly recommended, especially in high-risk geographic areas.' },
      { id: 'ei5', text: 'Underground Storage Tanks (USTs) on a commercial property are a concern primarily because:', options: { A: 'They increase property taxes', B: 'Leaking USTs can cause significant soil and groundwater contamination, triggering costly cleanup liability', C: 'They require annual structural inspections', D: 'They are prohibited in all states' }, correct: 'B', explanation: 'Leaking USTs (common at gas stations, dry cleaners, and industrial sites) are one of the most common sources of soil and groundwater contamination. Cleanup costs can reach hundreds of thousands to millions of dollars. USTs are a major red flag in Phase I ESAs. Sellers are typically required to remediate or disclose UST issues.' }
    ]
  },

  {
    id: 'rentals-quiz',
    moduleId: 'rentals',
    title: 'Rental Properties Quiz',
    description: 'Landlord strategy, tenant management, lease structures, and rental property optimization.',
    difficulty: 'intermediate',
    timeLimit: 600,
    questions: [
      { id: 'ren1', text: 'The primary advantage of the buy-and-hold rental strategy is:', options: { A: 'Rapid profits from quick property flips', B: 'Long-term wealth building through cash flow, appreciation, mortgage paydown, and tax benefits simultaneously', C: 'Complete passive income requiring no management', D: 'Guaranteed protection from market downturns' }, correct: 'B', explanation: 'Buy-and-hold creates four wealth channels at once: (1) monthly cash flow, (2) long-term appreciation, (3) tenant-paid mortgage paydown builds equity, and (4) tax deductions (depreciation, expenses). Over decades, this compound effect is one of the most powerful wealth-building strategies available.' },
      { id: 'ren2', text: 'Vacancy rate in a rental property context is most important because:', options: { A: 'It determines the property\'s assessed tax value', B: 'It directly reduces effective gross income and is a key variable in rental property underwriting', C: 'It only matters for properties with more than 10 units', D: 'A higher vacancy rate means higher rent per occupied unit' }, correct: 'B', explanation: 'Vacancy reduces the income a property actually collects versus what it could theoretically collect at 100% occupancy. In underwriting, a typical vacancy assumption is 5–10% depending on market and property type. Underestimating vacancy is one of the most common mistakes new investors make.' },
      { id: 'ren3', text: 'The "1% rule" in rental investing suggests that a property\'s monthly rent should be at least:', options: { A: '1% of the purchase price', B: '1% of the annual operating expenses', C: '1% above the prevailing mortgage rate', D: '1% of the property\'s appraised value annually' }, correct: 'A', explanation: 'The 1% rule: monthly rent ≥ 1% of purchase price. A $200,000 property should rent for ≥$2,000/month. It\'s a quick screening tool — properties meeting this threshold are more likely to generate positive cash flow. In expensive markets (coastal cities), finding 1% rule deals is extremely difficult, which is why many investors target secondary markets.' },
      { id: 'ren4', text: 'Security deposits are legally required to:', options: { A: 'Always equal two months\' rent', B: 'Be held in a separate account and returned within a state-specified timeframe with an itemized deduction statement', C: 'Be non-refundable to incentivize tenant care', D: 'Be deposited into the landlord\'s personal bank account' }, correct: 'B', explanation: 'Most states require security deposits to be held in a separate escrow account (not commingled with landlord funds) and returned within a statutory period (typically 14–30 days) after vacancy. Landlords must provide an itemized list of deductions. Wrongful withholding can result in penalties of 2–3x the deposit amount in many states.' },
      { id: 'ren5', text: 'Tenant screening best practices include reviewing all of the following EXCEPT:', options: { A: 'Credit report and score', B: 'Income verification (typically 3x monthly rent)', C: 'Protected class characteristics under Fair Housing law', D: 'Rental history and eviction records' }, correct: 'C', explanation: 'Landlords CANNOT use protected class characteristics (race, religion, national origin, sex, familial status, disability) in tenant selection. Legitimate screening criteria include credit, income, rental history, employment verification, and criminal background. All applicants must be evaluated using the same written criteria consistently.' }
    ]
  },

  {
    id: 'commercial-quiz',
    moduleId: 'commercial',
    title: 'Commercial Real Estate Quiz',
    description: 'CRE asset classes, lease structures, underwriting, and capital markets.',
    difficulty: 'advanced',
    timeLimit: 660,
    questions: [
      { id: 'com1', text: 'Class A commercial office space differs from Class B primarily in that Class A:', options: { A: 'Is always larger in square footage', B: 'Is newer, in prime locations, with premium finishes and amenities, commanding the highest rents', C: 'Is exclusively owned by REITs', D: 'Has longer lease terms by law' }, correct: 'B', explanation: 'Class A buildings are the newest or most prestigious in their market — best locations, modern systems, high-quality finishes, and premium rents. Class B buildings are functional, slightly older or in secondary locations with moderate rents. Class C buildings are older, basic functionality, typically in transition areas with the lowest rents.' },
      { id: 'com2', text: 'A cap rate compression in a commercial market means:', options: { A: 'Property values are falling', B: 'Cap rates are declining, meaning investors are paying more per dollar of income — values are rising', C: 'Operating expenses are increasing', D: 'Vacancy rates are rising' }, correct: 'B', explanation: 'When cap rates compress (fall), values rise for the same income. A property with $100,000 NOI at an 8% cap rate is worth $1.25M. At 6% (compressed), it\'s worth $1.67M — a 33% increase with no change in income. Cap rate compression is driven by strong demand for real estate, declining interest rates, and limited supply.' },
      { id: 'com3', text: 'In commercial real estate, a tenant improvement (TI) allowance is:', options: { A: 'A rent discount given to anchor tenants in shopping centers', B: 'Money the landlord provides to help a tenant build out or customize their space', C: 'An annual rent escalation tied to CPI', D: 'Insurance required by the tenant to protect the landlord\'s improvements' }, correct: 'B', explanation: 'TI allowance is a cash contribution from the landlord to help a tenant build out their space to their specifications. It is a key lease negotiation point — tenants in strong markets get significant TI (sometimes $50–$100+/SF for office), while tight markets may offer little or no TI. The TI is typically amortized into the lease economics.' },
      { id: 'com4', text: 'A REIT (Real Estate Investment Trust) is required to distribute at least what percentage of its taxable income as dividends?', options: { A: '50%', B: '75%', C: '90%', D: '100%' }, correct: 'C', explanation: 'To maintain REIT status and associated tax benefits, a REIT must distribute at least 90% of its taxable income to shareholders as dividends. This makes REITs attractive income investments. In exchange for this distribution requirement, REITs avoid corporate-level income tax. Most REITs distribute more than 90% in practice.' },
      { id: 'com5', text: 'NOI for a commercial property is calculated as:', options: { A: 'Gross rents minus mortgage payments', B: 'Gross rents minus all operating expenses (excluding debt service)', C: 'Net profit after taxes and depreciation', D: 'Gross rents minus vacancy only' }, correct: 'B', explanation: 'NOI = Effective Gross Income − Operating Expenses (taxes, insurance, management, maintenance, utilities, reserves). Mortgage payments are NOT deducted in NOI — it is a pre-financing metric. This makes NOI useful for comparing properties regardless of their financing structures. It is the primary metric used in commercial valuation.' }
    ]
  },

  {
    id: 'flipping-brrrr-quiz',
    moduleId: 'flipping-brrrr',
    title: 'House Flipping & BRRRR Quiz',
    description: 'Fix-and-flip economics, ARV analysis, BRRRR strategy, and rehab budgeting.',
    difficulty: 'advanced',
    timeLimit: 660,
    questions: [
      { id: 'fl1', text: 'The 70% rule in house flipping states that you should pay no more than:', options: { A: '70% of the listing price', B: '70% of ARV minus estimated repair costs', C: '70% of the home\'s current appraised value', D: '70% of comparable sales in the area' }, correct: 'B', explanation: 'Max Purchase Price = (ARV × 70%) − Repair Costs. On a home with $300,000 ARV and $40,000 in repairs: ($300,000 × 70%) − $40,000 = $170,000 max purchase price. The 30% buffer covers holding costs, agent fees, closing costs, financing, and profit margin.' },
      { id: 'fl2', text: 'ARV (After Repair Value) is calculated by:', options: { A: 'Adding the purchase price plus all renovation costs', B: 'Analyzing comparable sales of fully renovated similar homes in the same area', C: 'Multiplying the current value by a standard appreciation factor', D: 'Using the property\'s tax-assessed value after permits are issued' }, correct: 'B', explanation: 'ARV is what the property will be worth AFTER renovations are complete, based on recently sold comparable homes in the same area that have similar finished condition. It is not a formula — it requires comps analysis just like a CMA or appraisal. Overestimating ARV is the most common and costly mistake flippers make.' },
      { id: 'fl3', text: 'The BRRRR strategy stands for:', options: { A: 'Buy, Rehab, Rent, Repeat, Return', B: 'Buy, Rehabilitate, Rent, Refinance, Repeat', C: 'Build, Renovate, Raise rents, Refinance, Retain', D: 'Bid, Repair, Rent, Recover, Reinvest' }, correct: 'B', explanation: 'BRRRR: Buy a distressed property → Rehab it → Rent it → Refinance (cash-out refi based on new appraised value) → Repeat with the pulled-out equity. The goal is to recycle most or all of your invested capital into the next deal, building a rental portfolio with minimal additional capital.' },
      { id: 'fl4', text: 'Holding costs on a flip include all of the following EXCEPT:', options: { A: 'Monthly interest on the hard money loan', B: 'Property taxes accruing during the rehab', C: 'The purchase price of the property', D: 'Utilities, insurance, and HOA fees during the hold period' }, correct: 'C', explanation: 'Holding costs are ongoing monthly expenses during the time you own the property before selling — loan interest, taxes, utilities, insurance, HOA dues, and security. The purchase price is a capital cost, not a holding cost. Flippers need to accurately forecast holding costs based on a realistic timeline; delays dramatically eat into profit.' },
      { id: 'fl5', text: 'Hard money loans are commonly used for flips because they offer:', options: { A: 'The lowest possible interest rates in the market', B: 'Fast funding, asset-based lending with minimal qualification requirements, and short loan terms suited to the flip timeline', C: 'Long 30-year amortization periods', D: 'Full financing with no money down required' }, correct: 'B', explanation: 'Hard money lenders prioritize the deal (ARV and equity) over the borrower\'s credit. They fund quickly (days vs. weeks for bank loans), accept distressed properties as collateral, and offer short terms (6–24 months). The tradeoff: interest rates of 9–14% and origination fees of 1–4 points. Speed and flexibility justify the cost for profitable flips.' }
    ]
  },

  {
    id: 'passive-investing-quiz',
    moduleId: 'passive-investing',
    title: 'Passive Investing Quiz',
    description: 'Syndications, REITs, crowdfunding, and fund structures for passive real estate investors.',
    difficulty: 'advanced',
    timeLimit: 660,
    questions: [
      { id: 'pi1', text: 'In a real estate syndication, the "GP" (General Partner) role is responsible for:', options: { A: 'Providing all the capital for the deal', B: 'Sourcing, executing, and managing the investment — with unlimited liability', C: 'Receiving a guaranteed return regardless of performance', D: 'Approving each individual property purchase in the fund' }, correct: 'B', explanation: 'The GP (sponsor or operator) does all the work: finding the deal, securing debt, managing the asset, and executing the business plan. GPs typically invest 5–20% of equity, take acquisition fees, management fees, and a carried interest (promote) on profits. GPs have unlimited liability and fiduciary responsibility to LPs.' },
      { id: 'pi2', text: 'An "accredited investor" as defined by the SEC is an individual who has:', options: { A: 'A CPA license or financial advisor designation', B: 'Net worth over $1M (excluding primary residence) OR annual income over $200,000 ($300,000 joint) for two years', C: 'More than $500,000 in a brokerage account', D: 'Completed a certified investor education course' }, correct: 'B', explanation: 'SEC Rule 501 defines accredited investors as individuals with net worth exceeding $1M (excluding primary residence) or annual income exceeding $200,000 ($300,000 joint) for the past 2 years with expectation of the same going forward. Certain institutional entities also qualify. Most private real estate syndications are limited to accredited investors under Regulation D.' },
      { id: 'pi3', text: 'A preferred return in a syndication structure means:', options: { A: 'The GP always earns returns before LPs receive anything', B: 'LPs receive a minimum specified return (e.g., 7–8% annualized) before the GP participates in profits', C: 'Returns are guaranteed by the syndicator', D: 'Preferred investors can exit the deal early at any time' }, correct: 'B', explanation: 'A preferred return (pref) is a hurdle that must be paid to LPs before the GP earns their carried interest/promote. Example: 8% preferred return means LPs receive 8% annualized before the GP takes any profit split. Preferred returns protect passive investors. They are NOT guaranteed — if the deal underperforms, the pref may not be paid.' },
      { id: 'pi4', text: 'Publicly traded REITs differ from private real estate syndications in that public REITs:', options: { A: 'Offer higher returns with less risk', B: 'Are liquid — shares can be bought and sold on stock exchanges like regular stocks', C: 'Are only available to accredited investors', D: 'Have no correlation to the stock market' }, correct: 'B', explanation: 'Publicly traded REITs are liquid — you can buy and sell shares on public exchanges. Private syndications are illiquid — capital is typically locked up for 3–7 years. REITs offer diversification and easy entry; syndications may offer higher returns and tax advantages but require long-term capital commitment and are often only available to accredited investors.' },
      { id: 'pi5', text: 'The "waterfall" distribution structure in a syndication determines:', options: { A: 'How the physical property is maintained over time', B: 'The order and percentages in which cash flow and profits are distributed between LPs and the GP', C: 'How often financial statements are sent to investors', D: 'The priority of lender repayment over equity investors' }, correct: 'B', explanation: 'The waterfall defines how money flows from the deal to investors. A typical structure: return of capital first → preferred return to LPs → then profit split (e.g., 70% LP / 30% GP). The GP\'s 30% carried interest is their "promote" for executing the deal — they earn disproportionate profits above the hurdle rate.' }
    ]
  },

  {
    id: 'str-quiz',
    moduleId: 'short-term-rentals',
    title: 'Short-Term Rentals Quiz',
    description: 'STR regulations, revenue management, Airbnb operations, and guest experience.',
    difficulty: 'intermediate',
    timeLimit: 600,
    questions: [
      { id: 'str1', text: 'The primary risk unique to short-term rental investing compared to long-term rentals is:', options: { A: 'Higher mortgage rates', B: 'Local government regulation changes that can restrict or ban STR activity at any time', C: 'Lower nightly rates than long-term monthly rents', D: 'No ability to use financing to purchase the property' }, correct: 'B', explanation: 'STR regulation risk is the biggest threat to the STR model. Cities like New York, San Francisco, and Nashville have implemented regulations ranging from permit requirements to outright bans. An investor who built an STR cash-flow model can see the income disappear overnight when local ordinances change. Always research local STR laws before buying.' },
      { id: 'str2', text: 'Occupancy rate for a short-term rental is calculated as:', options: { A: 'Number of booked nights ÷ 365 × 100', B: 'Total revenue ÷ number of nights available', C: 'Number of 5-star reviews ÷ total reviews', D: 'Number of guests ÷ total bed capacity' }, correct: 'A', explanation: 'Occupancy Rate = Nights Booked ÷ Nights Available × 100. A property booked 219 of 365 nights has a 60% occupancy rate. AirDNA, Mashvisor, and PriceLabs provide market occupancy data by geography. Occupancy × ADR (Average Daily Rate) = Revenue.' },
      { id: 'str3', text: 'Dynamic pricing tools like PriceLabs and Wheelhouse automatically adjust STR rates based on:', options: { A: 'The host\'s personal preference only', B: 'Market demand signals — local events, competitor pricing, day of week, seasonality, and booking lead time', C: 'The property\'s assessed tax value', D: 'Airbnb\'s fixed rate recommendations only' }, correct: 'B', explanation: 'Dynamic pricing algorithms analyze real-time market data — how far out bookings are occurring, local events driving demand spikes, seasonal patterns, and competitive pricing — to maximize revenue. Hosts using dynamic pricing typically earn 20–40% more than those using flat rates. Manual pricing cannot react to market signals fast enough.' },
      { id: 'str4', text: 'The "RevPAR" metric for STR properties stands for:', options: { A: 'Revenue Per Available Room', B: 'Rental Value Per Annual Rate', C: 'Revenue Per Active Reservation', D: 'Rate Value Per Average Review' }, correct: 'A', explanation: 'RevPAR (Revenue Per Available Room/Night) = ADR × Occupancy Rate. Example: $200 ADR × 65% occupancy = $130 RevPAR. It combines both pricing and occupancy into one metric, making it the best single measure of STR revenue performance. Higher RevPAR = better overall revenue optimization.' },
      { id: 'str5', text: 'HOA rules and CC&Rs are important to review before buying an STR property because:', options: { A: 'HOAs set the nightly rates for all rentals in the community', B: 'Many HOAs explicitly prohibit short-term rentals — violating these rules can result in fines and legal action', C: 'HOAs provide STR liability insurance for all community hosts', D: 'HOAs are required to approve each guest before arrival' }, correct: 'B', explanation: 'Before buying any STR property, verify: (1) local zoning/ordinances allow STRs, (2) if in an HOA, the CC&Rs do not prohibit rentals under 30 days. Many communities have added STR bans in recent years. Buying an STR-prohibited property without checking can mean losing the entire income model you underwrote.' }
    ]
  },

  {
    id: 'distressed-properties-quiz',
    moduleId: 'distressed-properties',
    title: 'Distressed Properties Quiz',
    description: 'Short sales, foreclosures, REO, auctions, and buying distressed real estate.',
    difficulty: 'advanced',
    timeLimit: 660,
    questions: [
      { id: 'dp1', text: 'A short sale occurs when:', options: { A: 'The property sells very quickly within days of listing', B: 'The lender agrees to accept less than the full mortgage balance as payment in full', C: 'The buyer is shorting the real estate market like a stock', D: 'The seller closes the transaction in under 30 days' }, correct: 'B', explanation: 'A short sale is when the property\'s sale proceeds are insufficient to pay off the mortgage and the lender agrees to accept the shortfall rather than proceed with foreclosure. The seller must demonstrate financial hardship. Short sales benefit all parties — lender avoids costly foreclosure, seller avoids foreclosure on their credit record.' },
      { id: 'dp2', text: 'REO (Real Estate Owned) properties are:', options: { A: 'Properties owned by real estate investment trusts', B: 'Properties that failed to sell at foreclosure auction and reverted to the lender\'s ownership', C: 'Properties leased to tenants with an option to buy', D: 'Properties held in a 1031 exchange' }, correct: 'B', explanation: 'After a foreclosure auction where no buyer bids enough to cover the debt, the property reverts to the lender — becoming REO (bank-owned). REOs are sold through the bank\'s asset disposition team or assigned real estate agents. Banks want to dispose of REOs quickly, which can create buying opportunities — but properties are typically sold as-is.' },
      { id: 'dp3', text: 'The primary risk of buying at a foreclosure auction is:', options: { A: 'The auction is very slow and takes months', B: 'You typically cannot inspect the property beforehand, and you take title with all junior liens potentially remaining', C: 'Auction properties are always overpriced', D: 'The lender can cancel the sale after the auction' }, correct: 'B', explanation: 'Foreclosure auction buyers take enormous risk: no interior access before bidding, title may have subordinate liens (IRS liens, HOA liens, junior mortgages) that survive the sale, and properties are always as-is. Experienced investors do extensive public records research before bidding. The potential discount must justify these risks.' },
      { id: 'dp4', text: 'In a short sale, who must approve the sale price and terms?', options: { A: 'Only the seller', B: 'The seller\'s real estate agent', C: 'The lender (and all lienholders if there are multiple loans)', D: 'The county recorder\'s office' }, correct: 'C', explanation: 'The lender must approve every aspect of the short sale — they are accepting a loss. If there are multiple loans (first and second mortgage), all lienholders must agree. Short sales are complex and slow (often 2–6 months) because of lender approval processes. Buyers need patience and must not be on firm timelines.' },
      { id: 'dp5', text: 'Deficiency judgment after a short sale means:', options: { A: 'The buyer can sue the seller for undisclosed defects', B: 'The lender can pursue the borrower for the difference between the sale proceeds and the full debt owed', C: 'The title company owes the seller compensation for the short sale', D: 'The government taxes the seller on capital losses' }, correct: 'B', explanation: 'If a lender does not waive deficiency in the short sale approval letter, they may be able to sue the borrower for the remaining balance after the sale. Many states have anti-deficiency laws that limit or prohibit this for purchase money mortgages on primary residences. Always confirm whether deficiency is waived in writing before the seller agrees to a short sale.' }
    ]
  },

  // ── BATCH 5 ──────────────────────────────────────────────────────────────

  {
    id: 'new-construction-quiz',
    moduleId: 'new-construction',
    title: 'New Construction & Development Quiz',
    description: 'Builder contracts, construction loans, entitlements, and buying new builds.',
    difficulty: 'intermediate',
    timeLimit: 600,
    questions: [
      { id: 'nc1', text: 'A construction-to-permanent loan is beneficial because:', options: { A: 'It has no down payment requirement for builders', B: 'It converts from a construction loan to a permanent mortgage at project completion, requiring only one closing', C: 'It guarantees the builder will finish on time', D: 'It allows buyers to occupy the home before inspections' }, correct: 'B', explanation: 'A construction-to-permanent (C2P) loan funds the build then automatically converts to a 30-year mortgage at completion — one application, one appraisal, one set of closing costs. Without C2P, a buyer needs a separate construction loan and a permanent mortgage, requiring two closings and paying closing costs twice.' },
      { id: 'nc2', text: 'When buying a new construction home from a builder, a buyer\'s agent is important primarily because:', options: { A: 'Agents are legally required to attend all builder closings', B: 'The builder\'s sales representative works for the builder — a buyer\'s agent represents the buyer\'s interests', C: 'Buyer\'s agents receive no commission on new construction', D: 'Agents can change the builder\'s standard contract terms' }, correct: 'B', explanation: 'Builder sales reps are the builder\'s employees — their loyalty is to the builder, not the buyer. A buyer\'s agent reviews the builder\'s contract (which heavily favors the builder), advises on upgrades, helps negotiate, and advocates for the buyer. The buyer typically doesn\'t pay the agent — the builder pays the commission from their sales budget.' },
      { id: 'nc3', text: 'Entitlements in real estate development refer to:', options: { A: 'Tenant rights in a finished building', B: 'Government approvals that permit a specific type of development on a piece of land', C: 'Builder warranties that transfer to new homeowners', D: 'HOA amenity rights for community members' }, correct: 'B', explanation: 'Entitlements are the governmental approvals necessary before development can begin — zoning changes, subdivision approvals, site plan approvals, environmental clearances, and building permits. Entitling land is the highest-risk, highest-reward stage of development. Entitled land is significantly more valuable than raw land.' },
      { id: 'nc4', text: 'In a new construction purchase, a "spec home" means:', options: { A: 'A home built to custom specifications by the buyer', B: 'A home built by the builder on speculation — constructed before a buyer is under contract', C: 'A home with special energy efficiency certifications', D: 'A model home open for tours but not for sale' }, correct: 'B', explanation: 'Spec (speculative) homes are built by builders without a committed buyer — they bet the home will sell when completed. Buyers can often negotiate more with spec builders (especially near the end of a development phase) because the builder doesn\'t want to carry inventory. Custom builds are buyer-initiated and ordered before construction begins.' },
      { id: 'nc5', text: 'Builder warranties on new construction typically include:', options: { A: 'Lifetime coverage on all systems and appliances', B: '1-year workmanship and materials, 2-year mechanical systems (HVAC/plumbing/electrical), 10-year structural defects', C: 'Coverage only if the buyer never modifies the property', D: 'No warranty coverage — all new homes are sold as-is' }, correct: 'B', explanation: 'The standard new construction warranty structure is 1-2-10: 1 year on workmanship/materials (cosmetic defects), 2 years on mechanical systems, and 10 years on structural defects (foundation, framing). These are minimum standards — some builders offer extended warranties. Always review the warranty document before closing.' }
    ]
  },

  {
    id: 'international-re-quiz',
    moduleId: 'international-real-estate',
    title: 'International Real Estate Quiz',
    description: 'Foreign investment regulations, FIRPTA, currency risk, and global market entry.',
    difficulty: 'advanced',
    timeLimit: 600,
    questions: [
      { id: 'ir1', text: 'FIRPTA (Foreign Investment in Real Property Tax Act) requires:', options: { A: 'Foreign buyers to pay double property taxes', B: 'Buyers purchasing from foreign sellers to withhold 15% of the sale price and remit it to the IRS', C: 'All foreign-owned properties to be registered with the State Department', D: 'Foreign sellers to be represented by U.S. citizens only' }, correct: 'B', explanation: 'FIRPTA requires buyers (or their agents) to withhold 15% of the gross sale price (10% for transactions under $1M on primary residences) when purchasing U.S. property from a foreign person. This withholding is the foreign seller\'s advance payment of U.S. capital gains tax. The seller can apply for a withholding certificate to reduce if the actual tax will be less.' },
      { id: 'ir2', text: 'Currency risk in international real estate investing means:', options: { A: 'Foreign countries may not accept U.S. dollars', B: 'Fluctuations in exchange rates can significantly affect the actual dollar value of foreign property returns and proceeds', C: 'International wire transfers always have a 30-day delay', D: 'Currency controls prevent all profit repatriation' }, correct: 'B', explanation: 'If you buy a property in Mexico for 5M pesos and the peso weakens 20% against the dollar by the time you sell, your U.S. dollar return drops by 20% even if the local market held steady. Currency hedging instruments exist but add cost. Understanding and pricing currency risk is essential for any international real estate investment thesis.' },
      { id: 'ir3', text: 'When purchasing property in a foreign country, which of the following is the most critical due diligence step?', options: { A: 'Translating the listing description into English', B: 'Retaining a local attorney familiar with that country\'s property law and confirming clear title', C: 'Confirming the property has a U.S.-style MLS listing', D: 'Checking if the property qualifies for a U.S. mortgage' }, correct: 'B', explanation: 'Property law varies dramatically by country. Title systems, ownership rights for foreigners, restrictions on foreign ownership (some countries limit or prohibit foreign ownership in coastal or agricultural zones), and deed recording differ vastly. A local attorney is non-negotiable for international transactions — a title defect in a foreign country can be extremely difficult and costly to remedy.' },
      { id: 'ir4', text: 'The EB-5 Immigrant Investor Program is relevant to real estate because:', options: { A: 'It provides tax credits to U.S. investors buying in foreign markets', B: 'It allows foreign nationals to obtain U.S. permanent residency by investing in U.S. real estate projects that create jobs', C: 'It eliminates FIRPTA withholding for visa holders', D: 'It provides government-backed loans for international buyers' }, correct: 'B', explanation: 'EB-5 allows foreign nationals to obtain a green card by investing $800,000–$1.05M in a USCIS-approved U.S. commercial enterprise (often a real estate development project) that creates at least 10 full-time U.S. jobs. Real estate developers frequently use EB-5 as a capital source. Investors get a path to residency; developers get lower-cost patient capital.' }
    ]
  },

  {
    id: 'property-management-quiz',
    moduleId: 'property-management',
    title: 'Property Management Systems Quiz',
    description: 'Leasing workflows, maintenance systems, tenant communication, and PM technology.',
    difficulty: 'intermediate',
    timeLimit: 600,
    questions: [
      { id: 'pms1', text: 'The primary goal of a property management software system (like AppFolio or Buildium) is to:', options: { A: 'Replace the need for a property manager entirely', B: 'Centralize leasing, accounting, maintenance tracking, and tenant communication in one platform', C: 'Automate rent increases without landlord approval', D: 'Directly connect landlords to lenders for refinancing' }, correct: 'B', explanation: 'PM software centralizes operations: online applications and lease signing, rent collection, maintenance request tracking, owner financial reporting, and tenant communication. It reduces manual work, improves documentation, and scales portfolio management. Platforms like AppFolio, Buildium, and Rent Manager are industry standards.' },
      { id: 'pms2', text: 'A rent roll is a document that:', options: { A: 'Shows the history of all rent increases at a property', B: 'Lists all units, current tenants, lease terms, rent amounts, and payment status', C: 'Calculates the property\'s depreciation for tax purposes', D: 'Summarizes maintenance requests by unit' }, correct: 'B', explanation: 'A rent roll is a snapshot of the property\'s occupancy and rental income status. It shows each unit, tenant name, lease start/end dates, monthly rent, current balance, and move-in/out dates. Buyers and lenders always request a current rent roll when evaluating an income property.' },
      { id: 'pms3', text: 'The average industry vacancy loss assumption used in underwriting rental properties is typically:', options: { A: '0-1%', B: '5-10%', C: '20-25%', D: '30-40%' }, correct: 'B', explanation: 'A 5–10% vacancy assumption is standard for well-maintained properties in average markets. It accounts for turnover (time between tenants) and occasional prolonged vacancies. Very strong markets may use 3–5%; weaker or seasonal markets may use 10–15%. Never underwrite with 0% vacancy — it\'s unrealistic and will skew your returns.' },
      { id: 'pms4', text: 'A capital expenditure (CapEx) reserve in property management is set aside for:', options: { A: 'Monthly operating expenses like utilities and landscaping', B: 'Major long-term replacements like roofs, HVAC systems, and parking lot resurfacing', C: 'Legal fees from tenant disputes', D: 'Property manager compensation' }, correct: 'B', explanation: 'CapEx reserves fund big-ticket replacements that occur infrequently but predictably — roof (every 20–25 years), HVAC (15–20 years), water heater (10–12 years), appliances, parking lots. A common rule of thumb is $100–$200/unit/year for residential. Under-reserving for CapEx is one of the most common landlord mistakes.' },
      { id: 'pms5', text: 'Which metric best measures how efficiently a property manager retains existing tenants?', options: { A: 'Cap rate', B: 'Renewal rate (or tenant retention rate)', C: 'Gross rent multiplier', D: 'Days on market for vacant units' }, correct: 'B', explanation: 'Renewal rate measures what percentage of expiring leases renew vs. vacate. High renewal rates reduce turnover costs (cleaning, painting, leasing commissions, vacancy loss). Industry benchmark for well-managed multifamily: 50–65%+ renewal rate. Retention is driven by maintenance responsiveness, communication quality, and competitive rent pricing.' }
    ]
  },

  {
    id: 'pm-investor-quiz',
    moduleId: 'pm-investor',
    title: 'Property Management (Investor) Quiz',
    description: 'Self-management vs. professional PM, PM agreements, performance metrics, and owner reporting.',
    difficulty: 'intermediate',
    timeLimit: 600,
    questions: [
      { id: 'pmi1', text: 'A property management company typically charges a monthly management fee of:', options: { A: '1-2% of property value', B: '8-12% of collected monthly rent', C: 'A flat $50/month regardless of rent', D: '25% of gross annual rent' }, correct: 'B', explanation: 'Standard PM fees range from 8–12% of collected rent (not gross rent — they only earn when rent is collected, incentivizing occupancy). On a $2,000/month unit: $160–$240/month in management fees. Additional fees typically include leasing fees (50–100% of first month\'s rent) and lease renewal fees.' },
      { id: 'pmi2', text: 'When should a rental property investor consider hiring professional property management?', options: { A: 'Only if they own 50+ units', B: 'When the cost of their own time, distance from the property, or management skill gaps make professional management cost-effective', C: 'Only if they don\'t have a real estate license', D: 'Management is never worth the cost' }, correct: 'B', explanation: 'Professional PM makes sense when: (1) you own out-of-state properties, (2) your time is more valuable than the management fee, (3) you lack systems for maintenance, tenant issues, or legal compliance, or (4) you want truly passive ownership. The 8–12% fee often pays for itself in reduced vacancy, better tenant screening, and fewer costly legal mistakes.' },
      { id: 'pmi3', text: 'A property management agreement should clearly specify:', options: { A: 'Only the management fee percentage', B: 'Management fee, leasing fees, scope of authority, maintenance spend limits, termination rights, and owner reporting frequency', C: 'The PM\'s personal guarantee of property performance', D: 'The property\'s target sale price' }, correct: 'B', explanation: 'A comprehensive PM agreement covers: compensation structure, what decisions the PM can make autonomously (vs. requiring owner approval), maintenance authorization thresholds, how vacancies are handled, owner statement frequency, termination notice requirements (typically 30–60 days), and performance benchmarks. Never hire a PM without a detailed written contract.' },
      { id: 'pmi4', text: 'Which document does a property manager use to report monthly financial performance to the property owner?', options: { A: 'A rent roll only', B: 'An owner\'s statement showing income collected, expenses paid, management fees, and net disbursement to the owner', C: 'A 1099 tax form issued monthly', D: 'A HUD-1 settlement statement' }, correct: 'B', explanation: 'The monthly owner\'s statement is the property manager\'s financial report to the owner. It shows: rent collected, late fees, vacancy credits, maintenance expenses, management fees, and the net check disbursed to the owner. Good property managers also include upcoming maintenance needs, lease expirations, and market rent comparisons.' }
    ]
  },

  {
    id: 'real-estate-career-quiz',
    moduleId: 'real-estate-career',
    title: 'Building Your Real Estate Career Quiz',
    description: 'Business planning, lead generation, brokerage selection, and career growth strategy.',
    difficulty: 'beginner',
    timeLimit: 600,
    questions: [
      { id: 'rec1', text: 'A "sphere of influence" (SOI) in real estate refers to:', options: { A: 'Your geographic farm area', B: 'Everyone you know personally — friends, family, past colleagues — who can refer or become clients', C: 'The geographic area a broker controls', D: 'Your social media following count' }, correct: 'B', explanation: 'Your sphere of influence is your #1 source of early business as a new agent. Studies show 66% of buyers and sellers choose an agent based on a referral from someone they know. Nurturing your SOI through consistent communication, value delivery, and staying top-of-mind generates referral-based business for your entire career.' },
      { id: 'rec2', text: 'When selecting a brokerage as a new agent, which factor is MOST important?', options: { A: 'The highest commission split possible', B: 'Training quality, mentorship, and support infrastructure', C: 'The most recognizable brand name', D: 'The closest office to your home' }, correct: 'B', explanation: 'New agents need training above all else. A 70/30 split with strong training, mentorship, and lead systems is far more valuable than an 90/10 split at a brokerage that provides no support. The skills and habits built in your first 1–2 years determine your entire career trajectory. Choose the learning environment first.' },
      { id: 'rec3', text: 'Geographic farming in real estate means:', options: { A: 'Specializing in agricultural or rural properties', B: 'Consistently marketing to a specific neighborhood to become the go-to agent through brand saturation', C: 'Buying investment properties in rural areas', D: 'Working with farm and ranch buyers only' }, correct: 'B', explanation: 'Geographic farming is choosing a specific neighborhood (typically 200–500 homes) and consistently marketing to it — mailers, door knocking, community events, market reports — until you become the recognized expert. Farms become profitable after 12–24 months of consistent investment and can generate steady listing leads for years.' },
      { id: 'rec4', text: 'The most important metric a new real estate agent should track daily is:', options: { A: 'Number of Zillow profile views', B: 'Number of meaningful conversations or contacts with potential buyers, sellers, or referral sources', C: 'Number of social media posts published', D: 'Number of online listing searches performed' }, correct: 'B', explanation: 'Real estate is a contact sport. Conversations lead to relationships, relationships lead to appointments, appointments lead to signed agreements, agreements lead to closings. New agents should aim for 5–10 meaningful contacts daily. Everything else — social media, branding, website — supports this core activity but cannot replace it.' },
      { id: 'rec5', text: 'A real estate business plan should include:', options: { A: 'Only an annual GCI goal', B: 'Annual and monthly production goals, lead source strategy, budget, schedule, and accountability measures', C: 'A list of properties the agent wants to personally buy', D: 'The brokerage\'s company-wide goals' }, correct: 'B', explanation: 'A business plan works backward from a GCI (Gross Commission Income) goal: How many closings? How many contracts? How many appointments? How many contacts? What lead sources? What is the budget for each? What does the weekly schedule look like? Agents who write detailed plans significantly outperform those who operate without one.' }
    ]
  },

  {
    id: 'technology-marketing-quiz',
    moduleId: 'technology-marketing',
    title: 'Real Estate Technology & Marketing Quiz',
    description: 'CRM, MLS tools, digital marketing, and tech stack for real estate professionals.',
    difficulty: 'beginner',
    timeLimit: 600,
    questions: [
      { id: 'tm1', text: 'A CRM (Customer Relationship Management) system in real estate is primarily used for:', options: { A: 'Filing state licensing paperwork', B: 'Tracking contacts, follow-up activities, and managing client relationships throughout the sales pipeline', C: 'Running comparative market analyses', D: 'Processing mortgage applications' }, correct: 'B', explanation: 'A CRM centralizes contact information, tracks every interaction, sets follow-up reminders, and manages leads through the pipeline from first contact to closed transaction. Top agents use CRMs to follow up consistently — studies show 80% of sales require 5+ follow-up contacts, but most agents quit after 1–2.' },
      { id: 'tm2', text: 'IDX (Internet Data Exchange) on a real estate agent\'s website allows:', options: { A: 'The agent to accept online payments', B: 'MLS listings to display on the agent\'s personal website so visitors can search properties', C: 'Agents to share commissions electronically', D: 'Automated offer submission for buyers' }, correct: 'B', explanation: 'IDX is an MLS data feed that allows agents to display current MLS listings on their personal websites. It drives traffic (buyers searching for homes visit the site) and captures leads (visitors register to see more details). IDX websites are the foundation of most agent digital lead generation strategies.' },
      { id: 'tm3', text: 'Virtual tours and 3D walkthrough technology (Matterport) benefit listings primarily by:', options: { A: 'Replacing the need for professional photography', B: 'Allowing remote buyers to experience the home\'s layout and flow before visiting in person, attracting more serious showings', C: 'Automatically generating an accurate appraisal', D: 'Reducing the seller\'s closing costs' }, correct: 'B', explanation: 'Virtual tours let buyers pre-qualify themselves — those who request in-person showings after a virtual tour are more likely to be serious. This is especially valuable for relocation buyers, out-of-town investors, and luxury properties. Listings with virtual tours generate significantly more engagement on major listing portals.' },
      { id: 'tm4', text: 'E-signatures (DocuSign, Authentisign) in real estate transactions are legally valid because of:', options: { A: 'The NAR\'s approval of electronic signatures', B: 'The federal E-SIGN Act and UETA (Uniform Electronic Transactions Act) which give electronic signatures the same legal standing as wet signatures', C: 'State real estate commission mandates', D: 'Automatic validity for any document signed digitally' }, correct: 'B', explanation: 'The E-SIGN Act (federal) and UETA (adopted by most states) establish that electronic signatures are legally binding and equivalent to handwritten signatures in most commercial transactions. Real estate contracts signed through DocuSign or similar platforms are fully enforceable. Some documents (like certain state forms) may still require wet signatures.' },
      { id: 'tm5', text: 'A comparative market analysis (CMA) tool in MLS systems helps agents by:', options: { A: 'Automatically setting a property\'s listing price without agent input', B: 'Pulling recent comparable sales data and adjusting for property differences to support pricing recommendations', C: 'Replacing the need for an appraisal in all transactions', D: 'Generating automated offers on behalf of buyers' }, correct: 'B', explanation: 'MLS CMA tools pull comp data, allow agents to select the most relevant comparables, and generate professional reports. They streamline the pricing process but still require agent judgment to select appropriate comps, make adjustments, and interpret market trends. CMAs support agents\' pricing conversations — they are not automatic pricing engines.' }
    ]
  },

  {
    id: 'marketing-quiz',
    moduleId: 'marketing',
    title: 'Real Estate Marketing & Lead Generation Quiz',
    description: 'Listing marketing, digital advertising, content strategy, and building a personal brand.',
    difficulty: 'beginner',
    timeLimit: 600,
    questions: [
      { id: 'mkt1', text: 'Professional photography for real estate listings is important primarily because:', options: { A: 'It is legally required in most states', B: 'Listings with professional photos generate significantly more online views and sell faster and for more money', C: 'It reduces the seller\'s closing costs', D: 'Buyers are legally required to view photos before making offers' }, correct: 'B', explanation: 'Studies consistently show that professional real estate photography leads to 118% more online views and homes selling faster and for higher prices. Since 97% of buyers start their search online, photos are your first showing. Poor photos filter out potential buyers before they ever visit.' },
      { id: 'mkt2', text: 'The primary purpose of a "just listed" and "just sold" postcard campaign to a geographic farm is:', options: { A: 'Meeting legal disclosure requirements', B: 'Building top-of-mind awareness so homeowners think of you when they are ready to sell', C: 'Generating leads from buyers who want those specific homes', D: 'Notifying neighbors of potential traffic disruptions from showings' }, correct: 'B', explanation: 'Just Listed/Just Sold mailers are brand-building tools. They demonstrate market activity, establish you as the active agent in the neighborhood, and keep your name in front of homeowners who may sell in the future. The response rate is low (0.5–2%), but the cumulative effect over 12–24 months of consistency builds significant brand equity.' },
      { id: 'mkt3', text: 'In digital advertising for real estate, "retargeting" refers to:', options: { A: 'Resending the same email to people who didn\'t open it', B: 'Serving ads to people who previously visited your website or engaged with your content', C: 'Targeting the same geographic farm with multiple ad platforms simultaneously', D: 'Adjusting your target audience after poor ad performance' }, correct: 'B', explanation: 'Retargeting uses cookies or pixel tracking to serve ads to people who have already shown interest — visited your website, watched a listing video, or clicked an ad. Retargeting ads have much higher conversion rates than cold audience ads because you\'re reaching warm prospects who already know who you are.' },
      { id: 'mkt4', text: 'A real estate agent\'s "personal brand" primarily consists of:', options: { A: 'The brokerage\'s company logo and colors', B: 'A unique value proposition, consistent messaging, visual identity, and the reputation you build through every client interaction', C: 'The number of social media followers', D: 'NAR membership and professional designations only' }, correct: 'B', explanation: 'Personal brand is why a specific client chooses YOU over every other agent. It is built through your niche, your communication style, your expertise, your values, and every review and referral you earn. Strong personal brands attract inbound leads and referrals, reducing dependence on expensive paid lead generation.' },
      { id: 'mkt5', text: 'Content marketing for real estate agents (blogs, videos, social posts) is most effective when:', options: { A: 'It focuses exclusively on promoting your listings', B: 'It provides genuinely useful market information, buyer/seller education, and neighborhood content that helps your audience — not just self-promotion', C: 'It is published every day regardless of quality', D: 'It uses only industry jargon to demonstrate expertise' }, correct: 'B', explanation: 'Content marketing works on the principle of giving value first. Market reports, neighborhood guides, buyer/seller tips, and local business spotlights attract organic searches, build trust, and position you as the expert. Pure promotional content ("I just listed!") builds no audience loyalty. The ratio should be approximately 80% value / 20% promotion.' }
    ]
  },

  {
    id: 'market-knowledge-quiz',
    moduleId: 'market-knowledge',
    title: 'Market Knowledge Quiz',
    description: 'Reading market conditions, economic indicators, supply and demand, and local market analysis.',
    difficulty: 'intermediate',
    timeLimit: 600,
    questions: [
      { id: 'mk1', text: 'Months of inventory in a real estate market measures:', options: { A: 'How many months it takes to close a transaction', B: 'How long it would take to sell all current listings at the current pace of sales — a key supply/demand indicator', C: 'The average number of months a listing sits unsold', D: 'How many months of mortgage payments a buyer must have in reserves' }, correct: 'B', explanation: 'Months of Inventory = Active Listings ÷ Monthly Sales Rate. Under 4 months = seller\'s market (low supply, prices rise). 4–6 months = balanced market. Over 6 months = buyer\'s market (high supply, prices soften). It\'s the most important single metric for understanding market conditions.' },
      { id: 'mk2', text: 'A leading economic indicator for future real estate demand is:', options: { A: 'Last quarter\'s median home price', B: 'Mortgage application volume and building permit issuance', C: 'Number of real estate agents currently licensed', D: 'Last year\'s property tax revenue' }, correct: 'B', explanation: 'Leading indicators tell you where the market is going, not where it\'s been. Mortgage application volume shows buyer activity 30–60 days ahead of closings. Building permits predict future housing supply. Employment data, wage growth, and migration patterns are also forward-looking demand signals.' },
      { id: 'mk3', text: 'In a seller\'s market, which pricing strategy typically produces the best outcome for sellers?', options: { A: 'List below market value to generate multiple competing offers', B: 'List at a premium well above comparable sales to maximize price', C: 'List at fair market value with strong marketing to attract qualified buyers', D: 'List without a price and conduct an auction' }, correct: 'A', explanation: 'In a hot seller\'s market, strategic underpricing relative to comps generates a bidding war. Multiple competing offers can drive the final price significantly above what a single-buyer negotiation would produce. This is a data-driven strategy — it works in markets with low inventory and high demand. Overpricing in any market, even a seller\'s market, still results in extended DOM.' },
      { id: 'mk4', text: 'The "absorption rate" in real estate is calculated as:', options: { A: 'The percentage of listings that expire without selling', B: 'The number of homes sold per month divided by total active listings', C: 'The rate at which property values increase annually', D: 'The percentage of buyers who qualify for financing' }, correct: 'B', explanation: 'Absorption Rate = Units Sold per Period ÷ Total Available Units. It tells you how fast the market is absorbing (selling) the available supply. A 20% monthly absorption rate means 20% of current listings sell each month. Used interchangeably with months of inventory to characterize supply/demand balance.' },
      { id: 'mk5', text: 'When interest rates rise significantly, the most immediate effect on residential real estate markets is typically:', options: { A: 'Home prices immediately drop by the same percentage as the rate increase', B: 'Reduced buyer affordability which decreases demand, slowing sales and applying downward pressure on prices', C: 'Sellers immediately lower their prices in response', D: 'Rental prices decrease as more people choose to buy' }, correct: 'B', explanation: 'Rising rates increase monthly mortgage payments, reducing the price a buyer can afford. This reduces demand (some buyers are priced out) and slows sales velocity. Prices do not immediately crash — they soften over months. Sellers who have owned long-term often choose not to sell (the "lock-in effect") since they\'d give up low-rate mortgages, which reduces supply and partially offsets price pressure.' }
    ]
  }
];
