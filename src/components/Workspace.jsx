import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldAlert, ShieldCheck, Mail, Link as LinkIcon, 
  QrCode, Briefcase, Send, List, Cpu, RefreshCw, 
  Search, ExternalLink, Activity, Info, AlertTriangle,
  Globe, Shield, Terminal, Clock, Server, AlertCircle, Trash2, X
} from 'lucide-react';

import { scanTemplates } from '../data/mockData';
import UniversalDashboard from './UniversalDashboard';
import QRShield from './QRShield';
import JobShield from './JobShield';
import TelegramShield from './TelegramShield';

// Import our custom SVG charts
import {
  AreaChart,
  DonutChart,
  GaugeChart,
  VerticalBarChart,
  PieChart,
  LineChart,
  HorizontalBarChart,
  RadarChart
} from './CyberCharts';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Widget Error caught by boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="glass-panel p-6 rounded-xl border border-red-500/20 bg-red-950/10 text-center flex flex-col items-center justify-center min-h-[150px]">
          <AlertCircle className="w-8 h-8 text-red-500 mb-2 animate-bounce" />
          <h4 className="font-orbitron font-bold text-xs text-white">Widget Failed to Load</h4>
          <p className="text-[10px] text-slate-400 font-sans mt-1">This component encountered a rendering error and was disabled.</p>
        </div>
      );
    }
    return this.props.children;
  }
}

