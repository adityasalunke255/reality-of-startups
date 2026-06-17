export const assessmentQuestions = [
  // ── Step 0: Problem Validation ──
  {
    category: "Problem Validation",
    questions: [
      {
        id: "problem_desc",
        type: "text",
        label: "Describe the core problem your startup solves.",
        placeholder: "e.g., Small businesses waste 10+ hours/week on manual invoicing...",
      },
      {
        id: "problem_urgency",
        type: "select",
        label: "How urgent is this problem for your target users?",
        options: [
          { value: "critical", label: "Critical — They need a solution immediately", score: 25 },
          { value: "important", label: "Important — It's a top-5 pain point", score: 20 },
          { value: "moderate", label: "Moderate — They'd like a solution eventually", score: 10 },
          { value: "low", label: "Low — It's a minor inconvenience", score: 5 },
        ],
      },
      {
        id: "market_size",
        type: "select",
        label: "What is the estimated size of your target market?",
        options: [
          { value: "large", label: "Large — 10M+ potential users", score: 25 },
          { value: "medium", label: "Medium — 1M–10M potential users", score: 20 },
          { value: "small", label: "Small — 100K–1M potential users", score: 15 },
          { value: "niche", label: "Niche — Under 100K potential users", score: 10 },
        ],
      },
      {
        id: "existing_solutions",
        type: "text",
        label: "How do people currently solve this problem without your product?",
        placeholder: "e.g., They use spreadsheets, hire accountants, or just tolerate it...",
      },
    ],
  },
  // ── Step 1: Customer Validation ──
  {
    category: "Customer Validation",
    questions: [
      {
        id: "interviews_count",
        type: "select",
        label: "How many potential customers have you interviewed about this problem?",
        options: [
          { value: "many", label: "20+ conversations", score: 25 },
          { value: "some", label: "5–20 conversations", score: 20 },
          { value: "few", label: "1–5 conversations", score: 10 },
          { value: "none", label: "None yet", score: 2 },
        ],
      },
      {
        id: "interview_insights",
        type: "text",
        label: "What's the most surprising thing you learned from talking to users?",
        placeholder: "e.g., They actually care more about speed than price...",
      },
      {
        id: "willingness_to_pay",
        type: "select",
        label: "Have any potential customers expressed willingness to pay?",
        options: [
          { value: "prepaid", label: "Yes — Some have already pre-paid or signed LOIs", score: 25 },
          { value: "verbal", label: "Yes — Verbal commitment or strong interest", score: 18 },
          { value: "maybe", label: "Maybe — They said 'it depends on the product'", score: 10 },
          { value: "no", label: "No — Haven't asked or no interest", score: 3 },
        ],
      },
    ],
  },
  // ── Step 2: Competition ──
  {
    category: "Competition",
    questions: [
      {
        id: "competitor_count",
        type: "select",
        label: "How many direct competitors exist in your space?",
        options: [
          { value: "none", label: "None that I've found", score: 10 },
          { value: "few", label: "1–3 competitors", score: 20 },
          { value: "several", label: "4–10 competitors", score: 15 },
          { value: "crowded", label: "10+ competitors (crowded market)", score: 8 },
        ],
      },
      {
        id: "differentiator",
        type: "text",
        label: "What is your unfair advantage or key differentiator?",
        placeholder: "e.g., Proprietary AI model, exclusive partnerships, domain expertise...",
      },
      {
        id: "moat",
        type: "select",
        label: "How defensible is your competitive advantage?",
        options: [
          { value: "strong", label: "Very strong — Patents, network effects, or proprietary tech", score: 25 },
          { value: "moderate", label: "Moderate — Brand, expertise, or first-mover advantage", score: 18 },
          { value: "weak", label: "Weak — Could be replicated within 6 months", score: 10 },
          { value: "none", label: "None — Purely execution-based", score: 5 },
        ],
      },
    ],
  },
  // ── Step 3: Business Model ──
  {
    category: "Business Model",
    questions: [
      {
        id: "monetization",
        type: "select",
        label: "What is your primary monetization strategy?",
        options: [
          { value: "subscription", label: "SaaS / Subscription", score: 22 },
          { value: "transaction", label: "Transaction / Marketplace fees", score: 20 },
          { value: "freemium", label: "Freemium with premium upsell", score: 18 },
          { value: "advertising", label: "Advertising / Data", score: 12 },
          { value: "unsure", label: "Not sure yet", score: 5 },
        ],
      },
      {
        id: "pricing_validation",
        type: "text",
        label: "How did you determine your price point? Have you tested it?",
        placeholder: "e.g., Benchmarked against competitors, ran surveys, tested MVP pricing...",
      },
      {
        id: "unit_economics",
        type: "select",
        label: "Do you understand your unit economics (CAC, LTV, margins)?",
        options: [
          { value: "detailed", label: "Yes — I have detailed projections with data", score: 25 },
          { value: "estimated", label: "Roughly — I have estimates based on research", score: 18 },
          { value: "vague", label: "Vaguely — I know the general direction", score: 10 },
          { value: "no", label: "No — Haven't calculated these yet", score: 3 },
        ],
      },
    ],
  },
  // ── Step 4: Founder Readiness ──
  {
    category: "Founder Readiness",
    questions: [
      {
        id: "time_commitment",
        type: "select",
        label: "How many hours per week can you commit to this venture?",
        options: [
          { value: "fulltime", label: "40+ hours (full-time)", score: 25 },
          { value: "significant", label: "20–40 hours", score: 20 },
          { value: "parttime", label: "10–20 hours", score: 12 },
          { value: "minimal", label: "Under 10 hours", score: 5 },
        ],
      },
      {
        id: "domain_experience",
        type: "select",
        label: "Do you have relevant domain experience in this industry?",
        options: [
          { value: "expert", label: "Yes — 5+ years of deep expertise", score: 25 },
          { value: "experienced", label: "Some — 1–5 years in a related field", score: 18 },
          { value: "learning", label: "Minimal — Currently learning the space", score: 10 },
          { value: "none", label: "None — Completely new to me", score: 5 },
        ],
      },
      {
        id: "why_you",
        type: "text",
        label: "Why are you the right person to build this? What's your story?",
        placeholder: "e.g., I experienced this problem firsthand while working at...",
      },
      {
        id: "runway",
        type: "select",
        label: "How long can you sustain yourself financially while building this?",
        options: [
          { value: "long", label: "12+ months of runway", score: 25 },
          { value: "medium", label: "6–12 months", score: 20 },
          { value: "short", label: "3–6 months", score: 12 },
          { value: "none", label: "Less than 3 months", score: 5 },
        ],
      },
    ],
  },
];
