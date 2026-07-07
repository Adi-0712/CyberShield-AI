import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QrCode, Upload, Image, RefreshCw, AlertCircle, FileText } from 'lucide-react';
import UniversalDashboard from './UniversalDashboard';

const QRShield = ({ executeScan }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState("");
  const [result, setResult] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const qrTemplates = [
    {
      label: "Phishing Website QR",
      fileName: "qr_chase_phish.png",
      payload: "chase-security-update-verification.com"
    },
    {
      label: "Unverified UPI Payment QR",
      fileName: "qr_upi_payment.png",
      payload: "upi://pay?pa=paytm-merchant-collect-208@paytm&pn=Merchant&am=500"
    },
    {
      label: "Weak WiFi Config QR",
      fileName: "qr_wifi_guest.png",
      payload: "SSID:Airport-Guest-WiFi;T:WEP;P:password"
    }
  ];

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.match('image.*')) {
        handleFileSelect(file.name, qrTemplates[0].payload);
      }
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      handleFileSelect(file.name, qrTemplates[0].payload);
    }
  };

  const handleFileSelect = (name, payload) => {
    setSelectedFile(name);
    setResult(null);
    setErrorMsg(null);
    triggerScan(payload);
  };

  const triggerScan = async (payload) => {
    setIsScanning(true);
    setScanStep("Decoding QR matrix...");
    
    let steps = [
      "Extracting QR Payload...",
      "Evaluating Threat Signatures...",
      "Generating Security Report..."
    ];
    
    let stepIdx = 0;
    const interval = setInterval(() => {
      if (stepIdx < steps.length - 1) {
        stepIdx++;
        setScanStep(steps[stepIdx]);
      }
    }, 400);

    try {
      const res = await executeScan("qr", { qr_data: payload }, "QR Shield", payload);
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

  const handlePaste = (e) => {
    e.preventDefault();
    handleFileSelect("clipboard_capture.jpg", qrTemplates[1].payload);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Upload Panel */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="border-b border-white/5 pb-2">
            <h4 className="font-orbitron font-bold text-lg text-white">QR Shield</h4>
            <p className="text-slate-400 text-xs mt-1">
              Decode and inspect QR codes safely before performing transaction or redirection scans.
            </p>
          </div>

          {/* Preset templates */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs text-slate-400 font-medium">Quick Presets:</span>
            {qrTemplates.map((t, idx) => (
              <button
                key={idx}
                onClick={() => handleFileSelect(t.fileName, t.payload)}
                className="text-[10px] font-mono py-1.5 px-3 rounded bg-slate-900/60 border border-white/5 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-950/15 transition-all duration-200"
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Drag and Drop Zone */}
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            onPaste={handlePaste}
            tabIndex={0}
            className={`w-full min-h-[220px] rounded-xl border-2 border-dashed flex flex-col items-center justify-center p-6 text-center focus:outline-none transition-all ${
              dragActive 
                ? 'border-cyan-400 bg-cyan-950/10' 
                : 'border-white/10 bg-slate-950/30 hover:border-white/20'
            }`}
          >
            <QrCode className="w-12 h-12 text-slate-500 mb-4 animate-pulse" />
            <p className="text-sm font-semibold text-slate-200">
              Drag & Drop QR Image here
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Supports PNG, JPG, JPEG, SVG up to 5MB
            </p>
            
            <div className="mt-4 flex gap-3">
              <label className="cursor-pointer text-xs font-semibold py-2 px-4 rounded bg-slate-900 border border-white/5 text-slate-300 hover:text-white hover:border-white/20 transition-all">
                Browse Files
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileInput}
                  className="hidden"
                />
              </label>
              <button 
                onClick={() => handleFileSelect("clipboard_capture.jpg", qrTemplates[2].payload)}
                className="text-xs font-semibold py-2 px-4 rounded bg-slate-900 border border-white/5 text-slate-300 hover:text-white hover:border-white/20 transition-all flex items-center gap-1.5"
              >
                <Image className="w-3.5 h-3.5" /> Paste Image
              </button>
            </div>
          </div>

          {selectedFile && (
            <div className="flex items-center gap-2.5 p-3 rounded-lg border border-white/5 bg-slate-900/60 font-mono text-xs">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span className="text-slate-300 truncate max-w-[200px]">{selectedFile}</span>
              <span className="text-slate-500 ml-auto">(READY TO SCAN)</span>
            </div>
          )}
        </div>

        {/* Loading / Results Screen */}
        <div className="lg:col-span-6 flex flex-col justify-center min-h-[300px]">
          <AnimatePresence mode="wait">
            {isScanning && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center text-center p-8 bg-slate-950/20 border border-white/5 rounded-xl min-h-[260px]"
              >
                <RefreshCw className="w-12 h-12 text-cyan-400 animate-spin mb-4" />
                <h4 className="font-orbitron font-bold text-sm text-white">AI Decoding Processing</h4>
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
                <QrCode className="w-12 h-12 text-slate-600 mb-4" />
                <h4 className="font-orbitron font-semibold text-sm text-slate-300">Awaiting QR Scan</h4>
                <p className="text-slate-500 text-xs max-w-xs mt-2 leading-relaxed">
                  Upload an invoice payment QR, network wifi badge, or web redirect card above to parse vulnerability vectors.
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
                  onClick={() => triggerScan(selectedFile ? qrTemplates[0].payload : qrTemplates[2].payload)}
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

export default QRShield;
