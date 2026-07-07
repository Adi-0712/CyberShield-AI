import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Search, RefreshCw, AlertTriangle, AlertCircle } from 'lucide-react';
import UniversalDashboard from './UniversalDashboard';

const TelegramShield = ({ executeScan }) => {
  const [channelUser, setChannelUser] = useState("");
  const [inviteLink, setInviteLink] = useState("");
  const [description, setDescription] = useState("");
  const [channelName, setChannelName] = useState("");
  
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState("");
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const tgTemplates = [
    {
      label: "Crypto Millionaire VIP",
      channelUser: "@Crypto_Millionaire_VIP_Signal",
      channelName: "Crypto Millionaire VIP",
      inviteLink: "https://t.me/joinchat/crypto_vip_millionaire",
      description: "Official channel for 1000% daily returns. Join VIP group for elite altcoin pump and dump signals. Admin handles verification. Free signals daily. Sign up via our referral link now!"
    },
    {
      label: "Amazon Deals Channel",
      channelUser: "@Amazon_Deals_Hacks",
      channelName: "Amazon Shopping Deals",
      inviteLink: "https://t.me/amazon_deals_hacks_daily",
      description: "Best discount shopping coupons for tech gadgets and home gear. Affiliate links updated hourly."
    }
  ];

  const handleTemplateClick = (t) => {
    setChannelUser(t.channelUser);
    setChannelName(t.channelName);
    setInviteLink(t.inviteLink);
    setDescription(t.description);
    setResult(null);
    setErrorMsg(null);
  };

  const handleScan = async () => {
    const rawInput = inviteLink || channelUser || channelName || description;
    if (!rawInput.trim()) return;

    setIsScanning(true);
    setResult(null);
    setErrorMsg(null);
    setScanStep("Reading channel structure...");
    
    let steps = [
      "Querying Group Administrator status...",
      "Analyzing Crypto/Investment signal densities...",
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
      const res = await executeScan("telegram", { invite_link: rawInput }, "Telegram Shield", rawInput);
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
        
        {/* Inputs panel */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="border-b border-white/5 pb-2">
            <h4 className="font-orbitron font-bold text-lg text-white">Telegram Shield</h4>
            <p className="text-slate-400 text-xs mt-1">
              Audit the risk indicators of Telegram channels, VIP signal groups, and community pages.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs text-slate-400 font-medium">Quick Presets:</span>
            {tgTemplates.map((t, idx) => (
              <button
                key={idx}
                onClick={() => handleTemplateClick(t)}
                className="text-[10px] font-mono py-1.5 px-3 rounded bg-slate-900/60 border border-white/5 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-950/15 transition-all duration-200"
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono uppercase text-slate-400">Channel Name</label>
              <input
                type="text"
                value={channelName}
                onChange={(e) => { setChannelName(e.target.value); setResult(null); setErrorMsg(null); }}
                placeholder="e.g. Crypto Signals VIP"
                className="w-full bg-slate-950/70 border border-white/10 rounded-xl p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all font-sans"
              />
            </div>
            
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono uppercase text-slate-400">Username Handle</label>
              <input
                type="text"
                value={channelUser}
                onChange={(e) => { setChannelUser(e.target.value); setResult(null); setErrorMsg(null); }}
                placeholder="e.g. @SignalsVIP"
                className="w-full bg-slate-950/70 border border-white/10 rounded-xl p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all font-mono"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-mono uppercase text-slate-400">Invite Link (Optional)</label>
            <input
              type="text"
              value={inviteLink}
              onChange={(e) => { setInviteLink(e.target.value); setResult(null); setErrorMsg(null); }}
              placeholder="e.g. https://t.me/joinchat/xyz..."
              className="w-full bg-slate-950/70 border border-white/10 rounded-xl p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all font-mono"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-mono uppercase text-slate-400">Channel Description</label>
            <textarea
              value={description}
              onChange={(e) => { setDescription(e.target.value); setResult(null); setErrorMsg(null); }}
              placeholder="Copy and paste channel bio description, greeting messages, or recent post summaries here..."
              rows={4}
              className="w-full bg-slate-950/70 border border-white/10 rounded-xl p-4 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all font-sans resize-none"
            />
          </div>

          <button
            onClick={handleScan}
            disabled={isScanning || (!channelName.trim() && !channelUser.trim() && !inviteLink.trim() && !description.trim())}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-orbitron font-bold uppercase text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 transition-all disabled:opacity-50 hover:shadow-cyan-500/10 glow-cyan active:scale-[0.98]"
          >
            {isScanning ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin text-cyan-200" />
                Interrogating Telegram Nodes...
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                Analyze Channel Risk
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
                <h4 className="font-orbitron font-bold text-sm text-white">AI Telegram Verification</h4>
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
                <Send className="w-12 h-12 text-slate-600 mb-4" />
                <h4 className="font-orbitron font-semibold text-sm text-slate-300">Awaiting Channel Details</h4>
                <p className="text-slate-500 text-xs max-w-xs mt-2 leading-relaxed">
                  Enter invite codes, username handles, or description summaries above to scan crypto and financial signals.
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

export default TelegramShield;
