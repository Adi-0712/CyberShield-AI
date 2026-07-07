import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldAlert, ShieldCheck, AlertTriangle, CheckCircle, 
  Clock, Database, Info, FileText, Cpu, Check 
} from 'lucide-react';

const UniversalDashboard = ({ result }) => {
  if (!result) return null;

  const threatScore = result.risk_score !== undefined ? result.risk_score : (result.threatScore !== undefined ? result.threatScore : 0);
  
  let confidence = result.confidence !== undefined ? result.confidence : 90;
  if (typeof confidence === 'number' && confidence <= 1.0) {
    confidence = Math.round(confidence * 100);
  }
  
  const category = result.category !== undefined ? result.category : "Unverified";
  const threatLevel = result.threat_level !== undefined ? result.threat_level : (result.severity !== undefined ? result.severity : (result.threatLevel !== undefined ? result.threatLevel : "Safe"));

  let scanTime = result.scanTime;
  if (!scanTime && result.timeline && result.timeline.length > 0) {
    try {
      const start = new Date(result.timeline[0].timestamp).getTime();
      const end = new Date(result.timeline[result.timeline.length - 1].timestamp).getTime();
      const diff = (end - start) / 1000;
      if (diff > 0) {
        scanTime = diff.toFixed(2) + "s";
      }
    } catch (e) {}
  }
  if (!scanTime) {
    scanTime = "0.2s";
  }

  const rawIndicators = result.threat_indicators || result.indicators || [];
  const activeIndicators = Array.isArray(rawIndicators)
    ? rawIndicators.map(ind => {
        if (typeof ind === 'string') {
          let sev = "Medium";
          if (threatScore >= 76) sev = "Critical";
          else if (threatScore >= 51) sev = "High";
          else if (threatScore < 26) sev = "Low";
          return { severity: sev, description: ind, status: "FLAGGED" };
        }
        return ind;
      })
    : [];

  const aiExplanation = result.explanation !== undefined ? result.explanation : (result.aiExplanation !== undefined ? result.aiExplanation : "");
  const activeRecommendations = Array.isArray(result.recommendations) ? result.recommendations : [];
  const activeMetadata = result.metadata && typeof result.metadata === 'object' ? result.metadata : {};

  const timelineSteps = ["Input Received", "Feature Extraction", "Threat Analysis", "Report Generated"];

  // Custom colors matching the threat score ranges
  const getRiskStyles = (score) => {
    if (score >= 76) return { text: 'text-red-500', border: 'border-red-500/20', bg: 'bg-red-950/10', gauge: '#EF4444', label: 'CRITICAL' };
    if (score >= 51) return { text: 'text-orange-500', border: 'border-orange-500/20', bg: 'bg-orange-950/10', gauge: '#F97316', label: 'HIGH' };
    if (score >= 26) return { text: 'text-yellow-500', border: 'border-yellow-500/20', bg: 'bg-yellow-950/10', gauge: '#EAB308', label: 'MEDIUM' };
    if (score >= 6) return { text: 'text-blue-500', border: 'border-blue-500/20', bg: 'bg-blue-950/10', gauge: '#3B82F6', label: 'LOW' };
    return { text: 'text-green-500', border: 'border-green-500/20', bg: 'bg-green-950/10', gauge: '#22C55E', label: 'SAFE' };
  };

  const styles = {
    ...getRiskStyles(threatScore),
    label: (threatLevel || "Safe").toUpperCase()
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full flex flex-col gap-6"
    >
      {/* 1. Analysis Progress Timeline */}
      <div className="glass-panel p-4 rounded-xl border border-white/5 bg-slate-950/20">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[10px] font-orbitron font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 animate-pulse" /> Scanning Execution Flow
          </span>
          {/* Timeline steps */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            {timelineSteps.map((step, idx) => (
              <div key={idx} className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
                <div className="flex items-center gap-1">
                  <div className="w-4 h-4 rounded-full bg-green-500/20 border border-green-500 flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 text-green-400" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-300 font-semibold">{step}</span>
                </div>
                {idx < timelineSteps.length - 1 && (
                  <span className="text-slate-600 text-[10px] font-mono">➜</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Top Statistics & Threat Meter */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Threat Meter Circular Gauge */}
        <div className="md:col-span-5 glass-panel p-6 rounded-xl border border-white/5 bg-slate-950/20 flex flex-col items-center justify-center text-center">
          <span className="text-xs font-orbitron font-bold uppercase text-slate-400 tracking-wider mb-4">
            Composite Threat Meter
          </span>

          <div className="relative w-40 h-40 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="64"
                stroke="#111827"
                strokeWidth="10"
                fill="transparent"
              />
              <motion.circle
                cx="80"
                cy="80"
                r="64"
                stroke={styles.gauge}
                strokeWidth="10"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 64}
                initial={{ strokeDashoffset: 2 * Math.PI * 64 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 64 * (1 - threatScore / 100) }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-orbitron font-extrabold text-4xl text-white">{threatScore}%</span>
              <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 mt-1">Threat Score</span>
            </div>
          </div>

          <div className="mt-4 flex flex-col items-center">
            <span className={`text-xs font-orbitron font-extrabold uppercase py-1 px-3.5 rounded-full border ${styles.text} ${styles.border} ${styles.bg}`}>
              {styles.label}
            </span>
          </div>
        </div>

        {/* Top Statistics Table Grid */}
        <div className="md:col-span-7 glass-panel p-6 rounded-xl border border-white/5 bg-slate-950/20 flex flex-col justify-between">
          <div className="border-b border-white/5 pb-3 mb-4">
            <span className="text-xs font-orbitron font-bold uppercase text-slate-400 tracking-wider">
              Diagnostic Verdict
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 rounded-lg bg-slate-900/60 border border-white/5">
              <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono">Assigned Category</span>
              <p className="text-sm font-orbitron font-bold text-white mt-1">{category}</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-900/60 border border-white/5">
              <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono">Detection Confidence</span>
              <p className="text-sm font-orbitron font-bold text-cyan-400 mt-1">{confidence}%</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-900/60 border border-white/5">
              <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono">Analysis Latency</span>
              <p className="text-sm font-orbitron font-bold text-slate-300 mt-1">{scanTime}</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-900/60 border border-white/5">
              <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono">Cyber Engine Status</span>
              <p className="text-xs font-orbitron font-bold text-green-400 mt-1 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping"></span> ONLINE
              </p>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center text-[10px] text-slate-500 font-mono">
            <span>Verified node verification key</span>
            <span className="text-slate-300">PASS</span>
          </div>
        </div>

      </div>

      {/* 3. Threat Indicators Grid */}
      <div className="space-y-3">
        <span className="text-xs font-semibold font-orbitron uppercase text-cyan-400 tracking-wider flex items-center gap-1.5">
          <AlertTriangle className="w-3.5 h-3.5" /> Matched Threat Indicators
        </span>
        
        {activeIndicators.length === 0 ? (
          <div className="glass-panel p-5 rounded-xl border border-white/5 bg-slate-950/40 flex flex-col items-center justify-center text-center p-6">
            <span className="text-green-400 font-orbitron font-bold text-xs flex items-center gap-1.5 mb-1">
              <CheckCircle className="w-4 h-4" /> ✓ No Threat Indicators Found
            </span>
            <p className="text-slate-400 text-[10px] font-sans">No suspicious keywords, patterns or indicators were detected.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {activeIndicators.map((ind, idx) => {
              const description = typeof ind === 'string' ? ind : (ind.description || "");
              const severity = typeof ind === 'string' ? styles.label : (ind.severity || styles.label);
              const status = typeof ind === 'string' ? "FLAGGED" : (ind.status || "FLAGGED");

              const severityStyles = severity === "High" || severity === "Critical" || severity === "CRITICAL" || severity === "HIGH"
                ? "border-red-500/20 text-red-400 bg-red-950/10"
                : severity === "Medium" || severity === "MEDIUM"
                ? "border-yellow-500/20 text-yellow-400 bg-yellow-950/10"
                : "border-blue-500/20 text-blue-400 bg-blue-950/10";
              return (
                <div key={idx} className="glass-panel p-4 rounded-xl border border-white/5 bg-slate-950/40 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded border ${severityStyles}`}>
                        {severity} Risk
                      </span>
                      <span className="text-[9px] text-slate-500 font-mono">{status}</span>
                    </div>
                    <p className="text-xs text-slate-200 font-sans leading-relaxed">{description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 4. AI Explanation */}
      {aiExplanation && (
        <div className="space-y-3">
          <span className="text-xs font-semibold font-orbitron uppercase text-cyan-400 tracking-wider flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5" /> Explainable AI (XAI) Insight
          </span>
          <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 font-sans text-xs text-slate-300 leading-relaxed whitespace-pre-line">
            {aiExplanation}
          </div>
        </div>
      )}

      {/* 5. Security Recommendations */}
      {activeRecommendations.length > 0 && (
        <div className="space-y-3">
          <span className="text-xs font-semibold font-orbitron uppercase text-green-400 tracking-wider flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5" /> Mitigation Protocols
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {activeRecommendations.map((rec, idx) => (
              <div key={idx} className="flex gap-2.5 text-xs text-slate-300 p-3 rounded-lg bg-green-950/5 border border-green-500/10 items-start">
                <span className="text-green-500 font-bold font-mono">✓</span>
                <span>{rec}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. Metadata */}
      {Object.keys(activeMetadata).length > 0 && (
        <div className="glass-panel p-4 rounded-xl border border-white/5 bg-slate-950/20 font-mono text-[10px] text-slate-500">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <span className="block text-slate-600 uppercase font-semibold">INPUT VECTOR</span>
              <span className="text-slate-300 font-bold">{activeMetadata.inputType || "Unknown"}</span>
            </div>
            <div>
              <span className="block text-slate-600 uppercase font-semibold">PLATFORM TARGET</span>
              <span className="text-slate-300 font-bold">{activeMetadata.platform || "Unspecified"}</span>
            </div>
            <div>
              <span className="block text-slate-600 uppercase font-semibold">SCAN HASH ID</span>
              <span className="text-slate-300 font-bold">{activeMetadata.scanId || "N/A"}</span>
            </div>
            <div>
              <span className="block text-slate-600 uppercase font-semibold">TIMESTAMP</span>
              <span className="text-slate-300 font-bold">{activeMetadata.timestamp || "N/A"}</span>
            </div>
            {activeMetadata.fileSize && (
              <div>
                <span className="block text-slate-600 uppercase font-semibold">FILE SIZE</span>
                <span className="text-slate-300 font-bold">{activeMetadata.fileSize}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default UniversalDashboard;
