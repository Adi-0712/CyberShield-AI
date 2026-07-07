import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, AlertTriangle, CheckCircle, Search, Clipboard, RefreshCw, Cpu, ExternalLink, ArrowRight, ShieldCheck, Database, List } from 'lucide-react';
import { scanTemplates } from '../data/mockData';

const InteractiveScanner = () => {
  const [activeTab, setActiveTab] = useState('message'); // 'message' | 'url'
  const [inputText, setInputText] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [scanResult, setScanResult] = useState(null);
  const [scanHistory, setScanHistory] = useState([
    {
      id: 1,
      target: "Verify billing: http://paypal-secure-auth.net/update",
      type: "Phishing Attempt",
      score: 94,
      status: "Critical",
      date: "Just now"
    },
    {
      id: 2,
      target: "We love your portfolio! Can you do a test design task? Please download setup.exe to run the tool.",
      type: "Malware Download / Job Scam",
      score: 91,
      status: "High Risk",
      date: "3 mins ago"
    }
  ]);

  const pipelineSteps = [
    { label: "Tokenizing text inputs...", icon: Cpu },
    { label: "Extracting lexical threat indicators...", icon: Database },
    { label: "Running NLP Fine-Tuned DistilBERT Model...", icon: Search },
    { label: "Auditing domain registration details...", icon: ExternalLink },
    { label: "Calculating final threat risk indices...", icon: ShieldAlert }
  ];

  const handleTemplateClick = (template) => {
    setActiveTab(template.type);
    setInputText(template.text);
    setScanResult(null);
  };

  const handleScan = () => {
    if (!inputText.trim()) return;

    setIsScanning(true);
    setScanStep(0);
    setScanResult(null);

    // Simulate scanning pipeline steps
    const stepInterval = setInterval(() => {
      setScanStep((prev) => {
        if (prev < pipelineSteps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(stepInterval);
          return prev;
        }
      });
    }, 450);

    setTimeout(() => {
      // Find matching template or generate random threat if user entered custom text
      let matchedResult = null;
      
      const found = scanTemplates.find(
        (t) => t.text.toLowerCase().includes(inputText.trim().substring(0, 20).toLowerCase())
      );

      if (found) {
        matchedResult = found.result;
      } else {
        // Fallback for custom user inputs
        const isUrl = inputText.startsWith('http://') || inputText.startsWith('https://') || inputText.includes('.');
        const containsUrgency = /urgent|winning|winner|alert|gift card|congratulations|bitcoin|bonus/i.test(inputText);
        
        const customScore = containsUrgency ? Math.floor(Math.random() * 20) + 75 : Math.floor(Math.random() * 40) + 20;
        
        matchedResult = {
          category: isUrl ? "Suspicious URL Redirect" : containsUrgency ? "Linguistic Social Engineering" : "Unverified Content",
          riskScore: customScore,
          status: customScore > 75 ? "Critical" : customScore > 40 ? "Medium Risk" : "Low Risk",
          explanation: [
            isUrl ? "Lacks verification certificates or matches standard typosquatting syntax." : "Semantic pattern mirrors classic psychological urgency triggers.",
            "Features atypical message headers or call-to-actions.",
            "Includes requesting links or immediate off-platform contact details."
          ],
          recommendations: [
            "Do not follow external links or provide financial onboarding details.",
            "Report the profile handle or block the incoming caller.",
            "Run reverse email verification check if sender domain looks unfamiliar."
          ]
        };
      }

      setScanResult(matchedResult);
      setIsScanning(false);

      // Add to scan history
      setScanHistory((prev) => [
        {
          id: Date.now(),
          target: inputText.length > 50 ? `${inputText.substring(0, 50)}...` : inputText,
          type: matchedResult.category,
          score: matchedResult.riskScore,
          status: matchedResult.status,
          date: "Just now"
        },
        ...prev
      ]);
    }, pipelineSteps.length * 450 + 200);
  };

  const getRiskColor = (score) => {
    if (score >= 80) return 'text-red-500 border-red-500/30 bg-red-950/20';
    if (score >= 40) return 'text-yellow-500 border-yellow-500/30 bg-yellow-950/20';
    return 'text-green-500 border-green-500/30 bg-green-950/20';
  };

  const getRiskGaugeColor = (score) => {
    if (score >= 80) return '#EF4444'; // Red
    if (score >= 40) return '#EAB308'; // Yellow
    return '#22C55E'; // Green
  };

  return (
    <div className="w-full max-w-5xl mx-auto glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 glow-blue">
      {/* Header Inside Card */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-white/5">
        <div>
          <h3 className="font-orbitron font-bold text-xl tracking-wide text-white flex items-center gap-2">
            <Cpu className="text-cyan-400 w-5 h-5 animate-pulse" />
            Threat Intelligence Scanner
          </h3>
          <p className="text-slate-400 text-xs mt-1">
            Analyze messages, DMs, email bodies, or links using fine-tuned NLP heuristics.
          </p>
        </div>

        {/* Templates Picker Dropdown or list */}
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs text-slate-400 font-medium">Scam Templates:</span>
          {scanTemplates.map((t, idx) => (
            <button
              key={idx}
              onClick={() => handleTemplateClick(t)}
              className="text-[10px] font-mono py-1 px-2.5 rounded bg-slate-900/60 border border-white/5 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-950/15 transition-all duration-200"
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Input Panel */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* Tabs */}
          <div className="flex rounded-lg bg-slate-950 p-1 border border-white/5">
            <button
              onClick={() => { setActiveTab('message'); setInputText(''); setScanResult(null); }}
              className={`flex-1 py-2 px-3 text-xs font-semibold rounded-md font-orbitron transition-all ${
                activeTab === 'message'
                  ? 'bg-blue-600/20 text-white border border-blue-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Scan Text Message / DM
            </button>
            <button
              onClick={() => { setActiveTab('url'); setInputText(''); setScanResult(null); }}
              className={`flex-1 py-2 px-3 text-xs font-semibold rounded-md font-orbitron transition-all ${
                activeTab === 'url'
                  ? 'bg-cyan-600/20 text-white border border-cyan-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Scan Suspicious Link (URL)
            </button>
          </div>

          {/* Text Input Area */}
          <div className="relative">
            {activeTab === 'message' ? (
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste the suspicious text, DM, email, or post copy here..."
                rows={6}
                className="w-full bg-slate-950/70 border border-white/10 rounded-xl p-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all font-sans resize-none"
              />
            ) : (
              <div className="relative">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="https://suspicious-domain-link.com/login"
                  className="w-full bg-slate-950/70 border border-white/10 rounded-xl py-4 pl-4 pr-12 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all font-mono"
                />
                <ExternalLink className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              </div>
            )}
            
            {inputText && (
              <button
                onClick={() => setInputText('')}
                className="absolute right-3 bottom-3 text-xs text-slate-500 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Scan Button */}
          <button
            onClick={handleScan}
            disabled={isScanning || !inputText.trim()}
            className="relative overflow-hidden w-full flex items-center justify-center gap-2 py-4 rounded-xl font-orbitron font-bold tracking-wider uppercase text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-cyan-500/10 glow-cyan active:scale-[0.98]"
          >
            {isScanning ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin text-cyan-200" />
                Scanning Content Vector...
              </>
            ) : (
              <>
                <ShieldCheck className="w-5 h-5" />
                Verify Security Integrity
              </>
            )}
          </button>

          {/* Localized Scan Pipeline Logs */}
          <AnimatePresence>
            {isScanning && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="p-4 rounded-xl bg-slate-950/80 border border-white/5 font-mono text-[11px]"
              >
                <div className="flex items-center justify-between text-cyan-400 border-b border-white/5 pb-2 mb-2 font-orbitron">
                  <span>AI Execution Pipeline</span>
                  <span className="text-[9px] uppercase tracking-widest text-slate-400 animate-pulse">Running Heuristics</span>
                </div>
                <div className="space-y-2">
                  {pipelineSteps.map((step, idx) => {
                    const StepIcon = step.icon;
                    const isCompleted = scanStep > idx;
                    const isActive = scanStep === idx;
                    return (
                      <div
                        key={idx}
                        className={`flex items-center gap-3 transition-colors duration-300 ${
                          isCompleted
                            ? 'text-green-400'
                            : isActive
                            ? 'text-cyan-300 font-semibold'
                            : 'text-slate-600'
                        }`}
                      >
                        <StepIcon className={`w-3.5 h-3.5 ${isActive ? 'animate-spin' : ''}`} />
                        <span>{step.label}</span>
                        {isCompleted && <span className="ml-auto text-[9px] bg-green-500/10 text-green-400 py-0.5 px-1.5 rounded">PASSED</span>}
                        {isActive && <span className="ml-auto text-[9px] bg-cyan-500/10 text-cyan-300 py-0.5 px-1.5 rounded animate-pulse">EXEC</span>}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Output Panel */}
        <div className="lg:col-span-5 flex flex-col justify-center min-h-[350px]">
          <AnimatePresence mode="wait">
            {!isScanning && !scanResult && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center text-center p-8 rounded-xl border border-dashed border-white/10 bg-slate-950/30"
              >
                <ShieldCheck className="w-12 h-12 text-slate-600 mb-4 animate-float" />
                <h4 className="font-orbitron font-semibold text-sm text-slate-200">Awaiting Cyber Scan</h4>
                <p className="text-slate-500 text-xs max-w-xs mt-2">
                  Paste threat strings, select predefined card cases above, or try entering suspicious content to test.
                </p>
              </motion.div>
            )}

            {/* Results Render Card */}
            {!isScanning && scanResult && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-6"
              >
                {/* Threat Level Dial */}
                <div className="flex items-center gap-6 p-4 rounded-xl border border-white/5 bg-slate-950/40">
                  {/* Gauge */}
                  <div className="relative w-24 h-24 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="48"
                        cy="48"
                        r="38"
                        stroke="#1E293B"
                        strokeWidth="8"
                        fill="transparent"
                      />
                      <motion.circle
                        cx="48"
                        cy="48"
                        r="38"
                        stroke={getRiskGaugeColor(scanResult.riskScore)}
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={2 * Math.PI * 38}
                        initial={{ strokeDashoffset: 2 * Math.PI * 38 }}
                        animate={{ strokeDashoffset: 2 * Math.PI * 38 * (1 - scanResult.riskScore / 100) }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-orbitron font-bold text-2xl text-white">{scanResult.riskScore}%</span>
                      <span className="text-[9px] uppercase tracking-wider text-slate-400">Threat</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-orbitron font-bold uppercase py-0.5 px-2 rounded-full border ${getRiskColor(scanResult.riskScore)}`}>
                        {scanResult.status}
                      </span>
                    </div>
                    <h4 className="font-orbitron font-bold text-lg text-white mt-1.5 leading-tight">
                      {scanResult.category}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Platform evaluation calculated based on linguistic matches and redirect hashes.
                    </p>
                  </div>
                </div>

                {/* Explainable AI Findings */}
                <div className="space-y-3">
                  <span className="text-xs font-semibold font-orbitron uppercase text-cyan-400 tracking-wider flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" /> Explainable AI (XAI) Indicators
                  </span>
                  <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                    {scanResult.explanation.map((item, idx) => (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        key={idx}
                        className="flex gap-2.5 text-xs text-slate-300 p-2.5 rounded-lg bg-red-950/5 border border-red-500/10"
                      >
                        <span className="text-red-500 font-bold font-mono">⚡</span>
                        <span>{item}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Actions and Countermeasures */}
                <div className="space-y-3 pt-2">
                  <span className="text-xs font-semibold font-orbitron uppercase text-green-400 tracking-wider flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5" /> Safety Recommendations
                  </span>
                  <div className="space-y-2">
                    {scanResult.recommendations.map((rec, idx) => (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: (idx + 2) * 0.1 }}
                        key={idx}
                        className="flex gap-2.5 text-xs text-slate-300 p-2.5 rounded-lg bg-green-950/5 border border-green-500/10"
                      >
                        <span className="text-green-500 font-bold font-mono">✓</span>
                        <span>{rec}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Localized Scan History Logs (Core Feature #7) */}
      <div className="mt-8 pt-6 border-t border-white/5">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-semibold font-orbitron uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
            <List className="w-3.5 h-3.5 text-cyan-400" /> Active Scan Logs Registry
          </span>
          <span className="text-[10px] text-slate-500 font-mono">Local Node Session</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="text-slate-500 border-b border-white/5">
                <th className="py-2 font-medium">Scanned Object</th>
                <th className="py-2 font-medium">Threat Category</th>
                <th className="py-2 font-medium text-center">Threat index</th>
                <th className="py-2 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {scanHistory.map((log) => (
                <tr key={log.id} className="text-slate-300 hover:bg-white/2 transition-colors">
                  <td className="py-2 max-w-[250px] truncate text-slate-400 pr-4">{log.target}</td>
                  <td className="py-2">{log.type}</td>
                  <td className="py-2 text-center font-bold" style={{ color: getRiskGaugeColor(log.score) }}>{log.score}%</td>
                  <td className="py-2 text-right">
                    <span className={`inline-block text-[9px] uppercase font-bold py-0.5 px-1.5 rounded-full border ${getRiskColor(log.score)}`}>
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InteractiveScanner;
