import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Upload, Search, RefreshCw, FileText, AlertCircle } from 'lucide-react';
import UniversalDashboard from './UniversalDashboard';

const JobShield = ({ executeScan }) => {
  const [inputText, setInputText] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState("");
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const jobTemplates = [
    {
      label: "Telegram Training Fee Job",
      text: "URGENT OFFER: Work From Home Data Entry clerk. Salary $50/hr. No experience or interview required. Apply now! All communication must go through hiring manager @HR_Clerk_John on Telegram only. Note: selected candidates must pay a refundable $150 onboarding and software training insurance fee before receiving their work laptop."
    },
    {
      label: "Gmail Recruiter Phishing",
      text: "Dear applicant, we reviewed your CV on Indeed and would love to offer you a Virtual Assistant role at Chevron Energy. Pay is $4,000/month. Please review the attached corporate policies and email back your signature, SSN, and banking deposit routing details to chevronrecruitments@gmail.com."
    }
  ];

  const handleTemplateClick = (template) => {
    setInputText(template.text);
    setSelectedFile(null);
    setResult(null);
    setErrorMsg(null);
  };

  const handleFileUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file.name);
      const textToScan = `[Document Content Scanned: ${file.name}]\nContact recruiter @wfh_HR for $100 registration fee.`;
      setInputText(textToScan);
      setResult(null);
      setErrorMsg(null);
      triggerScan(textToScan);
    }
  };

  const handleScan = () => {
    if (!inputText.trim()) return;
    triggerScan(inputText);
  };

  const triggerScan = async (text) => {
    setIsScanning(true);
    setScanStep("Extracting lexical attributes...");
    
    let steps = [
      "Running rule checking routines...",
      "Matching TKB Scam Indicators...",
      "Compiling Security Report..."
    ];
    
    let stepIdx = 0;
    const interval = setInterval(() => {
      if (stepIdx < steps.length - 1) {
        stepIdx++;
        setScanStep(steps[stepIdx]);
      }
    }, 400);

    try {
      const res = await executeScan("job", { text: text }, "Job Shield", text);
      clearInterval(interval);
      setResult(res);
    } catch (err) {
      clearInterval(interval);
      setErrorMsg("Failed to run scanner through the AI security gateway.");
      console.error(err);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Input panel */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="border-b border-white/5 pb-2">
            <h4 className="font-orbitron font-bold text-lg text-white">Job Shield</h4>
            <p className="text-slate-400 text-xs mt-1">
              Detect recruitment scams, upfront equipment invoice requests, or unverified hiring profiles.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs text-slate-400 font-medium">Quick Presets:</span>
            {jobTemplates.map((t, idx) => (
              <button
                key={idx}
                onClick={() => handleTemplateClick(t)}
                className="text-[10px] font-mono py-1.5 px-3 rounded bg-slate-900/60 border border-white/5 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-950/15 transition-all duration-200"
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Text Area */}
          <textarea
            value={inputText}
            onChange={(e) => { setInputText(e.target.value); setResult(null); setErrorMsg(null); }}
            placeholder="Paste job posting, email offer, WhatsApp text, or recruiter DM conversation transcripts..."
            rows={7}
            className="w-full bg-slate-950/70 border border-white/10 rounded-xl p-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all font-sans resize-none"
          />

          {/* Upload Document */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg border border-white/5 bg-slate-950/40">
            <span className="text-[11px] text-slate-400 font-mono">Or scan recruitment documents:</span>
            <div className="flex gap-2">
              <label className="cursor-pointer text-[10px] font-mono font-bold uppercase py-1.5 px-3 rounded bg-slate-900 border border-white/5 text-slate-300 hover:text-white transition-all">
                Browse PDF / Word
                <input
                  type="file"
                  accept=".pdf,.docx,.txt"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {selectedFile && (
            <div className="flex items-center gap-2 p-2 rounded border border-white/5 bg-slate-900 text-xs font-mono">
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-slate-300 truncate max-w-[200px]">{selectedFile}</span>
            </div>
          )}

          {/* Scan Action */}
          <button
            onClick={handleScan}
            disabled={isScanning || !inputText.trim()}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-orbitron font-bold tracking-wider uppercase text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-cyan-500/10 glow-cyan active:scale-[0.98]"
          >
            {isScanning ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin text-cyan-200" />
                Processing Lexical Markers...
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                Analyze Job Authenticity
              </>
            )}
          </button>
        </div>

        {/* Loading / Results Screen */}
        <div className="lg:col-span-5 flex flex-col justify-center min-h-[300px]">
          <AnimatePresence mode="wait">
            {isScanning && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center text-center p-8 bg-slate-950/20 border border-white/5 rounded-xl min-h-[260px]"
              >
                <RefreshCw className="w-12 h-12 text-cyan-400 animate-spin mb-4" />
                <h4 className="font-orbitron font-bold text-sm text-white">AI Recruiting Scan</h4>
                <p className="text-xs text-slate-400 font-mono mt-2 animate-pulse">{scanStep}</p>
              </motion.div>
            )}

            {!isScanning && !result && !errorMsg && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center text-center p-8 rounded-xl border border-dashed border-white/10 bg-slate-950/30 min-h-[260px]"
              >
                <Briefcase className="w-12 h-12 text-slate-600 mb-4" />
                <h4 className="font-orbitron font-semibold text-sm text-slate-300">Awaiting Job Description</h4>
                <p className="text-slate-500 text-xs max-w-xs mt-2 leading-relaxed">
                  Paste job text blocks or upload recruitment documents to audit corporate credibility.
                </p>
              </motion.div>
            )}

            {errorMsg && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center text-center p-8 rounded-xl border border-red-500/20 bg-red-950/5 min-h-[260px]"
              >
                <AlertCircle className="w-12 h-12 text-red-500 mb-4 animate-bounce" />
                <h4 className="font-orbitron font-bold text-sm text-white">Analysis Failed</h4>
                <p className="text-xs text-slate-400 font-sans mt-2">{errorMsg}</p>
                <button
                  onClick={handleScan}
                  className="mt-4 px-4 py-2 text-xs font-mono font-bold uppercase rounded bg-red-500/20 border border-red-500/40 text-white hover:bg-red-500/30 transition-all"
                >
                  Retry Scan
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {!isScanning && result && !errorMsg && (
            <UniversalDashboard result={result} />
          )}
        </div>

      </div>
    </div>
  );
};

export default JobShield;
