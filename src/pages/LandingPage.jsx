import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, Briefcase, Award, Mail, Coins, Heart, 
  XCircle, CheckCircle2, ArrowRight, Shield, Cpu, 
  Layers, GitMerge, FileText, Code, Database, Server, 
  Share2, ArrowDown, ChevronRight, Terminal, 
  ExternalLink, Calendar 
} from 'lucide-react';

import { 
  problemCards, failureCards, solutionFlow, 
  coreFeatures, technologyCards, roadmapTimeline, 
  teamMembers 
} from '../data/mockData';

import Workspace from '../components/Workspace';

const Github = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" rx="1" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// Framer Motion Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const hoverCard = {
  hover: {
    y: -8,
    borderColor: "rgba(59, 130, 246, 0.4)",
    boxShadow: "0 10px 30px -10px rgba(6, 182, 212, 0.3)",
    transition: { duration: 0.3, ease: "easeInOut" }
  }
};

const getProblemIcon = (id) => {
  switch (id) {
    case 'investment': return <TrendingUp className="w-6 h-6 text-blue-400" />;
    case 'fake-job': return <Briefcase className="w-6 h-6 text-cyan-400" />;
    case 'lottery': return <Award className="w-6 h-6 text-yellow-400" />;
    case 'phishing': return <Mail className="w-6 h-6 text-red-400" />;
    case 'crypto': return <Coins className="w-6 h-6 text-purple-400" />;
    case 'romance': return <Heart className="w-6 h-6 text-pink-400" />;
    default: return <Shield className="w-6 h-6 text-slate-400" />;
  }
};

