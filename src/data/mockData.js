// CyberShield AI - Mock Data & Content for Hackathon Presentation

export const problemCards = [
  {
    id: "investment",
    title: "Investment Scams",
    description: "Fraudulent schemes promising guaranteed high returns, zero-risk, and 'get-rich-quick' setups that drain capital.",
    stats: "Est. loss: $4.6B annually",
    severity: "Critical",
  },
  {
    id: "fake-job",
    title: "Fake Job Scams",
    description: "Exploitative postings targeting job seekers. They request upfront money for onboarding equipment or shipping insurance.",
    stats: "Targeting 1 in 3 seekers",
    severity: "High",
  },
  {
    id: "lottery",
    title: "Lottery Scams",
    description: "Notifications claiming you have won an unsolicited sweepstakes or contest, requiring processing fees or ID verification.",
    stats: "Average loss: $1,200 per victim",
    severity: "Medium",
  },
  {
    id: "phishing",
    title: "Phishing Attempts",
    description: "Malicious messages disguised as Netflix, PayPal, or bank alerts urging credential updates on clone websites.",
    stats: "82% of cyber breaches start here",
    severity: "Critical",
  },
  {
    id: "crypto",
    title: "Crypto Fraud",
    description: "Pump-and-dump coordination, smart contract honeypots, and fake giveaways operating under impersonated celebrity profiles.",
    stats: "Over $1B lost in Web3 in 2025",
    severity: "Critical",
  },
  {
    id: "romance",
    title: "Romance Scams",
    description: "Emotional manipulation using fake personas to build trust, culminating in urgent requests for money or gift card codes.",
    stats: "Average duration: 6+ months",
    severity: "High",
  }
];

export const failureCards = [
  {
    title: "Reactive Detection",
    reason: "Traditional anti-virus and security extensions flag threats only AFTER a URL or address is added to a global blacklist, leaving early victims vulnerable."
  },
  {
    title: "Zero Explanation",
    reason: "When a scanner blocks a link, it provides a black box warning. Users do not learn the indicators of fraud, resulting in repeat offenses."
  },
  {
    title: "Limited Scam Categories",
    reason: "Standard firewalls look for malware files or credit card skimming. They completely miss conversational, psychology-driven text fraud like romance scams."
  },
  {
    title: "Cannot Understand Social Media",
    reason: "Legacy tools fail to parse short-form slang, emojis, direct-message context, and psychological pressure triggers unique to modern platforms."
  },
  {
    title: "No AI Transparency",
    reason: "Current AI detectors rely on opaque deep learning vectors. Security officers and users cannot verify why a message was flagged as high risk."
  },
  {
    title: "No URL Intelligence",
    reason: "Existing tools evaluate URLs strictly by domain age or DNS records, bypassing deep content scanning, redirect-chain analysis, and brand impersonation audits."
  }
];

export const solutionFlow = [
  { step: "User Input", desc: "User copies and pastes a suspicious DM, message, or URL into the CyberShield scanner." },
  { step: "AI Analysis", desc: "Our NLP model parses semantic structures, urgency markers, and linguistic fraud indicators." },
  { step: "Threat Detection", desc: "Cross-references suspicious entities and flags conversational scam matches." },
  { step: "Risk Engine", desc: "Calculates a composite risk score based on multi-layered heuristic features." },
  { step: "Explainable Report", desc: "Generates visual reasons detailing what factors triggered the model flags." },
  { step: "Recommendations", desc: "Provides explicit, step-by-step actions to block, secure, and report the threat." }
];

export const coreFeatures = [
  {
    title: "AI Message Scanner",
    desc: "Uses state-of-the-art NLP to parse conversational tricks, social engineering, and text urgency markers.",
    status: "Active"
  },
  {
    title: "URL Analyzer",
    desc: "Inspects redirect chains, domain age, brand cloning, and checks against phishing databases in real-time.",
    status: "Active"
  },
  {
    title: "Scam Category Detection",
    desc: "Classifies attacks into specific buckets (e.g., job fraud, romance, crypto) to offer custom defense strategies.",
    status: "Active"
  },
  {
    title: "Explainable AI (XAI)",
    desc: "Breaks down deep learning decisions into plain-English reasons, showing the specific phrases that triggered flags.",
    status: "Active"
  },
  {
    title: "Risk Score Generator",
    desc: "Produces a precise risk percentage based on lexical, metadata, and heuristic scoring models.",
    status: "Active"
  },
  {
    title: "Security Dashboard",
    desc: "Monitor localized threat trends, active vectors, and scam types circulating in real-time.",
    status: "Active"
  },
  {
    title: "Scan History",
    desc: "Maintains a secure, localized cache of scanned messages to track changes in scam mechanics over time.",
    status: "Active"
  },
  {
    title: "Browser Extension",
    desc: "Auto-scan incoming DMs and comments directly on X, LinkedIn, Discord, and Telegram.",
    status: "Coming Soon"
  }
];

export const technologyCards = {
  frontend: [
    { name: "React", role: "UI framework for responsive components" },
    { name: "Tailwind CSS", role: "Utility styling for custom glassmorphism" },
    { name: "Framer Motion", role: "Fluid animations & timeline scroll effects" }
  ],
  backend: [
    { name: "FastAPI", role: "High-performance asynchronous Python API gateway" }
  ],
  ai: [
    { name: "DistilBERT", role: "Fine-tuned transformer model for message classification" },
    { name: "Transformers", role: "Hugging Face framework for NLP preprocessing" },
    { name: "Scikit-learn", role: "Feature extraction & metadata heuristic modeling" },
    { name: "XGBoost", role: "Tabular model for compiling multi-layer risk scores" }
  ],
  database: [
    { name: "MongoDB", role: "Document store for localized threats and statistics" }
  ],
  deployment: [
    { name: "Docker", role: "Containerized, repeatable environment builds" },
    { name: "Vercel", role: "Ultra-fast frontend distribution CDN" },
    { name: "Render", role: "Cloud platform hosting the FastAPI microservices" }
  ]
};