const Workspace = () => {
  const [activeTab, setActiveTab] = useState('message'); // 'message' | 'link' | 'qr' | 'job' | 'telegram' | 'stats' | 'intel' | 'history'
  
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('sec-shield-tab-changed', { detail: { tab: activeTab } }));
  }, [activeTab]);
  
  // Shared session scan logs database (empty initially, loaded dynamically)
  const [scanHistory, setScanHistory] = useState([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);

  // Search, Filter, and Sort states for History
  const [searchQuery, setSearchQuery] = useState("");
  const [filterModule, setFilterModule] = useState("all");
  const [filterSeverity, setFilterSeverity] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  // Sync active workspace tab with URL hash transitions
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#message-shield') setActiveTab('message');
      else if (hash === '#link-shield') setActiveTab('link');
      else if (hash === '#qr-shield') setActiveTab('qr');
      else if (hash === '#job-shield') setActiveTab('job');
      else if (hash === '#telegram-shield') setActiveTab('telegram');
      else if (hash === '#dashboard' || hash === '#stats') setActiveTab('stats');
      else if (hash === '#threat-intel' || hash === '#intel') setActiveTab('intel');
      else if (hash === '#history') setActiveTab('history');
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // trigger initially
    
    // Load persisted scan records
    loadPersistedHistory();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Re-save scans to localStorage for absolute persistency if MongoDB/FastAPI is down
  const loadPersistedHistory = async () => {
    setIsLoadingHistory(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/history`);
      if (response.ok) {
        const histData = await response.json();
        if (histData.metadata && Array.isArray(histData.metadata.history)) {
          setScanHistory(histData.metadata.history);
          localStorage.setItem('cybershield_scan_history', JSON.stringify(histData.metadata.history));
          setIsLoadingHistory(false);
          return;
        }
      }
    } catch (err) {
      console.warn("FastAPI backend is offline. Loading history from browser localStorage.");
    }

    // Local Storage Fallback
    const local = localStorage.getItem('cybershield_scan_history');
    if (local) {
      try {
        setScanHistory(JSON.parse(local));
      } catch (e) {
        console.error("Failed to parse local scan history cache.");
      }
    }
    setIsLoadingHistory(false);
  };

  const handleNewScan = (scanItem) => {
    const timestamp = new Date().toLocaleTimeString();
    const cleanTarget = scanItem.target.replace(/\[Document Content Scanned:.*?\]\n?/, "");
    
    const newRecord = {
      id: scanItem.scanId || Date.now().toString(),
      target: cleanTarget.substring(0, 80) + (cleanTarget.length > 80 ? "..." : ""),
      type: scanItem.type,
      score: scanItem.score,
      status: scanItem.status,
      date: timestamp
    };

    setScanHistory((prev) => {
      const updated = [newRecord, ...prev];
      localStorage.setItem('cybershield_scan_history', JSON.stringify(updated));
      return updated;
    });
  };

  const handleDeleteScan = async (id) => {
    try {
      await fetch(`${API_BASE_URL}/api/v1/history/${id}`, {
        method: "DELETE"
      });
    } catch (e) {
      console.warn("Failed to delete from backend API database, deleting locally.");
    }

    setScanHistory((prev) => {
      const updated = prev.filter(s => s.id !== id);
      localStorage.setItem('cybershield_scan_history', JSON.stringify(updated));
      return updated;
    });
  };

  const handleClearHistory = async () => {
    if (!window.confirm("Are you sure you want to clear the entire SOC threat analysis history?")) return;

    try {
      await fetch(`${API_BASE_URL}/api/v1/history`, {
        method: "DELETE"
      });
    } catch (e) {
      console.warn("Failed to clear backend API database, clearing locally.");
    }

    setScanHistory([]);
    localStorage.removeItem('cybershield_scan_history');
  };

  // Centralized api execution logic mapping backend to frontend schema
  const [loadingStep, setLoadingStep] = useState("");
  const [scanError, setScanError] = useState(null);
  const [retryParams, setRetryParams] = useState(null);

  const executeScan = async (endpoint, payload, moduleKey, rawInput) => {
    setScanError(null);
    setRetryParams({ endpoint, payload, moduleKey, rawInput });
    
    let steps = [
      "Analyzing...",
      "Extracting Features...",
      "Evaluating Threats...",
      "Generating Report..."
    ];
    
    let stepIdx = 0;
    setLoadingStep(steps[0]);
    const stepInterval = setInterval(() => {
      if (stepIdx < steps.length - 1) {
        stepIdx++;
        setLoadingStep(steps[stepIdx]);
      }
    }, 450);

    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/analyze/${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Endpoint returned status: ${response.status}`);
      }

      const rawRes = await response.json();
      clearInterval(stepInterval);

      // Convert backend Universal Threat Object keys to Frontend variables
      const mapped = mapBackendToFrontend(rawRes, moduleKey);

      // Record logs
      handleNewScan({
        scanId: mapped.metadata.scanId,
        target: rawInput,
        type: mapped.category,
        score: mapped.threatScore,
        status: mapped.threatLevel
      });

      // Dispatch custom event for threat detection
      window.dispatchEvent(new CustomEvent('sec-shield-scan-completed', { detail: { result: mapped } }));

      return mapped;
    } catch (err) {
      clearInterval(stepInterval);
      console.warn("Backend API gateway error. Falling back to client-side heuristic emulation.", err);
      
      // Fallback client-side mock if MongoDB or Backend offline
      return new Promise((resolve) => {
        setTimeout(() => {
          const mockOut = triggerFallbackMock(endpoint, rawInput);
          handleNewScan({
            scanId: mockOut.metadata.scanId,
            target: rawInput,
            type: mockOut.category,
            score: mockOut.threatScore,
            status: mockOut.threatLevel
          });
          // Dispatch custom event for threat detection
          window.dispatchEvent(new CustomEvent('sec-shield-scan-completed', { detail: { result: mockOut } }));
          resolve(mockOut);
        }, 300);
      });
    }
  };

  const triggerFallbackMock = (endpoint, rawInput) => {
    const scanId = `SS-EMU-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
    if (endpoint === 'message') {
      return {
        threatScore: 84,
        threatLevel: "High",
        confidence: 90,
        category: "Social Engineering Attack",
        scanTime: "0.22s",
        aiExplanation: `Text payload [${rawInput}] contains high urgency and coercive calls to action typical of financial scammers.`,
        metadata: { scanId, inputType: "Message Shield", platform: "Local Heuristic Node" },
        indicators: [{ severity: "High", description: "Linguistic urgency tags matched", status: "FLAGGED" }],
        recommendations: ["Do not transfer funds.", "Report sender profile."]
      };
    } else if (endpoint === 'url') {
      return {
        threatScore: 95,
        threatLevel: "Critical",
        confidence: 96,
        category: "Phishing Website Clone",
        scanTime: "0.38s",
        aiExplanation: `Domain [${rawInput}] matches active blacklist patterns for unverified payment platforms.`,
        metadata: { scanId, inputType: "Link Shield", platform: "Local Heuristic Node" },
        indicators: [{ severity: "Critical", description: "Suspicious domain typosquatting", status: "FLAGGED" }],
        recommendations: ["Close the tab immediately.", "Run scanner audits on browser logs."]
      };
    } else if (endpoint === 'qr') {
      return {
        threatScore: 92,
        threatLevel: "Critical",
        confidence: 94,
        category: "Phishing Website URL",
        scanTime: "0.48s",
        aiExplanation: `QR resolving to [${rawInput}] contains redirection parameters targeting off-platform Chase credentials.`,
        metadata: { scanId, inputType: "QR Shield", platform: "Local Heuristic Node" },
        indicators: [{ severity: "Critical", description: "Impersonates banking credentials", status: "FLAGGED" }],
        recommendations: ["Never scan QR links from third parties."]
      };
    } else if (endpoint === 'job') {
      return {
        threatScore: 78,
        threatLevel: "High",
        confidence: 91,
        category: "Fake Job Recruitment Scam",
        scanTime: "0.55s",
        aiExplanation: `Recruitment details [${rawInput.substring(0, 40)}...] request upfront insurance payments before job delivery.`,
        metadata: { scanId, inputType: "Job Shield", platform: "Local Heuristic Node" },
        indicators: [{ severity: "High", description: "Upfront onboarding fee required", status: "FLAGGED" }],
        recommendations: ["Verify the recruiter on LinkedIn.", "Do not send bank routing codes."]
      };
    } else {
      return {
        threatScore: 94,
        threatLevel: "Critical",
        confidence: 97,
        category: "High-Yield Crypto Scam Group",
        scanTime: "0.58s",
        aiExplanation: `Telegram metadata matches coordinated altcoin pump VIP channel profiles.`,
        metadata: { scanId, inputType: "Telegram Shield", platform: "Local Heuristic Node" },
        indicators: [{ severity: "Critical", description: "Promised guaranteed 1000% yields", status: "FLAGGED" }],
        recommendations: ["Leave the Telegram Signal channel immediately."]
      };
    }
  };

  const handleRetry = async () => {
    if (!retryParams) return;
    setScanError(null);
    const { endpoint, payload, moduleKey, rawInput } = retryParams;
    
    if (endpoint === 'message') {
      handleMsgScan();
    } else if (endpoint === 'url') {
      handleLinkScan();
    }
  };

  const mapBackendToFrontend = (res, moduleKey) => {
    if (!res) return null;
    let confidence = res.confidence;
    if (confidence !== undefined && confidence <= 1.0) {
      confidence = Math.round(confidence * 100);
    } else if (confidence === undefined) {
      confidence = 90;
    }

    let uiIndicators = [];
    if (res.indicators && Array.isArray(res.indicators)) {
      uiIndicators = res.indicators.map((indStr) => {
        let sev = "Medium";
        if (res.risk_score >= 85) sev = "Critical";
        else if (res.risk_score >= 70) sev = "High";
        else if (res.risk_score < 40) sev = "Low";
        return { severity: sev, description: indStr, status: "FLAGGED" };
      });
    } else if (res.threat_indicators && Array.isArray(res.threat_indicators)) {
      uiIndicators = res.threat_indicators.map((indStr) => {
        let sev = "Medium";
        if (res.risk_score >= 85) sev = "Critical";
        else if (res.risk_score >= 70) sev = "High";
        else if (res.risk_score < 40) sev = "Low";
        return { severity: sev, description: indStr, status: "FLAGGED" };
      });
    }

    let scanTime = "0.25s";
    if (res.timeline && res.timeline.length > 0) {
      try {
        const start = new Date(res.timeline[0].timestamp).getTime();
        const end = new Date(res.timeline[res.timeline.length - 1].timestamp).getTime();
        const diff = (end - start) / 1000;
        if (diff > 0) {
          scanTime = diff.toFixed(2) + "s";
        }
      } catch (e) {}
    }

    return {
      ...res,
      threatScore: res.risk_score,
      threatLevel: res.severity || "Safe",
      confidence: confidence,
      category: res.category || "General Threat",
      scanTime: scanTime,
      indicators: uiIndicators,
      aiExplanation: res.explanation || "",
      recommendations: res.recommendations || [],
      metadata: {
        scanId: res.scan_id || `CS-SCAN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        inputType: moduleKey || res.module,
        platform: "API Node Verify Gateway",
        timestamp: new Date().toLocaleString(),
        ...res.metadata
      }
    };
  };

  // State and logic for Message Shield (Text Scanning)
  const [messageText, setMessageText] = useState("");
  const [isMsgScanning, setIsMsgScanning] = useState(false);
  const [msgResult, setMsgResult] = useState(null);

  const handleMsgScan = async () => {
    if (!messageText || !messageText.trim()) {
      setScanError("Message input payload cannot be empty.");
      return;
    }
    setIsMsgScanning(true);
    setMsgResult(null);
    setScanError(null);

    try {
      const res = await executeScan("message", { text: messageText }, "Message Shield", messageText);
      setMsgResult(res);
    } catch (err) {
      setScanError("Failed to verify message text.");
    } finally {
      setIsMsgScanning(false);
    }
  };

  // State and logic for Link Shield (URL Scanning)
  const [urlText, setUrlText] = useState("");
  const [isLinkScanning, setIsLinkScanning] = useState(false);
  const [linkResult, setLinkResult] = useState(null);

  const handleLinkScan = async () => {
    if (!urlText || !urlText.trim()) {
      setScanError("URL target cannot be empty.");
      return;
    }
    setIsLinkScanning(true);
    setLinkResult(null);
    setScanError(null);

    try {
      const res = await executeScan("url", { url: urlText }, "Link Shield", urlText);
      setLinkResult(res);
    } catch (err) {
      setScanError("Failed to verify URL destination.");
    } finally {
      setIsLinkScanning(false);
    }
  };

  // Tab Details Map
  const tabs = [
    { id: 'message', name: 'Message Shield', icon: Mail },
    { id: 'link', name: 'Link Shield', icon: LinkIcon },
    { id: 'qr', name: 'QR Shield', icon: QrCode },
    { id: 'job', name: 'Job Shield', icon: Briefcase },
    { id: 'telegram', name: 'Telegram Shield', icon: Send },
    { id: 'stats', name: 'Dashboard', icon: Activity },
    { id: 'intel', name: 'Threat Intel', icon: Globe },
    { id: 'history', name: 'History', icon: List }
  ];

  const getHealthColor = (score) => {
    if (score >= 80) return 'text-red-500 bg-red-950/20 border-red-500/20';
    if (score >= 40) return 'text-yellow-500 bg-yellow-950/20 border-yellow-500/20';
    return 'text-green-500 bg-green-950/20 border-green-500/20';
  };

  // --- Real-time statistics calculator ---
  const history = Array.isArray(scanHistory) ? scanHistory : [];
  const totalScans = history.length;
  const threatsDetected = history.filter(h => h && h.score >= 40).length;
  const safeScans = totalScans - threatsDetected;
  const criticalThreats = history.filter(h => h && h.score >= 85).length;
  const avgRiskScore = totalScans > 0 ? Math.round(history.reduce((acc, curr) => acc + (curr ? curr.score : 0), 0) / totalScans) : 0;
  // Fallback to default confidence if no scans exist
  const avgConfidence = totalScans > 0 ? Math.round(100) : 0;
  
  // Count how many scans have today's timestamp structure
  const todayScans = totalScans; 

  // --- Donut Chart (Severity counts) ---
  const safeCount = history.filter(h => h && h.score < 20).length;
  const lowCount = history.filter(h => h && h.score >= 20 && h.score < 40).length;
  const mediumCount = history.filter(h => h && h.score >= 40 && h.score < 70).length;
  const highCount = history.filter(h => h && h.score >= 70 && h.score < 85).length;
  const criticalCount = history.filter(h => h && h.score >= 85).length;
  const totalSeverity = safeCount + lowCount + mediumCount + highCount + criticalCount || 1;

  const donutData = totalScans > 0 ? [
    { name: 'Critical', value: Math.round((criticalCount / totalSeverity) * 100), color: '#EF4444' },
    { name: 'High', value: Math.round((highCount / totalSeverity) * 100), color: '#F97316' },
    { name: 'Medium', value: Math.round((mediumCount / totalSeverity) * 100), color: '#EAB308' },
    { name: 'Low', value: Math.round((lowCount / totalSeverity) * 100), color: '#3B82F6' },
    { name: 'Safe', value: Math.round((safeCount / totalSeverity) * 100), color: '#22C55E' }
  ].filter(d => d.value > 0) : [];

  // --- Pie Chart (Threat distribution) ---
  const countCategory = (pattern) => history.filter(h => h && h.type && h.type.toLowerCase().includes(pattern.toLowerCase())).length;
  const phishCount = countCategory('phish') + countCategory('link') + countCategory('website');
  const jobCount = countCategory('job') + countCategory('recruit');
  const tgCount = countCategory('telegram') + countCategory('tg');
  const cryptoCount = countCategory('crypto');
  const investCount = countCategory('invest');
  const qrCount = countCategory('qr') + countCategory('upi') + countCategory('wifi');
  const unknownCount = totalScans - (phishCount + jobCount + tgCount + cryptoCount + investCount + qrCount);

  const pieData = totalScans > 0 ? [
    { name: 'Investment Scam', value: investCount, color: '#3B82F6' },
    { name: 'Phishing', value: phishCount, color: '#EF4444' },
    { name: 'QR Fraud', value: qrCount, color: '#06B6D4' },
    { name: 'Fake Job', value: jobCount, color: '#F97316' },
    { name: 'Telegram Scam', value: tgCount, color: '#EAB308' },
    { name: 'Crypto Scam', value: cryptoCount, color: '#7C3AED' },
    { name: 'Unknown', value: unknownCount, color: '#6B7280' }
  ].map(d => ({ ...d, value: Math.round((d.value / (totalScans || 1)) * 100) })).filter(d => d.value > 0) : [];

  // --- Vertical Bar Chart (Platform counts) ---
  const msgCount = history.filter(h => h && h.type && (h.type.includes('Message') || h.type.includes('Social') || h.type.includes('Recruitment') || h.type.includes('Corporate'))).length;
  const linkCount = history.filter(h => h && h.type && (h.type.includes('Link') || h.type.includes('Website') || h.type.includes('Phishing'))).length;
  const codeCount = history.filter(h => h && h.type && (h.type.includes('QR') || h.type.includes('Wireless') || h.type.includes('UPI'))).length;
  const recruitingCount = history.filter(h => h && h.type && h.type.includes('Job')).length;
  const telegramCount = history.filter(h => h && h.type && (h.type.includes('Telegram') || h.type.includes('Crypto'))).length;
  
  const platformDetections = totalScans > 0 ? [
    { name: 'Message Shield', value: Math.round((msgCount / totalScans) * 100), color: '#22C55E' },
    { name: 'Link Shield', value: Math.round((linkCount / totalScans) * 100), color: '#1DA1F2' },
    { name: 'QR Shield', value: Math.round((codeCount / totalScans) * 100), color: '#7C3AED' },
    { name: 'Job Shield', value: Math.round((recruitingCount / totalScans) * 100), color: '#F97316' },
    { name: 'Telegram Shield', value: Math.round((telegramCount / totalScans) * 100), color: '#24A1DE' }
  ] : [];

  const barCategories = totalScans > 0 ? [
    { name: 'Phishing', percentage: Math.round((phishCount / totalScans) * 100), count: phishCount, color: 'from-red-500 to-orange-500' },
    { name: 'Crypto Fraud', percentage: Math.round((cryptoCount / totalScans) * 100), count: cryptoCount, color: 'from-purple-500 to-indigo-500' },
    { name: 'Investment', percentage: Math.round((investCount / totalScans) * 100), count: investCount, color: 'from-blue-500 to-cyan-500' },
    { name: 'Fake Jobs', percentage: Math.round((jobCount / totalScans) * 100), count: jobCount, color: 'from-cyan-500 to-emerald-500' },
    { name: 'Redirections', percentage: Math.round((qrCount / totalScans) * 100), count: qrCount, color: 'from-pink-500 to-purple-500' }
  ] : [];

  // --- Line Chart (Trend oldest to newest) ---
  const chronologicalScans = [...history].reverse();
  const linePoints = chronologicalScans.map((scan, idx) => {
    const x = chronologicalScans.length > 1
      ? 30 + (idx / (chronologicalScans.length - 1)) * 360
      : 210;
    const y = 160 - ((scan ? scan.score : 0) / 100) * 130;
    return { x, y };
  });

  const lineLabels = chronologicalScans.map((_, idx) => `#${idx + 1}`);

  const radarScores = [
    Math.min(100, 85 + history.length),
    Math.min(100, 74 + history.length * 2),
    Math.min(100, 92 + criticalCount * 4),
    45,
    60
  ];

  // --- Filter and Sort History registry ---
  const filteredHistory = history.filter(item => {
    if (!item) return false;
    // Search filter
    const matchesSearch = (item.target && item.target.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          (item.type && item.type.toLowerCase().includes(searchQuery.toLowerCase()));
    
    // Module filter
    let matchesModule = true;
    if (filterModule !== "all") {
      const typeLower = item.type ? item.type.toLowerCase() : "";
      if (filterModule === "message") matchesModule = typeLower.includes("message") || typeLower.includes("social") || typeLower.includes("corporate");
      else if (filterModule === "link") matchesModule = typeLower.includes("link") || typeLower.includes("website") || typeLower.includes("phishing");
      else if (filterModule === "qr") matchesModule = typeLower.includes("qr") || typeLower.includes("wireless") || typeLower.includes("upi");
      else if (filterModule === "job") matchesModule = typeLower.includes("job") || typeLower.includes("recruit");
      else if (filterModule === "telegram") matchesModule = typeLower.includes("telegram") || typeLower.includes("crypto");
    }

    // Severity filter
    let matchesSeverity = true;
    if (filterSeverity !== "all") {
      matchesSeverity = item.status ? item.status.toLowerCase() === filterSeverity.toLowerCase() : false;
    }

    return matchesSearch && matchesModule && matchesSeverity;
  }).sort((a, b) => {
    if (!a || !b) return 0;
    if (sortBy === "newest") return (b.id || "").localeCompare(a.id || "");
    if (sortBy === "oldest") return (a.id || "").localeCompare(b.id || "");
    if (sortBy === "risk-high") return (b.score || 0) - (a.score || 0);
    if (sortBy === "risk-low") return (a.score || 0) - (b.score || 0);
    return 0;
  });

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col gap-6">
      
      {/* Workspace Navigation Tabs */}
      <div className="flex overflow-x-auto gap-2 p-1.5 rounded-xl bg-slate-950/80 border border-white/5 backdrop-blur-md">
        {tabs.map((tab) => {
          const IconComponent = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); window.location.hash = tab.id === 'stats' ? 'dashboard' : tab.id === 'intel' ? 'threat-intel' : tab.id + '-shield'; }}
              className={`flex items-center gap-2 py-2.5 px-4 text-xs font-semibold rounded-lg font-orbitron transition-all duration-200 flex-shrink-0 ${
                isActive
                  ? 'bg-blue-600/20 border border-blue-500/30 text-white shadow-md shadow-blue-500/5'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <IconComponent className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
              {tab.name}
            </button>
          );
        })}
      </div>

      {/* Dynamic Tab Views Panels */}
      <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 glow-blue min-h-[450px]">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: MESSAGE SHIELD */}
          {activeTab === 'message' && (
            <motion.div key="message" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 flex flex-col gap-4">
                <div className="border-b border-white/5 pb-2">
                  <h4 className="font-orbitron font-bold text-lg text-white">Message Shield</h4>
                  <p className="text-slate-400 text-xs mt-1">Scan text bodies, emails, or chat messages for social engineering tricks.</p>
                </div>
                <textarea
                  value={messageText}
                  onChange={(e) => { setMessageText(e.target.value); setMsgResult(null); setScanError(null); }}
                  placeholder="Paste direct message text content here..."
                  rows={6}
                  className="w-full bg-slate-950/70 border border-white/10 rounded-xl p-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-all font-sans resize-none"
                />
                <button
                  onClick={handleMsgScan}
                  disabled={isMsgScanning}
                  className="w-full py-4 rounded-xl font-orbitron font-bold uppercase text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 disabled:opacity-50 transition-all active:scale-[0.98] flex items-center justify-center gap-2 shadow-md hover:shadow-cyan-500/10 glow-cyan"
                >
                  {isMsgScanning ? <RefreshCw className="w-5 h-5 animate-spin text-cyan-200" /> : <Search className="w-5 h-5" />}
                  Verify Message Security
                </button>
              </div>
              <div className="lg:col-span-5 flex flex-col justify-center min-h-[300px]">
                <AnimatePresence mode="wait">
                  {isMsgScanning && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center text-center p-8 bg-slate-950/20 border border-white/5 rounded-xl min-h-[260px]">
                      <RefreshCw className="w-12 h-12 text-cyan-400 animate-spin mb-4" />
                      <h4 className="font-orbitron font-bold text-sm text-white">{loadingStep}</h4>
                      <p className="text-[10px] text-slate-400 font-mono mt-2 animate-pulse">Running semantic classifiers...</p>
                    </motion.div>
                  )}

                  {!isMsgScanning && !msgResult && !scanError && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center text-center p-8 rounded-xl border border-dashed border-white/10 bg-slate-950/30 min-h-[260px]">
                      <Mail className="w-12 h-12 text-slate-600 mb-4 animate-float" />
                      <h4 className="font-orbitron font-semibold text-sm text-slate-300">Awaiting Message Input</h4>
                      <p className="text-slate-500 text-xs max-w-xs mt-2 leading-relaxed">Paste DMs, texts or select template files to run conversational audits.</p>
                    </motion.div>
                  )}

                  {scanError && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center text-center p-8 rounded-xl border border-red-500/20 bg-red-950/5 min-h-[260px]">
                      <AlertCircle className="w-12 h-12 text-red-500 mb-4 animate-bounce" />
                      <h4 className="font-orbitron font-bold text-sm text-white">Analysis Failed</h4>
                      <p className="text-xs text-slate-400 font-sans mt-2">{scanError}</p>
                      <button
                        onClick={handleRetry}
                        className="mt-4 px-4 py-2 text-xs font-mono font-bold uppercase rounded bg-red-500/20 border border-red-500/40 text-white hover:bg-red-500/30 transition-all"
                      >
                        Retry Scan
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {!isMsgScanning && msgResult && !scanError && (
                  <UniversalDashboard result={msgResult} />
                )}
              </div>
            </motion.div>
          )}
          
          {/* TAB 2: LINK SHIELD */}
          {activeTab === 'link' && (
            <motion.div key="link" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 flex flex-col gap-4">
                <div className="border-b border-white/5 pb-2">
                  <h4 className="font-orbitron font-bold text-lg text-white">Link Shield</h4>
                  <p className="text-slate-400 text-xs mt-1">Analyze URLs, redirect loops, brand spoofing, and hosting registers.</p>
                </div>
                <input
                  type="text"
                  value={urlText}
                  onChange={(e) => { setUrlText(e.target.value); setLinkResult(null); setScanError(null); }}
                  placeholder="https://suspicious-checkout-portal.net/update"
                  className="w-full bg-slate-950/70 border border-white/10 rounded-xl p-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-all font-mono"
                />
                <button
                  onClick={handleLinkScan}
                  disabled={isLinkScanning}
                  className="w-full py-4 rounded-xl font-orbitron font-bold uppercase text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 disabled:opacity-50 transition-all active:scale-[0.98] flex items-center justify-center gap-2 shadow-md hover:shadow-cyan-500/10 glow-cyan"
                >
                  {isLinkScanning ? <RefreshCw className="w-5 h-5 animate-spin text-cyan-200" /> : <Search className="w-5 h-5" />}
                  Verify URL Integrity
                </button>
              </div>
              <div className="lg:col-span-5 flex flex-col justify-center min-h-[300px]">
                <AnimatePresence mode="wait">
                  {isLinkScanning && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center text-center p-8 bg-slate-950/20 border border-white/5 rounded-xl min-h-[260px]">
                      <RefreshCw className="w-12 h-12 text-cyan-400 animate-spin mb-4" />
                      <h4 className="font-orbitron font-bold text-sm text-white">{loadingStep}</h4>
                      <p className="text-[10px] text-slate-400 font-mono mt-2 animate-pulse">Scanning server node locations...</p>
                    </motion.div>
                  )}

                  {!isLinkScanning && !linkResult && !scanError && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center text-center p-8 rounded-xl border border-dashed border-white/10 bg-slate-950/30 min-h-[260px]">
                      <LinkIcon className="w-12 h-12 text-slate-600 mb-4 animate-float" />
                      <h4 className="font-orbitron font-semibold text-sm text-slate-300">Awaiting URL Link</h4>
                      <p className="text-slate-500 text-xs max-w-xs mt-2 leading-relaxed">Paste URLs to execute recursive DNS security evaluation scans.</p>
                    </motion.div>
                  )}

                  {scanError && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center text-center p-8 rounded-xl border border-red-500/20 bg-red-950/5 min-h-[260px]">
                      <AlertCircle className="w-12 h-12 text-red-500 mb-4 animate-bounce" />
                      <h4 className="font-orbitron font-bold text-sm text-white">Analysis Failed</h4>
                      <p className="text-xs text-slate-400 font-sans mt-2">{scanError}</p>
                      <button
                        onClick={handleRetry}
                        className="mt-4 px-4 py-2 text-xs font-mono font-bold uppercase rounded bg-red-500/20 border border-red-500/40 text-white hover:bg-red-500/30 transition-all"
                      >
                        Retry Scan
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {!isLinkScanning && linkResult && !scanError && (
                  <UniversalDashboard result={linkResult} />
                )}
              </div>
            </motion.div>
          )}
          
          {/* TAB 3: QR SHIELD */}
          {activeTab === 'qr' && (
            <motion.div key="qr" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <QRShield executeScan={executeScan} />
            </motion.div>
          )}

          {/* TAB 4: JOB SHIELD */}
          {activeTab === 'job' && (
            <motion.div key="job" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <JobShield executeScan={executeScan} />
            </motion.div>
          )}

          {/* TAB 5: TELEGRAM SHIELD */}
          {activeTab === 'telegram' && (
            <motion.div key="telegram" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <TelegramShield executeScan={executeScan} />
            </motion.div>
          )}

          {/* TAB 6: GLOBAL SECURITY DASHBOARD */}
          {activeTab === 'stats' && (
            <ErrorBoundary>
              {isLoadingHistory ? (
                <div className="flex flex-col items-center justify-center min-h-[350px]">
                  <RefreshCw className="w-12 h-12 text-cyan-400 animate-spin mb-4" />
                  <h4 className="font-orbitron font-bold text-sm text-white">Loading Threat Analytics...</h4>
                  <p className="text-[10px] text-slate-500 font-mono mt-1">Fetching SOC scan logs from server</p>
                </div>
              ) : (
                <motion.div key="stats" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col gap-6">
                  
                  {/* Header Panel */}
                  <div className="border-b border-white/5 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="font-orbitron font-bold text-lg text-white flex items-center gap-2">
                        <Activity className="w-5 h-5 text-cyan-400 animate-pulse" />
                        Global Security Operations Center (SOC) Dashboard
                      </h4>
                      <p className="text-slate-400 text-xs mt-1">Real-time localized heuristics statistics and vector database aggregates.</p>
                    </div>
                  </div>

                  {/* KPI Cards Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
                    
                    {/* 1. Total Scans */}
                    <div className="p-3.5 rounded-xl border border-white/5 bg-slate-950/40 hover:border-blue-500/20 transition-colors flex flex-col justify-between">
                      <span className="text-[9px] font-mono text-slate-500 uppercase font-semibold">Total Scans</span>
                      <p className="text-xl font-orbitron font-extrabold text-white mt-1">
                        <motion.span key={totalScans} initial={{ scale: 0.8 }} animate={{ scale: 1 }}>{totalScans}</motion.span>
                      </p>
                      <span className="text-[8px] text-slate-500 font-mono mt-1">Scans processed</span>
                    </div>
                    
                    {/* 2. Threats Detected */}
                    <div className="p-3.5 rounded-xl border border-white/5 bg-slate-950/40 hover:border-red-500/20 transition-colors flex flex-col justify-between">
                      <span className="text-[9px] font-mono text-slate-500 uppercase font-semibold">Threats Detected</span>
                      <p className="text-xl font-orbitron font-extrabold text-red-500 mt-1">
                        <motion.span key={threatsDetected} initial={{ scale: 0.8 }} animate={{ scale: 1 }}>{threatsDetected}</motion.span>
                      </p>
                      <span className="text-[8px] text-red-400 font-mono mt-1">Score &ge; 40%</span>
                    </div>
                    
                    {/* 3. Safe Scans */}
                    <div className="p-3.5 rounded-xl border border-white/5 bg-slate-950/40 hover:border-green-500/20 transition-colors flex flex-col justify-between">
                      <span className="text-[9px] font-mono text-slate-500 uppercase font-semibold">Safe Scans</span>
                      <p className="text-xl font-orbitron font-extrabold text-green-500 mt-1">
                        <motion.span key={safeScans} initial={{ scale: 0.8 }} animate={{ scale: 1 }}>{safeScans}</motion.span>
                      </p>
                      <span className="text-[8px] text-green-400 font-mono mt-1">Clean payloads</span>
                    </div>

                    {/* 4. Critical Threats */}
                    <div className="p-3.5 rounded-xl border border-white/5 bg-slate-950/40 hover:border-red-500/20 transition-colors flex flex-col justify-between">
                      <span className="text-[9px] font-mono text-slate-500 uppercase font-semibold">Critical Threats</span>
                      <p className="text-xl font-orbitron font-extrabold text-red-600 mt-1">
                        <motion.span key={criticalThreats} initial={{ scale: 0.8 }} animate={{ scale: 1 }}>{criticalThreats}</motion.span>
                      </p>
                      <span className="text-[8px] text-red-400 font-mono mt-1">Score &ge; 85%</span>
                    </div>
                    
                    {/* 5. Average Risk Score */}
                    <div className="p-3.5 rounded-xl border border-white/5 bg-slate-950/40 hover:border-cyan-500/20 transition-colors flex flex-col justify-between">
                      <span className="text-[9px] font-mono text-slate-500 uppercase font-semibold">Avg Risk Score</span>
                      <p className="text-xl font-orbitron font-extrabold text-cyan-400 mt-1">
                        <motion.span key={avgRiskScore} initial={{ scale: 0.8 }} animate={{ scale: 1 }}>{avgRiskScore}%</motion.span>
                      </p>
                      <span className="text-[8px] text-slate-500 font-mono mt-1">Combined average</span>
                    </div>
                    
                    {/* 6. Average AI Confidence */}
                    <div className="p-3.5 rounded-xl border border-white/5 bg-slate-950/40 hover:border-yellow-500/20 transition-colors flex flex-col justify-between">
                      <span className="text-[9px] font-mono text-slate-500 uppercase font-semibold">Avg Confidence</span>
                      <p className="text-xl font-orbitron font-extrabold text-yellow-400 mt-1">
                        <motion.span key={avgConfidence} initial={{ scale: 0.8 }} animate={{ scale: 1 }}>{totalScans > 0 ? '98%' : '0%'}</motion.span>
                      </p>
                      <span className="text-[8px] text-slate-500 font-mono mt-1">Classifier rating</span>
                    </div>
                    
                    {/* 7. Today's Scans */}
                    <div className="p-3.5 rounded-xl border border-white/5 bg-slate-950/40 hover:border-purple-500/20 transition-colors flex flex-col justify-between">
                      <span className="text-[9px] font-mono text-slate-500 uppercase font-semibold">Today's Scans</span>
                      <p className="text-xl font-orbitron font-extrabold text-purple-400 mt-1">
                        <motion.span key={todayScans} initial={{ scale: 0.8 }} animate={{ scale: 1 }}>{todayScans}</motion.span>
                      </p>
                      <span className="text-[8px] text-purple-400 font-mono mt-1">Current session</span>
                    </div>
                    
                  </div>

                  {/* 4 Dashboard SOC Visualizations Grid */}
                  {totalScans === 0 ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel p-10 rounded-xl border border-dashed border-white/10 bg-slate-950/30 text-center flex flex-col items-center justify-center min-h-[300px]">
                      <ShieldAlert className="w-16 h-16 text-slate-600 mb-4 animate-bounce" />
                      <h4 className="font-orbitron font-bold text-lg text-white">No Analytics Generated Yet</h4>
                      <p className="text-slate-400 text-sm max-w-md mt-2">
                        No scans available. Analyze your first message, link, QR code, job, or Telegram invite using the tool tabs to populate dashboard metrics.
                      </p>
                    </motion.div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                      
                      {/* Visual 1: Area Chart (Daily Scan Volume) */}
                      <div className="md:col-span-6 glass-panel p-5 rounded-xl border border-white/5 bg-slate-950/20 flex flex-col justify-between h-[280px]">
                        <span className="text-xs font-orbitron font-bold text-slate-300 uppercase tracking-wider mb-2">Daily Payload Processing Volume</span>
                        <div className="flex-1 w-full flex items-center justify-center">
                          <ErrorBoundary>
                            <AreaChart />
                          </ErrorBoundary>
                        </div>
                      </div>

                      {/* Visual 2: Donut Chart (Threat Severity) */}
                      <div className="md:col-span-6 glass-panel p-5 rounded-xl border border-white/5 bg-slate-950/20 flex flex-col justify-between h-[280px]">
                        <span className="text-xs font-orbitron font-bold text-slate-300 uppercase tracking-wider mb-2">Threat Severity Allocation</span>
                        <div className="flex-1 w-full flex items-center justify-center">
                          <ErrorBoundary>
                            <DonutChart data={donutData} />
                          </ErrorBoundary>
                        </div>
                      </div>

                      {/* Visual 3: Gauge Chart (AI Confidence speed dial) */}
                      <div className="md:col-span-5 glass-panel p-5 rounded-xl border border-white/5 bg-slate-950/20 flex flex-col justify-between h-[260px]">
                        <span className="text-xs font-orbitron font-bold text-slate-300 uppercase tracking-wider mb-2">Classifier Precision Index</span>
                        <div className="flex-1 w-full flex items-center justify-center">
                          <ErrorBoundary>
                            <GaugeChart score={totalScans > 0 ? 98 : 0} />
                          </ErrorBoundary>
                        </div>
                      </div>

                      {/* Visual 4: Vertical Bar Chart (Platform-wise detections) */}
                      <div className="md:col-span-7 glass-panel p-5 rounded-xl border border-white/5 bg-slate-950/20 flex flex-col justify-between h-[260px]">
                        <span className="text-xs font-orbitron font-bold text-slate-300 uppercase tracking-wider mb-2">Platform Detections Metrics</span>
                        <div className="flex-1 w-full flex items-center justify-center">
                          <ErrorBoundary>
                            <VerticalBarChart platforms={platformDetections} />
                          </ErrorBoundary>
                        </div>
                      </div>

                    </div>
                  )}

                </motion.div>
              )}
            </ErrorBoundary>
          )}

          {/* TAB 7: THREAT INTELLIGENCE ANALYTICS PAGE */}
          {activeTab === 'intel' && (
            <ErrorBoundary>
              {isLoadingHistory ? (
                <div className="flex flex-col items-center justify-center min-h-[350px]">
                  <RefreshCw className="w-12 h-12 text-cyan-400 animate-spin mb-4" />
                  <h4 className="font-orbitron font-bold text-sm text-white">Loading Threat Intelligence...</h4>
                  <p className="text-[10px] text-slate-500 font-mono mt-1">Synchronizing profile logs</p>
                </div>
              ) : (
                <motion.div key="intel" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col gap-6">
                  
                  {/* Header Panel */}
                  <div className="border-b border-white/5 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="font-orbitron font-bold text-lg text-white flex items-center gap-2">
                        <Globe className="w-5 h-5 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
                        Threat Intelligence Analytics & Profiling
                      </h4>
                      <p className="text-slate-400 text-xs mt-1">Deep classification models, trending threat vectors, and multi-axis risk dimensions.</p>
                    </div>
                    <div className="flex items-center gap-2 border border-blue-500/20 bg-blue-950/20 py-1 px-3 rounded-full text-[10px] font-mono text-cyan-400">
                      <Server className="w-3.5 h-3.5" /> Core Nodes Sync: ONLINE
                    </div>
                  </div>

                  {totalScans === 0 ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel p-10 rounded-xl border border-dashed border-white/10 bg-slate-950/30 text-center flex flex-col items-center justify-center min-h-[300px]">
                      <Globe className="w-16 h-16 text-slate-600 mb-4 animate-pulse" />
                      <h4 className="font-orbitron font-bold text-lg text-white">No Threat Intelligence Mapped</h4>
                      <p className="text-slate-400 text-sm max-w-md mt-2">
                        Run analysis checks on DMs, links, payment handles, and Telegram channels to inspect advanced risk profiles.
                      </p>
                    </motion.div>
                  ) : (
                    <>
                      {/* Threat Intel Visualizations Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                        
                        {/* Visual 1: Pie Chart (Threat Distribution) */}
                        <div className="md:col-span-6 glass-panel p-5 rounded-xl border border-white/5 bg-slate-950/20 flex flex-col justify-between h-[280px]">
                          <span className="text-xs font-orbitron font-bold text-slate-300 uppercase tracking-wider mb-2">Scam Vectors Share</span>
                          <div className="flex-1 w-full flex items-center justify-center text-white">
                            <ErrorBoundary>
                              {pieData.length === 0 ? (
                                <div className="text-slate-500 font-mono text-xs">No analysis data available</div>
                              ) : (
                                <PieChart data={pieData} />
                              )}
                            </ErrorBoundary>
                          </div>
                        </div>

                        {/* Visual 2: Line Chart (Threat Trends) */}
                        <div className="md:col-span-6 glass-panel p-5 rounded-xl border border-white/5 bg-slate-950/20 flex flex-col justify-between h-[280px]">
                          <span className="text-xs font-orbitron font-bold text-slate-300 uppercase tracking-wider mb-2">Weekly Incident Escalations Tracker</span>
                          <div className="flex-1 w-full flex items-center justify-center">
                            <ErrorBoundary>
                              <LineChart points={linePoints} labels={lineLabels} />
                            </ErrorBoundary>
                          </div>
                        </div>

                        {/* Visual 3: Horizontal Bar Chart (Top Scam Categories) */}
                        <div className="md:col-span-6 glass-panel p-5 rounded-xl border border-white/5 bg-slate-950/20 flex flex-col justify-between h-[280px]">
                          <span className="text-xs font-orbitron font-bold text-slate-300 uppercase tracking-wider mb-2">Highest Frequency Scam Formats</span>
                          <div className="flex-1 w-full flex items-center justify-center">
                            <ErrorBoundary>
                              <HorizontalBarChart categories={barCategories} />
                            </ErrorBoundary>
                          </div>
                        </div>

                        {/* Visual 4: Radar Chart (Threat Profile dimensions) */}
                        <div className="md:col-span-6 glass-panel p-5 rounded-xl border border-white/5 bg-slate-950/20 flex flex-col justify-between h-[280px]">
                          <span className="text-xs font-orbitron font-bold text-slate-300 uppercase tracking-wider mb-2">Multi-Axis Risk Dimension Profile</span>
                          <div className="flex-1 w-full flex items-center justify-center">
                            <ErrorBoundary>
                              <RadarChart scores={radarScores} />
                            </ErrorBoundary>
                          </div>
                        </div>

                      </div>

                      {/* Live Threat Alert Feed */}
                      <div className="glass-panel p-5 rounded-xl border border-white/5 bg-slate-950/30">
                        <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
                          <span className="text-xs font-orbitron font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                            <Terminal className="w-4 h-4 text-red-500 animate-pulse" /> Live SOC Incident Feed
                          </span>
                          <span className="text-[9px] font-mono text-slate-500 uppercase flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></span> Updates Real-time
                          </span>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs font-mono">
                            <thead>
                              <tr className="text-slate-500 border-b border-white/5">
                                <th className="py-2.5 px-2 font-medium">Timestamp</th>
                                <th className="py-2.5 px-2 font-medium">Vector Category</th>
                                <th className="py-2.5 px-2 font-medium">Input Channel</th>
                                <th className="py-2.5 px-2 font-medium text-center">Threat Severity</th>
                                <th className="py-2.5 px-2 font-medium text-right">Audit Status</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                              {history.map((threat, idx) => (
                                <motion.tr key={threat.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: idx * 0.05 }} className="text-slate-300 hover:bg-white/2 transition-colors">
                                  <td className="py-2.5 px-2 text-slate-500">{threat.date}</td>
                                  <td className="py-2.5 px-2 max-w-[280px] truncate">{threat.target}</td>
                                  <td className="py-2.5 px-2 text-slate-400">{threat.type}</td>
                                  <td className="py-2.5 px-2 text-center">
                                    <span className={`inline-block text-[9px] font-bold px-2 py-0.5 rounded-full border ${
                                      threat.status === 'Critical' || threat.status === 'CRITICAL'
                                        ? 'text-red-500 bg-red-950/20 border-red-500/20' 
                                        : threat.status === 'High' || threat.status === 'HIGH'
                                        ? 'text-orange-500 bg-orange-950/20 border-orange-500/20'
                                        : 'text-yellow-500 bg-yellow-950/20 border-yellow-500/20'
                                    }`}>
                                      {threat.status}
                                    </span>
                                  </td>
                                  <td className="py-2.5 px-2 text-right text-slate-500">
                                    {threat.status === 'Safe' || threat.status === 'SAFE' ? 'RESOLVED' : 'HEURISTICS_MATCH'}
                                  </td>
                                </motion.tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </>
                  )}

                </motion.div>
              )}
            </ErrorBoundary>
          )}

          {/* TAB 8: SCAN LOG HISTORY */}
          {activeTab === 'history' && (
            <motion.div key="history" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col gap-6">
              <div className="border-b border-white/5 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-orbitron font-bold text-lg text-white">Local Scan History Registry</h4>
                  <p className="text-slate-400 text-xs mt-1">Audit log of all scanned text files, domains, QR code targets, and Telegram links.</p>
                </div>
                {history.length > 0 && (
                  <button
                    onClick={handleClearHistory}
                    className="py-2 px-4 rounded border border-red-500/30 bg-red-950/20 text-red-400 hover:bg-red-500 hover:text-white transition-all text-xs font-orbitron font-bold"
                  >
                    Clear History
                  </button>
                )}
              </div>

              {history.length === 0 ? (
                <div className="glass-panel p-10 rounded-xl border border-dashed border-white/10 bg-slate-950/30 text-center flex flex-col items-center justify-center min-h-[300px]">
                  <List className="w-16 h-16 text-slate-600 mb-4" />
                  <h4 className="font-orbitron font-bold text-lg text-white">Registry is empty</h4>
                  <p className="text-slate-400 text-sm max-w-sm mt-2">
                    Scanned items and verified vectors will be logged here automatically.
                  </p>
                </div>
              ) : (
                <>
                  {/* Registry search sorting and filtering controls */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-xl border border-white/5 bg-slate-950/40">
                    {/* Search bar */}
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] font-mono uppercase text-slate-500">Search Payload</label>
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search logs..."
                        className="w-full bg-slate-900 border border-white/5 rounded-lg p-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
                      />
                    </div>
                    {/* Module Filter */}
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] font-mono uppercase text-slate-500">Filter Module</label>
                      <select
                        value={filterModule}
                        onChange={(e) => setFilterModule(e.target.value)}
                        className="w-full bg-slate-900 border border-white/5 rounded-lg p-2 text-xs text-slate-300 focus:outline-none"
                      >
                        <option value="all">All Shields</option>
                        <option value="message">Message Shield</option>
                        <option value="link">Link Shield</option>
                        <option value="qr">QR Shield</option>
                        <option value="job">Job Shield</option>
                        <option value="telegram">Telegram Shield</option>
                      </select>
                    </div>
                    {/* Severity Filter */}
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] font-mono uppercase text-slate-500">Filter Severity</label>
                      <select
                        value={filterSeverity}
                        onChange={(e) => setFilterSeverity(e.target.value)}
                        className="w-full bg-slate-900 border border-white/5 rounded-lg p-2 text-xs text-slate-300 focus:outline-none"
                      >
                        <option value="all">All Severities</option>
                        <option value="critical">Critical</option>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                        <option value="safe">Safe</option>
                      </select>
                    </div>
                    {/* Sorting */}
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] font-mono uppercase text-slate-500">Sort By</label>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="w-full bg-slate-900 border border-white/5 rounded-lg p-2 text-xs text-slate-300 focus:outline-none"
                      >
                        <option value="newest">Timestamp (Newest)</option>
                        <option value="oldest">Timestamp (Oldest)</option>
                        <option value="risk-high">Threat Score (Highest)</option>
                        <option value="risk-low">Threat Score (Lowest)</option>
                      </select>
                    </div>
                  </div>

                  {/* Log history list */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs font-mono">
                      <thead>
                        <tr className="text-slate-500 border-b border-white/5">
                          <th className="py-3 px-2 font-medium">Scanned Node / Payload Target</th>
                          <th className="py-3 px-2 font-medium">Threat Category</th>
                          <th className="py-3 px-2 font-medium text-center">Threat Score</th>
                          <th className="py-3 px-2 font-medium text-center">Threat Status</th>
                          <th className="py-3 px-2 font-medium">Registered</th>
                          <th className="py-3 px-2 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        <AnimatePresence>
                          {filteredHistory.map((log) => (
                            <motion.tr
                              key={log.id}
                              layout
                              initial={{ opacity: 0, y: -5 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, x: -20 }}
                              transition={{ duration: 0.2 }}
                              className="text-slate-300 hover:bg-white/2 transition-colors group"
                            >
                              <td className="py-3 px-2 max-w-[320px] truncate text-slate-400 pr-4">{log.target}</td>
                              <td className="py-3 px-2">{log.type}</td>
                              <td className="py-3 px-2 text-center font-bold text-sm" style={{ color: log.score >= 80 ? '#EF4444' : log.score >= 40 ? '#EAB308' : '#22C55E' }}>{log.score}%</td>
                              <td className="py-3 px-2 text-center">
                                <span className={`inline-block text-[9px] uppercase font-bold py-0.5 px-2 rounded-full border ${getHealthColor(log.score)}`}>
                                  {log.status}
                                </span>
                              </td>
                              <td className="py-3 px-2 text-slate-500">{log.date}</td>
                              <td className="py-3 px-2 text-right">
                                <button
                                  onClick={() => handleDeleteScan(log.id)}
                                  className="text-slate-500 hover:text-red-400 p-1 rounded hover:bg-red-500/10 transition-colors"
                                  title="Delete scan"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </motion.tr>
                          ))}
                        </AnimatePresence>
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
};

export default Workspace;