const LandingPage = () => {

  const handleSmoothScroll = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="w-full text-white">
      {/* ---------------- SECTION 1: HERO ---------------- */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="mb-4 inline-flex items-center gap-2 py-1 px-3 rounded-full border border-blue-500/30 bg-blue-950/20 text-xs text-cyan-400 font-mono"
          >
            <Shield className="w-3.5 h-3.5 animate-pulse" />
            <span>Cybersecurity Hackathon Submission: Phase 1 Demo</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-orbitron font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-blue-500 leading-none select-none"
          >
            CyberShield <span className="text-cyan-400">AI</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-slate-400 max-w-3xl leading-relaxed font-sans"
          >
            An Explainable AI-powered Social Media Threat Intelligence Platform that detects scams before users become victims.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#demo"
              onClick={(e) => handleSmoothScroll(e, 'demo')}
              className="px-8 py-4 rounded-xl font-orbitron font-bold tracking-wider uppercase text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-lg hover:shadow-cyan-500/20 transition-all duration-300 transform active:scale-95 glow-cyan"
            >
              Try Demo Scanner
            </a>
            <a
              href="#features"
              onClick={(e) => handleSmoothScroll(e, 'features')}
              className="px-8 py-4 rounded-xl font-orbitron font-bold tracking-wider uppercase text-slate-300 hover:text-white bg-slate-900/60 border border-white/10 hover:border-white/20 transition-all duration-300 transform active:scale-95"
            >
              Learn More
            </a>
          </motion.div>

          {/* Floating interactive element showing system state */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mt-20 w-full max-w-4xl glass-panel p-4 rounded-xl border border-white/5 font-mono text-left text-xs text-slate-400 flex items-center justify-between gap-4 overflow-x-auto whitespace-nowrap"
          >
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping"></span>
              <span className="text-white font-semibold">MODEL RUNNING:</span>
              <span className="text-cyan-400">DistilBERT-v2-scam-classifier</span>
            </div>
            <div className="flex items-center gap-4">
              <span>LATENCY: <strong className="text-slate-200">142ms</strong></span>
              <span>HEURISTICS: <strong className="text-slate-200">Enabled (32 vectors)</strong></span>
              <span>SEC-LEVEL: <strong className="text-green-400">OPTIMAL</strong></span>
            </div>
          </motion.div>
        </div>

        {/* Dynamic visual indicator below Hero */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-55 animate-bounce">
          <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400">Scroll to Explore</span>
          <ArrowDown className="w-4 h-4 text-cyan-400" />
        </div>
      </section>

      {/* ---------------- SECTION 2: THE PROBLEM ---------------- */}
      <section className="py-24 relative overflow-hidden border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-orbitron font-bold text-xs uppercase tracking-widest text-blue-500">
              The Threat Landscape
            </h2>
            <h3 className="font-orbitron font-extrabold text-3xl sm:text-4xl text-white mt-2 leading-tight">
              Sophisticated Social Media Scams
            </h3>
            <p className="text-slate-400 text-sm mt-4">
              Modern bad actors rely on complex social engineering strategies, bypassing traditional security layers using behavioral psychology.
            </p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {problemCards.map((p) => (
              <motion.div
                key={p.id}
                variants={fadeInUp}
                whileHover="hover"
                custom={hoverCard}
                className="glass-panel p-6 rounded-xl border border-white/5 relative overflow-hidden group transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="p-3 rounded-lg bg-slate-900/80 border border-white/5">
                    {getProblemIcon(p.id)}
                  </div>
                  <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${
                    p.severity === 'Critical' 
                      ? 'border-red-500/20 text-red-400 bg-red-950/10' 
                      : 'border-yellow-500/20 text-yellow-400 bg-yellow-950/10'
                  }`}>
                    {p.severity}
                  </span>
                </div>
                <h4 className="font-orbitron font-bold text-lg text-white mt-4">{p.title}</h4>
                <p className="text-slate-400 text-xs mt-2 leading-relaxed">{p.description}</p>
                <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                  <span>Vector Target: Social Media</span>
                  <span className="text-slate-300 font-medium">{p.stats}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------------- SECTION 3: WHY EXISTING SOLUTIONS FAIL ---------------- */}
      <section className="py-24 relative overflow-hidden bg-slate-950/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-orbitron font-bold text-xs uppercase tracking-widest text-red-500">
              Legacy Limitations
            </h2>
            <h3 className="font-orbitron font-extrabold text-3xl sm:text-4xl text-white mt-2 leading-tight">
              Why Existing Solutions Fail
            </h3>
            <p className="text-slate-400 text-sm mt-4">
              Legacy security suites are designed for local systems and binary signatures, failing to keep up with conversational, cloud-based social media vectors.
            </p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {failureCards.map((f, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="glass-panel p-6 rounded-xl border border-white/5 flex gap-4 items-start"
              >
                <div className="p-2 rounded-lg bg-red-950/20 border border-red-500/10 text-red-500">
                  <XCircle className="w-5 h-5 flex-shrink-0" />
                </div>
                <div>
                  <h4 className="font-orbitron font-bold text-md text-white leading-snug">{f.title}</h4>
                  <p className="text-slate-400 text-xs mt-2 leading-relaxed">{f.reason}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------------- SECTION 4: OUR SOLUTION ---------------- */}
      <section className="py-24 relative overflow-hidden border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-orbitron font-bold text-xs uppercase tracking-widest text-cyan-400">
              Technical Pipeline
            </h2>
            <h3 className="font-orbitron font-extrabold text-3xl sm:text-4xl text-white mt-2 leading-tight">
              How CyberShield AI Resolves the Gaps
            </h3>
            <p className="text-slate-400 text-sm mt-4">
              We process input through an advanced Explainable NLP and Link Redirection Evaluation pipeline.
            </p>
          </div>

          {/* Flow Diagram (Horizontal on Desktop, Vertical on Mobile) */}
          <div className="relative py-8">
            {/* Desktop Connector Line */}
            <div className="hidden lg:block absolute top-[52px] left-[5%] right-[5%] h-0.5 bg-gradient-to-r from-blue-500/30 via-cyan-400/50 to-green-500/30 z-0"></div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-6 gap-8 lg:gap-4">
              {solutionFlow.map((s, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15, duration: 0.5 }}
                  key={idx}
                  className="flex flex-col items-center text-center px-2 group"
                >
                  {/* Node Icon/Number */}
                  <div className="w-12 h-12 rounded-full flex items-center justify-center bg-slate-900 border-2 border-cyan-400/80 group-hover:border-cyan-400 group-hover:scale-105 transition-all duration-300 font-orbitron font-bold text-sm text-cyan-400 relative glow-cyan">
                    {idx + 1}
                    <div className="absolute inset-0.5 rounded-full border border-dashed border-white/10"></div>
                  </div>

                  <h4 className="font-orbitron font-bold text-sm text-white mt-4">{s.step}</h4>
                  <p className="text-slate-400 text-xs mt-2 max-w-[200px] leading-relaxed">{s.desc}</p>

                  {/* Mobile Down Arrows */}
                  {idx < solutionFlow.length - 1 && (
                    <div className="lg:hidden mt-6 text-cyan-400 animate-bounce">
                      <ArrowDown className="w-5 h-5" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 5: CORE FEATURES ---------------- */}
      <section id="features" className="py-24 relative overflow-hidden bg-slate-950/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-orbitron font-bold text-xs uppercase tracking-widest text-blue-500">
              Product Capabilities
            </h2>
            <h3 className="font-orbitron font-extrabold text-3xl sm:text-4xl text-white mt-2 leading-tight">
              Platform Features
            </h3>
            <p className="text-slate-400 text-sm mt-4">
              CyberShield AI combines natural language heuristics with real-time blacklists to deliver complete protection.
            </p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {coreFeatures.map((f, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                whileHover={{ y: -5, borderColor: 'rgba(6, 182, 212, 0.3)' }}
                className="glass-panel p-6 rounded-xl border border-white/5 relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">Feature {idx + 1}</span>
                    <span className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded border ${
                      f.status === 'Active' 
                        ? 'border-green-500/20 text-green-400 bg-green-950/10' 
                        : 'border-cyan-500/20 text-cyan-400 bg-cyan-950/10'
                    }`}>
                      {f.status}
                    </span>
                  </div>
                  <h4 className="font-orbitron font-bold text-md text-white">{f.title}</h4>
                  <p className="text-slate-400 text-xs mt-2 leading-relaxed">{f.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-1.5 text-[10px] text-cyan-400 font-mono font-bold">
                  <span>EXPLAINABLE LAYER ENABLED</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping"></div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ---------------- SECTION 6: HOW IT WORKS ---------------- */}
      <section className="py-24 relative overflow-hidden border-t border-white/5 bg-slate-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-orbitron font-bold text-xs uppercase tracking-widest text-cyan-400">
              Cyber Core Pipeline
            </h2>
            <h3 className="font-orbitron font-extrabold text-3xl sm:text-4xl text-white mt-2 leading-tight">
              Operational Sequence
            </h3>
            <p className="text-slate-400 text-sm mt-4">
              Here is the exact algorithmic journey a payload goes through from the user's paste action to the final explainable report.
            </p>
          </div>

          {/* Vertical Timeline */}
          <div className="max-w-3xl mx-auto relative">
            {/* Timeline center line */}
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-cyan-400 to-purple-500/20"></div>

            <div className="space-y-12">
              {[
                { step: "Step 1", title: "Content Ingestion", desc: "User inputs raw text data, links, recruitment documents, or QR scans." },
                { step: "Step 2", title: "Input Validation & Sanitization", desc: "The Cyber Intelligence Core strips malicious escape parameters and cleans unicode character noise." },
                { step: "Step 3", title: "Multi-Vector Feature Extraction", desc: "Calculates dots counts, capitalization rates, salary currencies, and social invite signatures." },
                { step: "Step 4", title: "Threat Signature Profiling", desc: "Audits matches against configured financial, urgency, and general threat signature list registries." },
                { step: "Step 5", title: "Hybrid Risk Scoring", desc: "Combines rule weights, feature multipliers, and channel values into a deterministic risk score." },
                { step: "Step 6", title: "Explainable AI Logic", desc: "Translates metrics into plain-English explanations detailing why warning thresholds were crossed." },
                { step: "Step 7", title: "Unified Reporting & Logging", desc: "Compiles recommendations, timeline stamps, and scan logs, updating local history registries." }
              ].map((timeline, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    key={idx}
                    className={`relative flex flex-col sm:flex-row items-start sm:items-center ${
                      isEven ? 'sm:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Circle Node */}
                    <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-4.5 h-4.5 rounded-full border-2 border-cyan-400 bg-slate-950 z-10 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
                    </div>

                    {/* Timeline Card */}
                    <div className="w-full sm:w-[calc(50%-24px)] pl-12 sm:pl-0 sm:px-6">
                      <div className="glass-panel p-5 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase">{timeline.step}</span>
                          <span className="text-[9px] text-slate-500 font-mono">Process Flow</span>
                        </div>
                        <h4 className="font-orbitron font-bold text-sm text-white">{timeline.title}</h4>
                        <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">{timeline.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 7: TECHNOLOGY STACK ---------------- */}
      <section className="py-24 relative overflow-hidden bg-slate-950/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-orbitron font-bold text-xs uppercase tracking-widest text-blue-500">
              System Composition
            </h2>
            <h3 className="font-orbitron font-extrabold text-3xl sm:text-4xl text-white mt-2 leading-tight">
              Technology Architecture
            </h3>
            <p className="text-slate-400 text-sm mt-4">
              We leverage modern AI, high-speed routing microservices, and lightweight containers to power CyberShield.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {Object.entries(technologyCards).map(([category, items], idx) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                key={category}
                className="glass-panel p-5 rounded-xl border border-white/5 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-orbitron font-bold uppercase text-cyan-400 tracking-wider">
                    {category}
                  </span>
                  <div className="space-y-4 mt-4">
                    {items.map((tech) => (
                      <div key={tech.name} className="group border-b border-white/5 pb-2.5 last:border-0 last:pb-0">
                        <div className="flex items-center gap-1.5">
                          <Code className="w-3.5 h-3.5 text-blue-400" />
                          <span className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors">{tech.name}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">{tech.role}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="pt-3 mt-4 border-t border-white/5 text-[9px] font-mono text-slate-500">
                  Container Isolated
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 8: SYSTEM ARCHITECTURE ---------------- */}
      <section id="architecture" className="py-24 relative overflow-hidden border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-orbitron font-bold text-xs uppercase tracking-widest text-cyan-400">
              Infrastructure Blueprint
            </h2>
            <h3 className="font-orbitron font-extrabold text-3xl sm:text-4xl text-white mt-2 leading-tight">
              Data & Logic Architecture
            </h3>
            <p className="text-slate-400 text-sm mt-4">
              Our Cyber Intelligence Core (CIC) orchestrates multi-layer feature extraction and risk scoring to deliver explainable verdicts.
            </p>
          </div>

          {/* Premium Connected Cards Diagram */}
          <div className="max-w-5xl mx-auto flex flex-col gap-6">
            
            {/* Row 1: Presentation Layer */}
            <div className="flex flex-col md:flex-row justify-center items-stretch gap-6 relative">
              <div className="glass-panel p-5 rounded-xl border border-white/5 bg-slate-900/40 flex-1 flex items-center gap-4 hover:border-blue-500/20 transition-colors">
                <div className="p-3 rounded-lg bg-blue-600/10 border border-blue-500/30 text-blue-400 flex-shrink-0">
                  <Terminal className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-blue-400 uppercase font-bold">Client Tier</span>
                  <h4 className="font-orbitron font-bold text-sm text-white mt-0.5">User Client</h4>
                  <p className="text-slate-500 text-[10px] mt-1 leading-relaxed">Initiates scan payloads</p>
                </div>
              </div>
              <div className="flex items-center justify-center text-slate-500 select-none">
                <ArrowRight className="w-5 h-5 rotate-90 md:rotate-0" />
              </div>
              <div className="glass-panel p-5 rounded-xl border border-white/5 bg-slate-900/40 flex-1 flex items-center gap-4 hover:border-cyan-500/20 transition-colors">
                <div className="p-3 rounded-lg bg-cyan-600/10 border border-cyan-500/30 text-cyan-400 flex-shrink-0">
                  <Code className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-cyan-400 uppercase font-bold">Client Tier</span>
                  <h4 className="font-orbitron font-bold text-sm text-white mt-0.5">React Frontend</h4>
                  <p className="text-slate-500 text-[10px] mt-1 leading-relaxed">Premium Glassmorphic UI</p>
                </div>
              </div>
              <div className="flex items-center justify-center text-slate-500 select-none">
                <ArrowRight className="w-5 h-5 rotate-90 md:rotate-0" />
              </div>
              <div className="glass-panel p-5 rounded-xl border border-white/5 bg-slate-900/40 flex-1 flex items-center gap-4 hover:border-purple-500/20 transition-colors">
                <div className="p-3 rounded-lg bg-purple-600/10 border border-purple-500/30 text-purple-400 flex-shrink-0">
                  <Server className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-purple-400 uppercase font-bold">Gateway Tier</span>
                  <h4 className="font-orbitron font-bold text-sm text-white mt-0.5">FastAPI API Gateway</h4>
                  <p className="text-slate-500 text-[10px] mt-1 leading-relaxed">Low-latency REST Router</p>
                </div>
              </div>
            </div>

            {/* Vertical Flow Connector */}
            <div className="flex justify-center text-cyan-400 select-none">
              <ArrowDown className="w-6 h-6 animate-bounce" />
            </div>

            {/* Row 2: Cyber Intelligence Core & Validation */}
            <div className="flex flex-col md:flex-row justify-center items-stretch gap-6">
              <div className="glass-panel p-5 rounded-xl border border-white/5 bg-slate-900/40 flex-1 flex items-center gap-4 hover:border-indigo-500/20 transition-colors">
                <div className="p-3 rounded-lg bg-indigo-600/10 border border-indigo-500/30 text-indigo-400 flex-shrink-0">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-indigo-400 uppercase font-bold">Core Tier</span>
                  <h4 className="font-orbitron font-bold text-sm text-white mt-0.5">Cyber Intelligence Core</h4>
                  <p className="text-slate-500 text-[10px] mt-1 leading-relaxed">Central Engine orchestrator</p>
                </div>
              </div>
              <div className="flex items-center justify-center text-slate-500 select-none">
                <ArrowRight className="w-5 h-5 rotate-90 md:rotate-0" />
              </div>
              <div className="glass-panel p-5 rounded-xl border border-white/5 bg-slate-900/40 flex-1 flex items-center gap-4 hover:border-yellow-500/20 transition-colors">
                <div className="p-3 rounded-lg bg-yellow-600/10 border border-yellow-500/30 text-yellow-400 flex-shrink-0">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-yellow-400 uppercase font-bold">Extraction Tier</span>
                  <h4 className="font-orbitron font-bold text-sm text-white mt-0.5">Input Validation Layer</h4>
                  <p className="text-slate-500 text-[10px] mt-1 leading-relaxed">Cleans characters & format tags</p>
                </div>
              </div>
              <div className="flex items-center justify-center text-slate-500 select-none">
                <ArrowRight className="w-5 h-5 rotate-90 md:rotate-0" />
              </div>
              <div className="glass-panel p-5 rounded-xl border border-white/5 bg-slate-900/40 flex-1 flex items-center gap-4 hover:border-orange-500/20 transition-colors">
                <div className="p-3 rounded-lg bg-orange-600/10 border border-orange-500/30 text-orange-400 flex-shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-orange-400 uppercase font-bold">Extraction Tier</span>
                  <h4 className="font-orbitron font-bold text-sm text-white mt-0.5">Feature Extraction Engine</h4>
                  <p className="text-slate-500 text-[10px] mt-1 leading-relaxed">Extracts 58+ cyber variables</p>
                </div>
              </div>
            </div>

            {/* Vertical Flow Connector */}
            <div className="flex justify-center text-cyan-400 select-none">
              <ArrowDown className="w-6 h-6 animate-bounce" />
            </div>

            {/* Row 3: Detection & scoring */}
            <div className="flex flex-col md:flex-row justify-center items-stretch gap-6">
              <div className="glass-panel p-5 rounded-xl border border-white/5 bg-slate-900/40 flex-1 flex items-center gap-4 hover:border-red-500/20 transition-colors">
                <div className="p-3 rounded-lg bg-red-600/10 border border-red-500/30 text-red-400 flex-shrink-0">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-red-400 uppercase font-bold">Detection Tier</span>
                  <h4 className="font-orbitron font-bold text-sm text-white mt-0.5">Rule-Based Detection Engine</h4>
                  <p className="text-slate-500 text-[10px] mt-1 leading-relaxed">Matches signature blocklists</p>
                </div>
              </div>
              <div className="flex items-center justify-center text-slate-500 select-none">
                <ArrowRight className="w-5 h-5 rotate-90 md:rotate-0" />
              </div>
              <div className="glass-panel p-5 rounded-xl border border-white/5 bg-slate-900/40 flex-1 flex items-center gap-4 opacity-60 border-dashed hover:border-pink-500/20 transition-colors relative">
                <div className="p-3 rounded-lg bg-pink-600/10 border border-pink-500/30 text-pink-400 flex-shrink-0">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[8px] font-mono text-pink-400 uppercase font-bold bg-pink-950/20 px-1 py-0.5 rounded border border-pink-500/20">Future Integrate</span>
                  <h4 className="font-orbitron font-bold text-sm text-slate-300 mt-0.5">Machine Learning Engine</h4>
                  <p className="text-slate-500 text-[10px] mt-1 leading-relaxed">ML vectors classification models</p>
                </div>
              </div>
              <div className="flex items-center justify-center text-slate-500 select-none">
                <ArrowRight className="w-5 h-5 rotate-90 md:rotate-0" />
              </div>
              <div className="glass-panel p-5 rounded-xl border border-white/5 bg-slate-900/40 flex-1 flex items-center gap-4 hover:border-purple-500/20 transition-colors">
                <div className="p-3 rounded-lg bg-purple-600/10 border border-purple-500/30 text-purple-400 flex-shrink-0">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-purple-400 uppercase font-bold">Scoring Tier</span>
                  <h4 className="font-orbitron font-bold text-sm text-white mt-0.5">Hybrid Risk Assessment</h4>
                  <p className="text-slate-500 text-[10px] mt-1 leading-relaxed">Weighted threat calculation</p>
                </div>
              </div>
            </div>

            {/* Vertical Flow Connector */}
            <div className="flex justify-center text-cyan-400 select-none">
              <ArrowDown className="w-6 h-6 animate-bounce" />
            </div>

            {/* Row 4: Outputs, Storage, Presentation */}
            <div className="flex flex-col md:flex-row justify-center items-stretch gap-6">
              <div className="glass-panel p-5 rounded-xl border border-white/5 bg-slate-900/40 flex-1 flex items-center gap-4 hover:border-indigo-500/20 transition-colors">
                <div className="p-3 rounded-lg bg-indigo-600/10 border border-indigo-500/30 text-indigo-400 flex-shrink-0">
                  <Terminal className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-indigo-400 uppercase font-bold">Reporting Tier</span>
                  <h4 className="font-orbitron font-bold text-sm text-white mt-0.5">Explainability Engine</h4>
                  <p className="text-slate-500 text-[10px] mt-1 leading-relaxed">Generates plain-English reports</p>
                </div>
              </div>
              <div className="flex items-center justify-center text-slate-500 select-none">
                <ArrowRight className="w-5 h-5 rotate-90 md:rotate-0" />
              </div>
              <div className="glass-panel p-5 rounded-xl border border-white/5 bg-slate-900/40 flex-1 flex items-center gap-4 hover:border-blue-500/20 transition-colors">
                <div className="p-3 rounded-lg bg-blue-600/10 border border-blue-500/30 text-blue-400 flex-shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-blue-400 uppercase font-bold">Reporting Tier</span>
                  <h4 className="font-orbitron font-bold text-sm text-white mt-0.5">Universal Report Generator</h4>
                  <p className="text-slate-500 text-[10px] mt-1 leading-relaxed">Synthesizes API response payload</p>
                </div>
              </div>
              <div className="flex items-center justify-center text-slate-500 select-none">
                <ArrowRight className="w-5 h-5 rotate-90 md:rotate-0" />
              </div>
              <div className="glass-panel p-5 rounded-xl border border-white/5 bg-slate-900/40 flex-1 flex items-center gap-4 hover:border-green-500/20 transition-colors">
                <div className="p-3 rounded-lg bg-green-600/10 border border-green-500/30 text-green-400 flex-shrink-0">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-green-400 uppercase font-bold">Storage Tier</span>
                  <h4 className="font-orbitron font-bold text-sm text-white mt-0.5">MongoDB / Registry</h4>
                  <p className="text-slate-500 text-[10px] mt-1 leading-relaxed">Threat log registries database</p>
                </div>
              </div>
              <div className="flex items-center justify-center text-slate-500 select-none">
                <ArrowRight className="w-5 h-5 rotate-90 md:rotate-0" />
              </div>
              <div className="glass-panel p-5 rounded-xl border border-white/5 bg-slate-900/40 flex-1 flex items-center gap-4 hover:border-emerald-500/20 transition-colors">
                <div className="p-3 rounded-lg bg-cyan-600/10 border border-cyan-500/30 text-cyan-400 flex-shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-cyan-400 uppercase font-bold">Monitor Tier</span>
                  <h4 className="font-orbitron font-bold text-sm text-white mt-0.5">Dashboard & Analytics</h4>
                  <p className="text-slate-500 text-[10px] mt-1 leading-relaxed">Renders SOC metric charts</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ---------------- SECTION 8.5: TECHNOLOGY INNOVATION ---------------- */}
      <section className="py-24 relative overflow-hidden bg-slate-950/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Subsection 1: Why CyberShield AI is Different */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-orbitron font-bold text-xs uppercase tracking-widest text-cyan-400">
              Technology Innovation
            </h2>
            <h3 className="font-orbitron font-extrabold text-3xl sm:text-4xl text-white mt-2 leading-tight">
              Why CyberShield AI is Different
            </h3>
            <p className="text-slate-400 text-sm mt-4">
              Unlike simple pattern matchers or general AI models, we combine structured feature extractors with a dedicated security scoring pipeline.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
            {[
              { title: "Hybrid Threat Intelligence", desc: "Blends deterministic rules lists with calculated feature multipliers to trace both known threat signatures and unknown heuristic patterns." },
              { title: "Explainable AI (XAI)", desc: "Avoids opaque risk rankings by generating natural language explanations outlining which exact feature flags triggered the alert." },
              { title: "Universal Threat Engine", desc: "Orchestrates scanning metrics for direct text lines, redirected URLs, payment QR targets, fake jobs, and public invites." },
              { title: "Modular Architecture", desc: "Engineered with distinct extraction packages to allow future machine learning models (e.g. DistilBERT) to connect instantly." },
              { title: "Privacy-First Design", desc: "Performs feature extraction and structural analysis locally on secure gateways without shipping sensitive chat lines to external servers." },
              { title: "Cyber Threat Reports", desc: "Synthesizes comprehensive analytics response schemas loaded with severity keys, timeline milestones, and mitigation recommend files." }
            ].map((diff, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={idx}
                className="glass-panel p-6 rounded-xl border border-white/5 relative flex flex-col justify-between hover:border-cyan-500/20 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
                    <span className="text-[9px] font-mono text-slate-500">Differentiation {idx + 1}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 group-hover:scale-125 transition-transform"></span>
                  </div>
                  <h4 className="font-orbitron font-bold text-sm text-white group-hover:text-cyan-400 transition-colors">{diff.title}</h4>
                  <p className="text-slate-400 text-xs mt-2 leading-relaxed">{diff.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Subsection 2: Why Not Just ChatGPT? */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-24 border-t border-white/5 pt-20">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-orbitron font-bold text-xs uppercase tracking-widest text-blue-500">
                Security Discrepancies
              </h2>
              <h3 className="font-orbitron font-extrabold text-2xl sm:text-3xl text-white leading-tight">
                Why Not Just ChatGPT?
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Large language models are general-purpose calculators. They excel at rewriting text but lack the context, security controls, and speed required for enterprise cybersecurity threat intelligence.
              </p>
              <p className="text-slate-500 text-xs leading-relaxed">
                CyberShield AI coordinates deep structural heuristics, DNS redirect scans, and deterministic risk score matrix models that ChatGPT cannot reproduce.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: "No Domain Verification", desc: "LLMs cannot execute WHOIS DNS lookups or trace recursive HTTP redirect chains." },
                { title: "Prone to Hallucinations", desc: "LLMs lack deterministic scoring guarantees, generating false clean scores on hidden threats." },
                { title: "Data Exposure Risk", desc: "Requires sending raw, sensitive conversational logs to external corporate API servers." },
                { title: "High Latency & Costs", desc: "Large models introduce seconds of latency, failing low-latency API gateway demands." }
              ].map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-white/5 bg-slate-900/30 flex gap-3">
                  <div className="p-1.5 rounded-lg bg-red-950/20 border border-red-500/10 text-red-500 h-fit">
                    <XCircle className="w-4 h-4 flex-shrink-0" />
                  </div>
                  <div>
                    <h4 className="font-orbitron font-bold text-xs text-white">{item.title}</h4>
                    <p className="text-slate-400 text-[10px] mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Subsection 3: Threat Lifecycle Timeline */}
          <div className="border-t border-white/5 pt-20">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-orbitron font-bold text-xs uppercase tracking-widest text-cyan-400">
                Data Lifespan
              </h2>
              <h3 className="font-orbitron font-extrabold text-3xl sm:text-4xl text-white mt-2 leading-tight">
                Threat Lifecycle
              </h3>
              <p className="text-slate-400 text-sm mt-4">
                The continuous data progression pipeline of the Cyber Intelligence Core (CIC).
              </p>
            </div>

            <div className="relative py-8">
              {/* Horizontal line for desktop */}
              <div className="hidden lg:block absolute top-[52px] left-[5%] right-[5%] h-0.5 bg-gradient-to-r from-blue-500/30 via-cyan-400/50 to-purple-500/30 z-0"></div>

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-9 gap-6 lg:gap-3">
                {[
                  { step: "Content Submitted", desc: "Paste scans initiated" },
                  { step: "Validation", desc: "Clean formatting tags" },
                  { step: "Feature Extraction", desc: "Extract 58+ parameters" },
                  { step: "Threat Detection", desc: "Validate blocklist rules" },
                  { step: "Risk Assessment", desc: "Weighted threat scores" },
                  { step: "Explainability", desc: "XAI text generation" },
                  { step: "Report Generation", desc: "Format response schema" },
                  { step: "Dashboard", desc: "Populate SOC charts" },
                  { step: "History", desc: "Save to audit database" }
                ].map((lifecycle, idx) => (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                    key={idx}
                    className="flex flex-col items-center text-center px-1"
                  >
                    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-900 border-2 border-cyan-400/80 font-orbitron font-bold text-xs text-cyan-400 relative glow-cyan">
                      {idx + 1}
                      <div className="absolute inset-0.5 rounded-full border border-dashed border-white/10"></div>
                    </div>
                    <h4 className="font-orbitron font-bold text-[10px] text-white mt-3 leading-tight">{lifecycle.step}</h4>
                    <p className="text-slate-500 text-[9px] mt-1 leading-normal max-w-[120px]">{lifecycle.desc}</p>
                    
                    {/* Mobile connectors */}
                    {idx < 9 && (
                      <div className="lg:hidden mt-4 text-cyan-400 select-none">
                        <ArrowDown className="w-4 h-4" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* ---------------- SECTION 9: PROJECT ROADMAP ---------------- */}
      <section id="roadmap" className="py-24 relative overflow-hidden bg-slate-950/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-orbitron font-bold text-xs uppercase tracking-widest text-blue-500">
              Future Delivery
            </h2>
            <h3 className="font-orbitron font-extrabold text-3xl sm:text-4xl text-white mt-2 leading-tight">
              Project Roadmap
            </h3>
            <p className="text-slate-400 text-sm mt-4">
              Our growth strategy coordinates successive phases targeting multiple social platforms and multimodal deepfakes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {roadmapTimeline.map((item, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                key={idx}
                className="glass-panel p-6 rounded-xl border border-white/5 relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
                    <span className="font-orbitron font-extrabold text-xs text-cyan-400 bg-cyan-950/20 px-2.5 py-0.5 rounded border border-cyan-500/20">
                      {item.phase}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> Scheduled
                    </span>
                  </div>
                  <h4 className="font-orbitron font-bold text-base text-white">{item.title}</h4>
                  <p className="text-slate-400 text-xs mt-2 leading-relaxed">{item.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[9px] font-mono text-slate-500">
                  <span>Status: Planned</span>
                  <span>Target: Q{idx + 1} 2026</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 10: MEET THE TEAM ---------------- */}
      <section id="team" className="py-24 relative overflow-hidden border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-orbitron font-bold text-xs uppercase tracking-widest text-cyan-400">
              Core Creators
            </h2>
            <h3 className="font-orbitron font-extrabold text-3xl sm:text-4xl text-white mt-2 leading-tight">
              Meet the Team
            </h3>
            <p className="text-slate-400 text-sm mt-4">
              The builders engineering CyberShield's frontend and AI processing pipelines.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {teamMembers.map((member, idx) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={member.name}
                className="glass-panel p-6 rounded-xl border border-white/5 text-center relative overflow-hidden group hover:border-blue-500/20"
              >
                {/* Silhouette avatar placeholder with glowing ring */}
                <div className="relative w-20 h-20 rounded-full mx-auto bg-slate-900 border-2 border-slate-800 flex items-center justify-center overflow-hidden group-hover:border-cyan-400 transition-colors duration-300">
                  <span className="font-orbitron font-bold text-xl text-slate-400 group-hover:text-cyan-400 transition-colors">{member.name[0]}</span>
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>

                <h4 className="font-orbitron font-bold text-md text-white mt-4">{member.name}</h4>
                <p className="text-[11px] font-mono text-slate-500 uppercase tracking-widest mt-1">Role Placeholder</p>
                <p className="text-slate-400 text-xs mt-3 leading-relaxed">{member.role}</p>

                {/* Social placeholders */}
                <div className="flex justify-center gap-3 mt-4 pt-4 border-t border-white/5">
                  <a href="#linkedin" className="text-slate-500 hover:text-white transition-colors"><Linkedin className="w-4 h-4" /></a>
                  <a href="#github" className="text-slate-500 hover:text-white transition-colors"><Github className="w-4 h-4" /></a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 11: DEMO SCANNER SECTION ---------------- */}
      <section id="demo" className="py-24 relative overflow-hidden border-t border-white/5 bg-slate-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-orbitron font-bold text-xs uppercase tracking-widest text-blue-500">
              Interactive Testbed
            </h2>
            <h3 className="font-orbitron font-extrabold text-3xl sm:text-4xl text-white mt-2 leading-tight">
              Test Explainable AI Live
            </h3>
            <p className="text-slate-400 text-sm mt-4">
              Select one of the quick mock templates or paste custom conversational patterns to experience real-time detection and explainable feedback.
            </p>
          </div>

          <Workspace />
        </div>
      </section>

      {/* ---------------- SECTION 11.5: UPCOMING AI PROTECTION MODULES ---------------- */}
      <section className="py-24 relative overflow-hidden bg-slate-950/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-orbitron font-bold text-xs uppercase tracking-widest text-cyan-400">
              Future Roadmap Expansion
            </h2>
            <h3 className="font-orbitron font-extrabold text-3xl sm:text-4xl text-white mt-2 leading-tight">
              Upcoming AI Protection Modules
            </h3>
            <p className="text-slate-400 text-sm mt-4">
              Our continuous research pipelines are modeling additional vector shields to safeguard online interactions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { title: "Image Shield", desc: "Detects steganographic exploits, hidden phishing overlays, and malicious QR codes embedded in social media posts." },
              { title: "Email Shield", desc: "Monitors spoofed SPF records, credential skim anchors, and high-risk spear-phishing content." },
              { title: "Voice Shield", desc: "Validates synthetic acoustic traits and tracks signs of real-time deepfake audio clone spoofing." },
              { title: "Deepfake Detector", desc: "Analyzes multimodal video codecs for spatial anomalies and deep neural fake face replacements." },
              { title: "Browser Extension", desc: "Seamless Chromium overlay monitoring private chat text lines on Discord, X, and LinkedIn." },
              { title: "WhatsApp Bot", desc: "Automated verification forwarder enabling easy threat report submission from WhatsApp chats." },
              { title: "Fraud Intelligence API", desc: "Direct REST developer gateway providing low-latency cyber verdict calculations for SaaS platforms." }
            ].map((module, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={idx}
                className="glass-panel p-5 rounded-xl border border-white/5 relative flex flex-col justify-between group hover:border-cyan-500/20"
              >
                <div>
                  <div className="flex items-center justify-between mb-3 border-b border-white/5 pb-2">
                    <span className="text-[9px] font-mono text-slate-500 uppercase">Module {idx + 1}</span>
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950/20 px-2 py-0.5 rounded border border-cyan-500/20">
                      Coming Soon
                    </span>
                  </div>
                  <h4 className="font-orbitron font-bold text-sm text-white group-hover:text-cyan-400 transition-colors">
                    {module.title}
                  </h4>
                  <p className="text-slate-400 text-xs mt-2 leading-relaxed">
                    {module.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-[9px] font-mono text-slate-500">
                  Model Queue: Active
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 12: FOOTER (AND CONTACT) ---------------- */}
      <footer id="contact" className="relative py-16 bg-slate-950 border-t border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            {/* Project info column */}
            <div className="md:col-span-6 flex flex-col gap-4">
              <a href="#home" onClick={(e) => handleSmoothScroll(e, 'home')} className="flex items-center gap-2">
                <Shield className="w-6 h-6 text-cyan-400" />
                <span className="font-orbitron font-bold text-lg tracking-wider text-white">
                  CyberShield<span className="text-cyan-400">AI</span>
                </span>
              </a>
              <p className="text-slate-400 text-xs max-w-sm leading-relaxed">
                An Explainable AI-powered Social Media Threat Intelligence Platform that detects scams before users become victims. Built for National AI & Cybersecurity Hackathon events.
              </p>
              <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500">
                <Terminal className="w-3.5 h-3.5 text-blue-500" />
                <span>INTEGRITY VERIFICATION KEY: SHA-256</span>
              </div>
            </div>

            {/* Quick links column */}
            <div className="md:col-span-3 flex flex-col gap-2">
              <span className="font-orbitron font-bold text-xs text-white uppercase tracking-wider mb-2">Navigation</span>
              <a href="#home" onClick={(e) => handleSmoothScroll(e, 'home')} className="text-xs text-slate-400 hover:text-cyan-400 transition-colors">Home / About</a>
              <a href="#features" onClick={(e) => handleSmoothScroll(e, 'features')} className="text-xs text-slate-400 hover:text-cyan-400 transition-colors">Core Features</a>
              <a href="#architecture" onClick={(e) => handleSmoothScroll(e, 'architecture')} className="text-xs text-slate-400 hover:text-cyan-400 transition-colors">System Architecture</a>
              <a href="#roadmap" onClick={(e) => handleSmoothScroll(e, 'roadmap')} className="text-xs text-slate-400 hover:text-cyan-400 transition-colors">Project Roadmap</a>
            </div>

            {/* Contacts & Resources */}
            <div className="md:col-span-3 flex flex-col gap-3">
              <span className="font-orbitron font-bold text-xs text-white uppercase tracking-wider mb-1">Developer Links</span>
              <div className="flex flex-col gap-2.5">
                <a href="#github-cybershield" className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors">
                  <Github className="w-4 h-4" /> GitHub Repository
                </a>
                <a href="#linkedin-cybershield" className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors">
                  <Linkedin className="w-4 h-4" /> LinkedIn Organization
                </a>
                <a href="mailto:contact@cybershield.ai" className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors">
                  <Mail className="w-4 h-4" /> contact@cybershield.ai
                </a>
              </div>
            </div>
          </div>

          {/* Copyright Row */}
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-[11px] text-slate-500 font-mono">
              © 2026 CyberShield AI
            </span>
            <span className="text-[11px] text-slate-500 font-mono">
              Protect Before You Click.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