export const roadmapTimeline = [
  { phase: "Phase 1", title: "Frontend Foundation", desc: "Deliver production-quality interactive landing & about interfaces demonstrating the Explainable AI product design." },
  { phase: "Phase 2", title: "Backend Services", desc: "Build FastAPI endpoints, implement rate-limiting, secure cors, and build the URL evaluation redirect microservice." },
  { phase: "Phase 3", title: "AI Model Training", desc: "Fine-tune DistilBERT on 50,000+ labeled social media scam messages and integrate explainable SHAP/LIME layers." },
  { phase: "Phase 4", title: "Browser Extension", desc: "Release Chromium & Firefox extensions to overlay real-time risk scores on Twitter/X, Discord, and LinkedIn." },
  { phase: "Phase 5", title: "WhatsApp & Telegram Bots", desc: "Launch automated chat forwarders, letting non-technical users forward questionable messages for instant scanning." },
  { phase: "Phase 6", title: "Deepfake Detection", desc: "Deploy multimodal classifiers to evaluate synthetic voice recordings and AI-generated scam videos." }
];

export const teamMembers = [
  { name: "Aditya", role: "AI Research Engineer & Core NLP Architect" },
  { name: "Shresth", role: "Backend Architect & Cybersecurity Lead" },
  { name: "Prasann", role: "Lead Frontend Architect & UI/UX Designer" },
  { name: "Neeraj", role: "DevOps Lead & Cloud Security Administrator" }
];

export const scanTemplates = [
  {
    label: "Crypto Giveaway Scam",
    type: "message",
    text: "URGENT: Elon Musk just announced a 10,000 BTC giveaway! Send 0.1 BTC to this address to verify your wallet and get 1.0 BTC back instantly: http://musk-giveaway-verified.net. Only 12 spots left!",
    result: {
      category: "Crypto Giveaway Fraud",
      riskScore: 98,
      status: "Critical",
      explanation: [
        "Unrealistic return on investment (10x return instantly)",
        "Artificial urgency framing ('Only 12 spots left!')",
        "Request for cryptocurrency transaction to verify a wallet",
        "Suspicious link pointing to an unregistered third-party domain"
      ],
      recommendations: [
        "Never send cryptocurrency to a 'verification' address",
        "Block the sender profile immediately to stop contact",
        "Report the URL to Google Safe Browsing and the registrar"
      ]
    }
  },
  {
    label: "Fake Work-From-Home Job",
    type: "message",
    text: "Congratulations! Your resume has been selected for our Work From Home Data Entry position. Start immediately. Base salary is $55/hour. To complete onboarding and receive your training laptop, send $150 for shipping insurance to our HR agent via Venmo/CashApp.",
    result: {
      category: "Fake Job Scam",
      riskScore: 92,
      status: "High Risk",
      explanation: [
        "Request for advance fee payment to secure employment",
        "Unusually high salary ($55/hr) for an entry-level task",
        "Payment requested through untraceable personal finance applications"
      ],
      recommendations: [
        "Legitimate employers will never ask you to pay to work",
        "Check the official careers page of the company",
        "Report the hiring manager account to the platform registrar"
      ]
    }
  },
  {
    label: "Lottery Sweepstakes Claim",
    type: "message",
    text: "ALERT: Your mobile number has won £1,500,000 in the UK National Lottery Draw! Contact claims agent Dr. Stephen at claims@uklottery-winner-portal.com with your name, address, and routing code to claim your prize immediately.",
    result: {
      category: "Lottery / Advance Fee Scam",
      riskScore: 96,
      status: "Critical",
      explanation: [
        "Unsolicited sweepstakes win without entry ticket",
        "Request for highly sensitive banking credentials (routing code)",
        "Contact email uses a recently registered, suspicious domain"
      ],
      recommendations: [
        "Do not supply routing codes or bank accounts",
        "Delete the message immediately. Real lotteries do not notify by SMS"
      ]
    }
  },
  {
    label: "Netflix Phishing Link",
    type: "url",
    text: "https://netflix-billing-update-secure-login.com/login",
    result: {
      category: "Phishing URL",
      riskScore: 95,
      status: "Critical",
      explanation: [
        "Impersonation of brand domain ('netflix' string in sub-domain)",
        "Domain was registered less than 24 hours ago",
        "Page hosts copycat landing page designed to skim credentials"
      ],
      recommendations: [
        "Navigate directly to netflix.com on your browser",
        "Do not enter passwords on pages with mismatched URLs"
      ]
    }
  },
  {
    label: "Romance / Military Impersonator",
    type: "message",
    text: "My dearest, I am so glad we connected on here. I am currently deployed on a peacekeeping mission in Yemen, which is very dangerous. I need to buy flight clearance documents to visit you, but the bank accounts are frozen. Can you send $400 in Steam Gift Cards? It is the only way.",
    result: {
      category: "Romance Scam",
      riskScore: 88,
      status: "High Risk",
      explanation: [
        "Uses typical military-deployment backstory to justify separation",
        "Urgent request for payment using non-standard currencies (gift cards)",
        "Accelerated emotional intimacy to bypass healthy boundaries"
      ],
      recommendations: [
        "Never send gift cards or money to someone you have only met online",
        "Perform a reverse image search on the user's profile photo"
      ]
    }
  }
];
