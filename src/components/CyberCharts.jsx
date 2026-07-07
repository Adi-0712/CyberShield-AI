import React from 'react';
import { motion } from 'framer-motion';

// Helper to convert degree to radians
const rad = (deg) => (deg * Math.PI) / 180;

// 1. PIE CHART - Threat Distribution
export const PieChart = ({ data }) => {
  const defaultData = [
    { name: 'Investment Scams', value: 30, color: '#3B82F6' }, // Blue
    { name: 'Phishing / Links', value: 35, color: '#EF4444' }, // Red
    { name: 'Crypto Frauds', value: 20, color: '#7C3AED' }, // Purple
    { name: 'Romance Scams', value: 15, color: '#06B6D4' }  // Cyan
  ];
  
  const chartData = data || defaultData;
  let cumulativePercent = 0;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 justify-center w-full">
      <div className="relative w-44 h-44">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {chartData.map((item, idx) => {
            const startPercent = cumulativePercent;
            cumulativePercent += item.value;

            const startAngle = (startPercent / 100) * 360;
            const endAngle = (cumulativePercent / 100) * 360;

            const x1 = 100 + 80 * Math.cos(rad(startAngle - 90));
            const y1 = 100 + 80 * Math.sin(rad(startAngle - 90));
            const x2 = 100 + 80 * Math.cos(rad(endAngle - 90));
            const y2 = 100 + 80 * Math.sin(rad(endAngle - 90));

            const largeArcFlag = item.value > 50 ? 1 : 0;
            const pathData = `M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;

            return (
              <motion.path
                key={idx}
                d={pathData}
                fill={item.color}
                opacity={0.8}
                whileHover={{ scale: 1.05, opacity: 1 }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.8 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className="cursor-pointer"
              />
            );
          })}
          <circle cx="100" cy="100" r="4" fill="#0B1020" />
        </svg>
      </div>

      <div className="flex flex-col gap-2 font-mono text-[11px] text-slate-300">
        {chartData.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
            <span>{item.name}: <strong className="text-white">{Math.round(item.value)}%</strong></span>
          </div>
        ))}
      </div>
    </div>
  );
};

// 2. LINE CHART - Threat Trends
export const LineChart = ({ points, labels }) => {
  const defaultPoints = [
    { x: 30, y: 150 },
    { x: 90, y: 120 },
    { x: 150, y: 140 },
    { x: 210, y: 80 },
    { x: 270, y: 90 },
    { x: 330, y: 40 },
    { x: 390, y: 60 }
  ];
  
  const defaultLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  const activePoints = points && points.length > 0 ? points : defaultPoints;
  const activeLabels = labels && labels.length > 0 ? labels : defaultLabels;
  
  const pathD = `M ${activePoints.map(p => `${p.x} ${p.y}`).join(' L ')}`;
  const areaD = `${pathD} L ${activePoints[activePoints.length - 1].x} 180 L ${activePoints[0].x} 180 Z`;

  return (
    <div className="w-full h-full flex flex-col justify-between">
      <svg viewBox="0 0 420 200" className="w-full h-full overflow-visible">
        {[30, 80, 130, 180].map((yVal, idx) => (
          <line key={idx} x1="20" y1={yVal} x2="400" y2={yVal} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        ))}

        <defs>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        <motion.path
          d={areaD}
          fill="url(#lineGrad)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />

        <motion.path
          d={pathD}
          fill="none"
          stroke="#3B82F6"
          strokeWidth="3.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />

        {activePoints.map((p, idx) => (
          <g key={idx} className="group cursor-pointer">
            <motion.circle
              cx={p.x}
              cy={p.y}
              r="4.5"
              fill="#06B6D4"
              stroke="#0B1020"
              strokeWidth="1.5"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.5 }}
            />
            <text x={p.x} y={p.y - 12} textAnchor="middle" fill="#06B6D4" fontSize="9" className="font-mono opacity-0 group-hover:opacity-100 transition-opacity font-bold">
              {Math.round(200 - p.y)}
            </text>
          </g>
        ))}

        {activePoints.map((p, idx) => (
          <text key={idx} x={p.x} y="195" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="9" className="font-mono">
            {activeLabels[idx]}
          </text>
        ))}
      </svg>
    </div>
  );
};

// 3. HORIZONTAL BAR CHART - Top Scam Categories
export const HorizontalBarChart = ({ categories }) => {
  const defaultCategories = [
    { name: 'Phishing', percentage: 92, count: 184, color: 'from-red-500 to-orange-500' },
    { name: 'Crypto Fraud', percentage: 84, count: 120, color: 'from-purple-500 to-indigo-500' },
    { name: 'Investment', percentage: 76, count: 110, color: 'from-blue-500 to-cyan-500' },
    { name: 'Fake Jobs', percentage: 60, count: 85, color: 'from-cyan-500 to-emerald-500' },
    { name: 'Romance', percentage: 48, count: 54, color: 'from-pink-500 to-purple-500' }
  ];

  const activeCategories = categories || defaultCategories;

  return (
    <div className="w-full flex flex-col gap-4 font-mono text-xs">
      {activeCategories.map((cat, idx) => (
        <div key={idx} className="space-y-1.5">
          <div className="flex justify-between text-slate-300">
            <span className="font-orbitron font-bold text-white">{cat.name}</span>
            <span>{cat.count} threat detections ({Math.round(cat.percentage)}%)</span>
          </div>
          <div className="w-full h-3 rounded-full bg-slate-950 border border-white/5 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${cat.percentage}%` }}
              transition={{ duration: 1, delay: idx * 0.05 }}
              className={`h-full rounded-full bg-gradient-to-r ${cat.color}`}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

// 4. VERTICAL BAR CHART - Platform-wise Detections
export const VerticalBarChart = ({ platforms }) => {
  const defaultPlatforms = [
    { name: 'WhatsApp', value: 85, color: '#22C55E' },
    { name: 'Discord', value: 65, color: '#5865F2' },
    { name: 'Telegram', value: 92, color: '#24A1DE' },
    { name: 'Twitter/X', value: 74, color: '#1DA1F2' },
    { name: 'Email inbox', value: 40, color: '#EF4444' }
  ];

  const activePlatforms = platforms || defaultPlatforms;

  return (
    <div className="w-full">
      <svg viewBox="0 0 420 200" className="w-full overflow-visible">
        {[30, 80, 130, 180].map((y, idx) => (
          <line key={idx} x1="20" y1={y} x2="400" y2={y} stroke="rgba(255,255,255,0.05)" />
        ))}

        {activePlatforms.map((plat, idx) => {
          const colWidth = 44;
          const colGap = 32;
          const x = 40 + idx * (colWidth + colGap);
          const height = (plat.value / 100) * 150;
          const y = 180 - height;

          return (
            <g key={idx} className="group cursor-pointer">
              <motion.rect
                x={x}
                width={colWidth}
                rx="4"
                fill={plat.color}
                opacity={0.8}
                initial={{ y: 180, height: 0 }}
                animate={{ y: y, height: height }}
                transition={{ duration: 0.8, ease: "easeOut", delay: idx * 0.05 }}
                whileHover={{ opacity: 1 }}
              />

              <text x={x + colWidth / 2} y={y - 8} textAnchor="middle" fill={plat.color} fontSize="9" className="font-mono opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                {Math.round(plat.value)}%
              </text>

              <text x={x + colWidth / 2} y="195" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="9" className="font-mono">
                {plat.name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

// 5. DONUT CHART - Threat Severity
export const DonutChart = ({ data }) => {
  const defaultData = [
    { name: 'Critical', value: 40, color: '#EF4444' }, // Red
    { name: 'High', value: 30, color: '#F97316' },     // Orange
    { name: 'Medium', value: 20, color: '#EAB308' },   // Yellow
    { name: 'Low', value: 10, color: '#22C55E' }       // Green
  ];

  const chartData = data && data.length > 0 ? data : defaultData;
  let cumulativeAngle = -90;
  
  const totalVal = chartData.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 justify-center w-full">
      <div className="relative w-40 h-40">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {chartData.map((item, idx) => {
            const ratio = totalVal > 0 ? (item.value / totalVal) : 0.25;
            const angleSize = ratio * 360;
            const startAngle = cumulativeAngle;
            const endAngle = cumulativeAngle + angleSize;
            cumulativeAngle += angleSize;

            const x1 = 100 + 80 * Math.cos(rad(startAngle));
            const y1 = 100 + 80 * Math.sin(rad(startAngle));
            const x2 = 100 + 80 * Math.cos(rad(endAngle));
            const y2 = 100 + 80 * Math.sin(rad(endAngle));

            const ix1 = 100 + 55 * Math.cos(rad(startAngle));
            const iy1 = 100 + 55 * Math.sin(rad(startAngle));
            const ix2 = 100 + 55 * Math.cos(rad(endAngle));
            const iy2 = 100 + 55 * Math.sin(rad(endAngle));

            const largeArc = angleSize > 180 ? 1 : 0;
            const d = `
              M ${x1} ${y1} 
              A 80 80 0 ${largeArc} 1 ${x2} ${y2}
              L ${ix2} ${iy2}
              A 55 55 0 ${largeArc} 0 ${ix1} ${iy1}
              Z
            `;

            return (
              <motion.path
                key={idx}
                d={d}
                fill={item.color}
                opacity={0.85}
                whileHover={{ scale: 1.05, opacity: 1 }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.85 }}
                transition={{ duration: 0.7, delay: idx * 0.05 }}
                className="cursor-pointer"
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="font-orbitron font-extrabold text-2xl text-white">
            {Math.round(chartData[0].value + chartData[1].value)}
          </span>
          <span className="text-[8px] uppercase tracking-widest text-slate-500 font-mono">Alert Warnings</span>
        </div>
      </div>

      <div className="flex flex-col gap-2 font-mono text-[11px] text-slate-300">
        {chartData.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
            <span>{item.name}: <strong className="text-white">{Math.round(item.value)}%</strong></span>
          </div>
        ))}
      </div>
    </div>
  );
};

// 6. AREA CHART - Daily Scan Volume
export const AreaChart = ({ points, dates }) => {
  const defaultPoints = [
    { x: 30, y: 160 },
    { x: 90, y: 130 },
    { x: 150, y: 100 },
    { x: 210, y: 120 },
    { x: 270, y: 70 },
    { x: 330, y: 50 },
    { x: 390, y: 30 }
  ];
  const defaultDates = ['June 29', 'June 30', 'July 1', 'July 2', 'July 3', 'July 4', 'Today'];

  const activePoints = points && points.length > 0 ? points : defaultPoints;
  const activeDates = dates && dates.length > 0 ? dates : defaultDates;

  const lineD = `M ${activePoints.map(p => `${p.x} ${p.y}`).join(' L ')}`;
  const areaD = `${lineD} L ${activePoints[activePoints.length - 1].x} 180 L ${activePoints[0].x} 180 Z`;

  return (
    <div className="w-full h-full flex flex-col justify-between">
      <svg viewBox="0 0 420 200" className="w-full h-full overflow-visible">
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {[30, 80, 130, 180].map((y, idx) => (
          <line key={idx} x1="20" y1={y} x2="400" y2={y} stroke="rgba(255,255,255,0.05)" />
        ))}

        <motion.path
          d={areaD}
          fill="url(#areaGrad)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />

        <motion.path
          d={lineD}
          fill="none"
          stroke="#06B6D4"
          strokeWidth="3.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />

        {activePoints.map((p, idx) => (
          <motion.circle
            key={idx}
            cx={p.x}
            cy={p.y}
            r="4.5"
            fill="#3B82F6"
            stroke="#0B1020"
            strokeWidth="1.5"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: idx * 0.05 }}
          />
        ))}

        {activePoints.map((p, idx) => (
          <text key={idx} x={p.x} y="195" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="8.5" className="font-mono">
            {activeDates[idx]}
          </text>
        ))}
      </svg>
    </div>
  );
};

// 7. GAUGE CHART - AI Confidence
export const GaugeChart = ({ score = 94.8 }) => {
  const radius = 70;
  const strokeWidth = 10;
  const circumference = Math.PI * radius; // Half circle
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <div className="relative w-44 h-24 overflow-hidden flex items-center justify-center">
        <svg className="w-full h-full absolute top-0 left-0">
          <path
            d="M 20 90 A 70 70 0 0 1 160 90"
            fill="none"
            stroke="#111827"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <motion.path
            d="M 20 90 A 70 70 0 0 1 160 90"
            fill="none"
            stroke="url(#gaugeGrad)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${circumference} ${circumference}`}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
          <defs>
            <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#EAB308" />
              <stop offset="50%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
        </svg>

        <div className="absolute bottom-1 flex flex-col items-center">
          <span className="font-orbitron font-extrabold text-3xl text-white">{score}%</span>
          <span className="text-[8px] uppercase tracking-widest text-slate-500 font-mono">Model Confidence</span>
        </div>
      </div>
      <div className="flex justify-between w-full max-w-[150px] font-mono text-[9px] text-slate-500 mt-1">
        <span>0% UNCERTAIN</span>
        <span>100% PRECISE</span>
      </div>
    </div>
  );
};

export const RadarChart = ({ scores }) => {
  const defaultScores = [85, 74, 92, 45, 60];
  const activeScores = scores && scores.length > 0 ? scores : defaultScores;
  const categories = ['Urgency', 'Lexical Risk', 'Domain Spoof', 'Metadata', 'Web3 Risk'];
  const maxVal = 100;
  
  const cx = 100;
  const cy = 100;
  const r = 70;

  const getCoords = (index, value) => {
    const angle = (index * 2 * Math.PI) / 5 - Math.PI / 2;
    const dist = (value / maxVal) * r;
    return {
      x: cx + dist * Math.cos(angle),
      y: cy + dist * Math.sin(angle)
    };
  };

  const gridPolys = [0.25, 0.5, 0.75, 1].map((scale) => {
    const pointsArr = Array.from({ length: 5 }).map((_, i) => {
      const p = getCoords(i, maxVal * scale);
      return `${p.x},${p.y}`;
    });
    return pointsArr.join(' ');
  });

  const payloadPoints = activeScores.map((val, i) => {
    const p = getCoords(i, val);
    return `${p.x},${p.y}`;
  }).join(' ');

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 justify-center w-full">
      <div className="relative w-44 h-44">
        <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
          {gridPolys.map((points, idx) => (
            <polygon
              key={idx}
              points={points}
              fill="none"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
            />
          ))}

          {Array.from({ length: 5 }).map((_, i) => {
            const outer = getCoords(i, maxVal);
            return (
              <line
                key={i}
                x1={cx}
                y1={cy}
                x2={outer.x}
                y2={outer.y}
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="1"
              />
            );
          })}

          <motion.polygon
            points={payloadPoints}
            fill="rgba(6, 182, 212, 0.25)"
            stroke="#06B6D4"
            strokeWidth="1.5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
          />

          {categories.map((cat, i) => {
            const p = getCoords(i, maxVal + 15);
            return (
              <text
                key={i}
                x={p.x}
                y={p.y}
                textAnchor="middle"
                alignmentBaseline="middle"
                fill="rgba(255,255,255,0.6)"
                fontSize="8"
                className="font-mono font-bold"
              >
                {cat}
              </text>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-col gap-2 font-mono text-[10px] text-slate-400">
        {categories.map((cat, i) => (
          <div key={i} className="flex justify-between gap-4">
            <span>{cat}:</span>
            <strong className="text-white">{activeScores[i]}%</strong>
          </div>
        ))}
      </div>
    </div>
  );
};
