import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, X, Send, BookOpen, AlertTriangle, ArrowRight } from 'lucide-react';

// Predefined Cybersecurity Knowledge Base with 50+ questions and responses
const KNOWLEDGE_BASE = {
  // 1. Phishing
  "what is phishing?": "Phishing is a cyber attack where scammers impersonate trusted entities (like banks, delivery agencies, or social media sites) to trick individuals into revealing sensitive credentials, passwords, or financial details.",
  "how to identify a phishing email?": "Identify phishing emails by looking for sender address mismatches, generic greetings, urgent or threatening calls to action, spelling errors, unsolicited attachments, and links that direct to unverified domains.",
  "what should i do if i clicked a phishing link?": "If you clicked a phishing link: 1) Immediately disconnect from the internet, 2) Run a comprehensive malware scan, 3) Change passwords for all vulnerable accounts, and 4) Enable Multi-Factor Authentication (MFA).",
  "what is spear phishing?": "Spear phishing is a highly targeted attack where scammers research a specific individual or organization to craft customized, realistic messages, making them much harder to detect than generic phishing.",
  "what is smishing?": "Smishing is phishing carried out via SMS text messages. Scammers send fake package alerts or account lock warnings containing links designed to harvest credentials or install spyware.",
  "what is vishing?": "Vishing is voice phishing where scammers call and verbally impersonate support agents or bank officials, using social engineering to harvest codes, PINs, or personal identity details.",

  // 2. QR Fraud
  "how do qr scams work?": "QR scams (Quishing) occur when fraudsters paste malicious QR codes over legitimate ones or send them online. Scanning them routes victims to cloned portal checkouts or prompts unauthorized UPI payments.",
  "can scanning a qr code steal my money?": "Scanning a QR code can prompt you to approve a transaction or route you to a spoofed merchant. Always verify the recipient name and payment amount in your transaction app before entering a PIN.",
  "how do i scan qr codes safely?": "Scan QR codes safely by using a reader that previews the URL, avoiding QR codes on public flyers or unknown messages, and remembering that you never need to enter a UPI PIN to receive money.",
  "what is quishing?": "Quishing is a phishing vector that uses QR codes in emails or attachments. It bypasses email security filters since filters scan text, not images, forcing the victim to scan the code with their mobile device.",

  // 3. Telegram & WhatsApp Fraud
  "why do scammers want me to move to telegram?": "Scammers route chats to Telegram or WhatsApp because these channels offer high anonymity, self-destructing messages, and lack transaction checks, making recovery and tracking nearly impossible.",
  "what are vip investment groups on telegram?": "VIP investment groups are fraudulent channels where admins share doctored charts and fake trading testimonials to pressure members into sending crypto or cash for guaranteed daily returns.",
  "how to stay safe on telegram?": "Stay safe by setting Telegram privacy to restrict group additions to 'Contacts Only', hiding your phone number, blocking unverified investment brokers, and never sending payments to strangers.",

  // 4. Investment Scam
  "what is a high-yield investment scam?": "High-yield investment scams promise unusually high returns with zero risk. They operate as Ponzi schemes, paying older members with money from new recruits until the scheme collapses.",
  "how to identify fake investment sites?": "Spot fake investment portals by verifying registration with regulatory bodies (like SEC/SEBI), reading independent reviews, checking for valid physical addresses, and avoiding claims like 'double your cash in 48 hours'.",
  "what is a pig butchering scam?": "A pig butchering scam is a long-term fraud where scammers build online romance or friendships, guide victims to invest in manipulated trading websites, and block their accounts once large deposits are made.",

  // 5. Lottery Scam
  "how do lottery scams work?": "Lottery scams notify victims that they won a massive lottery or raffle they never entered. Fraudsters request upfront payments for 'processing fees', 'clearance certificates', or 'taxes' before the prize is released.",
  "how do i know a lottery win notification is fake?": "If you never bought a ticket, it is a scam. Legitimate lotteries never require winners to pay advance fees or taxes to claim prizes.",
  "what is a sweepstakes scam?": "Sweepstakes scams claim you won a prize draw but demand that you purchase gift cards, send cash, or buy merchandise to release the winnings.",

  // 6. Banking Fraud & UPI Scam
  "what is upi fraud?": "UPI fraud involves scammers sending a 'Request Money' (collect request) to a victim, masquerading as a payment payout. The victim enters their PIN, unwittingly sending money instead of receiving it.",
  "should i enter my upi pin to receive a payment?": "No. You never need to enter your UPI PIN to receive money. PIN entries are strictly for authorizing outgoing payments or checking your account balance.",
  "what is kyc verification fraud?": "KYC fraud occurs when scammers send fake alerts stating your bank account or SIM card will be blocked unless you immediately verify KYC data via a provided phishing link.",
  "what is aadhaar/pan card fraud?": "Aadhaar/PAN card fraud involves scammers using stolen identity cards to secure loan disbursements, open mule bank accounts, or register fake entities in your name.",
  "how can i report a fraudulent bank transaction?": "Contact your bank's fraud support immediately to freeze accounts. File an official complaint on the national cybercrime reporting gateway within 24 hours of the incident.",
  "what is a refund scam?": "Refund scams claim you are owed a refund. The scammer requests remote computer access (via AnyDesk/TeamViewer) to complete the credit but instead steals passwords or executes hidden bank transfers.",

  // 7. OTP Scam
  "what is an otp scam?": "OTP scams happen when fraudsters call, claiming to be customer service or bank personnel, asking you to share the One-Time Password sent to your phone to hijack your account or authorize transactions.",
  "why is sharing otp dangerous?": "Sharing an OTP (One-Time Password) is dangerous because it bypasses multi-factor authentication, letting attackers instantly reset passwords, access bank portals, or authorize payments.",
  "what is sim swapping?": "SIM swapping involves scammers convincing your mobile operator to port your phone number to a SIM card they control, allowing them to intercept your SMS authentication codes (OTPs).",

  // 8. Identity Theft & Social Engineering
  "what is social engineering?": "Social engineering is the psychological manipulation of individuals into disclosing sensitive information. It targets human trust, curiosity, fear, or urgency rather than coding exploits.",
  "what is identity theft?": "Identity theft is the unauthorized acquisition and use of someone else's personal identity credentials (SSN, Aadhaar, PAN, birth dates) to commit financial fraud or cybercrime.",
  "how do scammers use social media for scams?": "Scammers scan public social profiles to harvest answers to security questions, impersonate friends in fake emergencies, or spread malicious links to your contact network.",

  // 9. Fake Recruiters & Job Scams
  "how do job scams work?": "Job scams advertise lucrative remote positions (like simple review posting) and require applicants to pay upfront registration charges, certification fees, or equipment shipping costs.",
  "what are warning signs of a fake job offer?": "Warning signs include: offers received without formal interviews, communication entirely via chat apps, generic recruiter emails (Gmail/Outlook), and demands for training/laptop security deposits.",
  "why do fake recruiters ask for security deposits?": "Fake recruiters request security deposits or registration fees simply to steal your money, severing contact as soon as the online payment is cleared.",

  // 10. Cyber Hygiene & Safety
  "what makes a password secure?": "A secure password contains at least 12 characters, mixes numbers, uppercase and lowercase letters, symbols, avoids personal words or dates, and is unique to that specific account.",
  "why should i not reuse passwords?": "Reusing passwords means if one site suffers a security breach, attackers can use those leaked credentials to access all your other accounts (credential stuffing).",
  "what is a password manager?": "A password manager is a secure digital vault that generates, encrypts, and auto-fills unique, strong passwords for all your online accounts, requiring you to remember only one master key.",
  "what is two-factor authentication (2fa)?": "Two-factor authentication adds a second verification step to passwords—such as an authenticator code or hardware key—verifying that you are the physical owner of the account.",
  "which 2fa method is most secure?": "Authenticator apps (Google Authenticator, Duo) or physical hardware keys (YubiKey) are highly secure, as they cannot be intercepted via SIM swapping or SMS routing.",
  "what is safe browsing?": "Safe browsing involves checking sites for HTTPS protocols, avoiding suspicious download portals, ignoring alerts that claim your system is infected, and using robust ad/script blockers.",
  "is public wifi safe?": "No. Public WiFi networks are unencrypted, allowing attackers on the same network to capture your session cookies, credentials, or traffic details (Man-in-the-Middle attacks). Use a VPN when connecting.",
  "what is a vpn?": "A Virtual Private Network (VPN) encrypts all outgoing and incoming internet traffic from your device, shielding your data from intercept on unsecure networks.",
  "what is malware?": "Malware is malicious software (viruses, spyware, ransomware, trojans) designed to damage systems, harvest sensitive files, or track activities without user authorization.",
  "how to protect my device from malware?": "Protect devices by keeping operating systems patched, running reliable antivirus software, downloading files exclusively from official stores, and never opening suspicious email attachments.",
  "what is ransomware?": "Ransomware is malware that encrypts files on a device, with the attacker demanding a ransom payment in cryptocurrency in exchange for the decryption key.",
  "should i pay the ransom if infected by ransomware?": "No. Security experts advise against paying ransom, as it does not guarantee decryption, funds further cybercriminal actions, and flags you as a profitable target.",
  "what are cookies?": "Cookies are tiny browser text files tracking website preferences or session states. Hackers can steal session cookies to hijack your active accounts without needing your password.",
  "what is https?": "HTTPS (Hypertext Transfer Protocol Secure) encrypts communication channels between your browser and the website, preventing local network sniffing. Never submit passwords on HTTP sites.",
  "what is a firewall?": "A firewall is a network security system that filters incoming and outgoing network traffic based on preset security rules, blocking malicious packets from entering your system.",
  "how to identify online shopping scams?": "Spot online shopping scams by checking for unrealistically cheap prices, missing returns policies, lack of contact info, and checkout portals that restrict payments to bank transfers or gift cards.",
  "what is data privacy?": "Data privacy defines your right to govern how your personal data is collected, processed, and stored by organizations, preventing unauthorized third-party tracking.",
  "how do i check if my account was compromised?": "Check if your email or phone has been compromised by using verified data breach search engines like 'Have I Been Pwned' to locate public leaks.",
  "why is system updating important?": "System updates patch critical, newly discovered code vulnerabilities that hackers exploit. Delaying updates leaves your device vulnerable to zero-day attacks.",
  "what is cyber awareness?": "Cyber awareness is the level of understanding an individual holds regarding digital security risks, warning indicators, and protective actions required to stay secure online."
};

const CyberAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [activeTab, setActiveTab] = useState('message');
  const [activeThreatSuggestion, setActiveThreatSuggestion] = useState(null);

  const messagesEndRef = useRef(null);

  // Quick Action Chips
  const QUICK_ACTIONS = [
    "What is phishing?",
    "How do QR scams work?",
    "How to identify fake jobs?",
    "How to stay safe online?",
    "Explain OTP fraud.",
    "What is social engineering?",
    "Safe password tips.",
    "How do investment scams work?"
  ];

  // Load initial welcome message
  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        sender: 'assistant',
        text: `Hello!\n\nI'm your Cyber Security Assistant. I can help explain:\n\n• Phishing attacks\n• Fake jobs\n• QR scams\n• Telegram scams\n• Banking fraud\n• Investment scams\n• Password safety\n• Safe browsing\n• Cybersecurity best practices\n\nHow can I help today?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, []);

  // Listen for navigation tab changes and threat detection events
  useEffect(() => {
    const handleTabChanged = (e) => {
      if (e.detail && e.detail.tab) {
        setActiveTab(e.detail.tab);
      }
    };

    const handleScanCompleted = (e) => {
      if (e.detail && e.detail.result) {
        const res = e.detail.result;
        if (res.threatScore > 20 && res.category !== "Safe") {
          setActiveThreatSuggestion({
            category: res.category,
            explanation: res.aiExplanation || res.explanation || "This content contains key indicators linked to known social engineering scams.",
            score: res.threatScore
          });
        } else {
          setActiveThreatSuggestion(null);
        }
      }
    };

    window.addEventListener('sec-shield-tab-changed', handleTabChanged);
    window.addEventListener('sec-shield-scan-completed', handleScanCompleted);

    // Escape key closes chat
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('sec-shield-tab-changed', handleTabChanged);
      window.removeEventListener('sec-shield-scan-completed', handleScanCompleted);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Auto scroll to bottom when new messages arrive
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  // Handle Question Query
  const handleQuery = (queryText) => {
    if (!queryText.trim()) return;

    // 1. Add user message
    const userMsg = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    // 2. Lookup predefined answer
    setTimeout(() => {
      const cleanQuery = queryText.toLowerCase().trim().replace(/[?.,!]/g, "");
      let answer = "";

      const matchedKey = Object.keys(KNOWLEDGE_BASE).find(key => {
        return cleanQuery.includes(key) || key.includes(cleanQuery);
      });

      if (matchedKey) {
        answer = KNOWLEDGE_BASE[matchedKey];
      } else {
        if (cleanQuery.includes("phishing") || cleanQuery.includes("email") || cleanQuery.includes("link")) {
          answer = KNOWLEDGE_BASE["what is phishing?"];
        } else if (cleanQuery.includes("qr") || cleanQuery.includes("scan")) {
          answer = KNOWLEDGE_BASE["how do qr scams work?"];
        } else if (cleanQuery.includes("telegram") || cleanQuery.includes("channel") || cleanQuery.includes("group")) {
          answer = KNOWLEDGE_BASE["why do scammers want me to move to telegram?"];
        } else if (cleanQuery.includes("investment") || cleanQuery.includes("returns") || cleanQuery.includes("money")) {
          answer = KNOWLEDGE_BASE["what is a high-yield investment scam?"];
        } else if (cleanQuery.includes("lottery") || cleanQuery.includes("won") || cleanQuery.includes("prize")) {
          answer = KNOWLEDGE_BASE["how do lottery scams work?"];
        } else if (cleanQuery.includes("bank") || cleanQuery.includes("upi") || cleanQuery.includes("payment")) {
          answer = KNOWLEDGE_BASE["what is upi fraud?"];
        } else if (cleanQuery.includes("otp") || cleanQuery.includes("code") || cleanQuery.includes("swapping")) {
          answer = KNOWLEDGE_BASE["what is an otp scam?"];
        } else if (cleanQuery.includes("job") || cleanQuery.includes("recruiter") || cleanQuery.includes("fee")) {
          answer = KNOWLEDGE_BASE["how do job scams work?"];
        } else if (cleanQuery.includes("password") || cleanQuery.includes("manager") || cleanQuery.includes("hygiene")) {
          answer = KNOWLEDGE_BASE["what makes a password secure?"];
        } else if (cleanQuery.includes("wifi") || cleanQuery.includes("vpn") || cleanQuery.includes("public")) {
          answer = KNOWLEDGE_BASE["is public wifi safe?"];
        } else {
          answer = "I'm a cybersecurity awareness guide. I can help explain phishing, QR fraud, Telegram fraud, investment/lottery schemes, UPI PIN safety, OTP scams, fake recruiters, or password guidelines. Could you rephrase your question to target one of these areas?";
        }
      }

      const assistantMsg = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 900);
  };

  // Handle Threat Explanation Suggestion Click
  const handleThreatExplanationClick = () => {
    if (!activeThreatSuggestion) return;
    
    const suggestion = activeThreatSuggestion;
    setActiveThreatSuggestion(null);

    const promptText = `Explain why the ${suggestion.category} was flagged.`;
    const userMsg = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: promptText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const detailedAnswer = `This content was flagged with a risk score of ${suggestion.score}% (${suggestion.category}).\n\nSecurity Insights:\n${suggestion.explanation}\n\nCyber Protection Tip: Never click on unverified external URLs, do not input passwords, and never share validation OTPs.`;
      
      const assistantMsg = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: detailedAnswer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 900);
  };

  const getContextSuggestion = () => {
    if (activeTab === 'message') return "Need help understanding scam messages?";
    if (activeTab === 'qr') return "Want to know how QR fraud works?";
    if (activeTab === 'job') return "Unsure if a job offer is genuine?";
    return null;
  };

  const contextSuggestion = getContextSuggestion();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* 1. Floating Chat Panel Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="w-[320px] xs:w-[380px] sm:w-[420px] h-[580px] rounded-2xl border border-cyan-500/20 bg-slate-950/85 backdrop-blur-lg flex flex-col overflow-hidden shadow-[0_10px_40px_rgba(6,182,212,0.25)] mb-4"
          >
            {/* Header */}
            <div className="p-4 bg-slate-900/80 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-cyan-500/10">
                  <Shield className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h4 className="font-orbitron font-bold text-sm text-white flex items-center gap-1.5">
                    🛡️ Cyber Assistant
                  </h4>
                  <p className="text-[10px] font-mono text-cyan-400">Powered by CyberShield Intelligence</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages Log */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 scrollbar-thin scrollbar-thumb-white/5">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`p-3 rounded-xl text-xs font-sans leading-relaxed whitespace-pre-line ${
                      msg.sender === 'user' 
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-br-none shadow-md' 
                        : 'bg-slate-900/60 border border-white/5 text-slate-200 rounded-bl-none'
                    }`}>
                      {msg.text}
                    </div>
                    <span className="text-[9px] text-slate-500 font-mono mt-1 px-1">{msg.timestamp}</span>
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-slate-900/60 border border-white/5 p-3 rounded-xl rounded-bl-none flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Context Prompts/Suggestions Block */}
            <div className="px-4 py-2 bg-slate-900/20 space-y-1.5">
              {activeThreatSuggestion && (
                <button
                  onClick={handleThreatExplanationClick}
                  className="w-full flex items-center justify-between gap-2 p-2 rounded-lg bg-red-950/20 hover:bg-red-950/30 border border-red-500/20 text-red-300 transition-all text-[11px] text-left"
                >
                  <div className="flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
                    <span>I noticed this content appears suspicious. Would you like me to explain why it was flagged?</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
                </button>
              )}

              {contextSuggestion && (
                <button
                  onClick={() => handleQuery(contextSuggestion)}
                  className="w-full flex items-center justify-between gap-2 p-2 rounded-lg bg-cyan-950/10 hover:bg-cyan-950/20 border border-cyan-500/10 text-cyan-300 transition-all text-[11px] text-left"
                >
                  <div className="flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-cyan-500 flex-shrink-0" />
                    <span>{contextSuggestion}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
                </button>
              )}
            </div>

            {/* Quick Action Buttons list */}
            <div className="px-4 py-2 border-t border-white/5 bg-slate-900/40 flex items-center gap-2 overflow-x-auto scrollbar-none whitespace-nowrap">
              {QUICK_ACTIONS.map((action, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuery(action)}
                  className="px-3 py-1.5 rounded-full bg-slate-900 border border-white/10 hover:border-cyan-500/30 text-[10px] text-slate-300 hover:text-white transition-all font-mono"
                >
                  {action}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form 
              onSubmit={(e) => { e.preventDefault(); handleQuery(inputText); }}
              className="p-3 border-t border-white/5 bg-slate-900/80 flex items-center gap-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask about phishing, QR fraud, OTPs..."
                className="flex-1 bg-slate-950/70 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/40 font-sans"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="w-8 h-8 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 disabled:opacity-40 flex items-center justify-center text-white hover:from-blue-500 hover:to-cyan-400 transition-all shadow-md shadow-cyan-500/10"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Floating Circular Pulse Button */}
      <motion.div 
        className="relative group cursor-pointer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Hover expanding container */}
        <div className="absolute right-0 bottom-full mb-3 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 w-52 sm:w-60">
          <div className="glass-panel p-3.5 rounded-xl border border-cyan-500/30 bg-slate-950/90 text-left shadow-[0_4px_20px_rgba(6,182,212,0.2)]">
            <h5 className="font-orbitron font-bold text-xs text-white flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-cyan-400" /> Cyber Assistant
            </h5>
            <p className="text-[10px] text-slate-300 font-sans mt-1 leading-relaxed">
              Need help identifying a scam? Click to ask anything.
            </p>
          </div>
        </div>

        {/* Floating circular button itself */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full bg-slate-950/80 backdrop-blur-md border border-cyan-500/30 flex items-center justify-center text-cyan-400 hover:text-white shadow-[0_0_20px_rgba(6,182,212,0.25)] hover:shadow-cyan-500/40 hover:border-cyan-400/50 transition-all group-hover:rotate-6 relative overflow-hidden"
          title="Want to ask anything?"
        >
          {/* Pulse animations rings */}
          <span className="absolute inset-0 rounded-full border border-cyan-400/30 animate-pulse duration-1000"></span>
          <Shield className="w-6 h-6 animate-float" />
        </button>
      </motion.div>

    </div>
  );
};

export default CyberAssistant;
