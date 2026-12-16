import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Disc,
  Volume2,
  Sliders,
  Radio,
  Activity,
  Sparkles,
  Sun,
  Moon,
  HelpCircle,
  Check,
  X,
  Search,
  Download,
  RefreshCw,
  Play,
  Pause,
  Layers,
  Cpu,
  Zap,
  Eye,
  Music,
  Headphones,
  ArrowUpRight,
  ChevronRight,
  Award,
  Mic2
} from 'lucide-react';

// ============================================================================
// 1. SESSION PROJECTS, SPATIAL STEMS, KEYBOARD PADS & CATALOGS
// ============================================================================
const STORAGE_KEY = 'klangwerk_spatial_workstation_v1';

const SESSION_PROJECTS = [
  {
    id: 'midnight-tokyo',
    code: 'KW-SES-01',
    name: 'Midnight Tokyo • 124 BPM Analog Dub',
    shortLabel: 'Midnight Tokyo • 124 BPM Analog Dub',
    bpm: 124,
    baseLufs: -14.2,
    basePhasePct: 94,
    baseDspPct: 18.4,
    licenseValueUsd: 18500,
    arpNotes: [261.63, 311.13, 392.0, 523.25, 466.16, 392.0, 311.13, 293.66]
  },
  {
    id: 'solaris-drift',
    code: 'KW-SES-02',
    name: 'Solaris Drift • 110 BPM Spatial Ambient',
    shortLabel: 'Solaris Drift • 110 BPM Spatial Ambient',
    bpm: 110,
    baseLufs: -15.8,
    basePhasePct: 97,
    baseDspPct: 21.2,
    licenseValueUsd: 24000,
    arpNotes: [220.0, 277.18, 329.63, 440.0, 554.37, 440.0, 329.63, 277.18]
  },
  {
    id: 'hyperion-pulse',
    code: 'KW-SES-03',
    name: 'Hyperion Pulse • 134 BPM Cyber-Break',
    shortLabel: 'Hyperion Pulse • 134 BPM Cyber-Break',
    bpm: 134,
    baseLufs: -12.6,
    basePhasePct: 91,
    baseDspPct: 24.8,
    licenseValueUsd: 21500,
    arpNotes: [293.66, 349.23, 440.0, 587.33, 659.25, 587.33, 440.0, 349.23]
  }
];

const INITIAL_STEM_ORBS = [
  {
    id: 'stem-sub',
    label: 'Sub Bass 808',
    shortTag: '808 SUB',
    azimuthDeg: -22,
    elevationPct: 15,
    color: '#10B981',
    active: true
  },
  {
    id: 'stem-saw',
    label: 'Analog Saw Lead',
    shortTag: 'SAW LEAD',
    azimuthDeg: 48,
    elevationPct: 55,
    color: '#F97316',
    active: true
  },
  {
    id: 'stem-arp',
    label: 'Crystal Arp',
    shortTag: 'CRYSTAL ARP',
    azimuthDeg: -76,
    elevationPct: 78,
    color: '#38BDF8',
    active: true
  },
  {
    id: 'stem-pad',
    label: 'Atmos Choir Pad',
    shortTag: 'ATMOS PAD',
    azimuthDeg: 118,
    elevationPct: 92,
    color: '#8B5CF6',
    active: true
  }
];

const TACTILE_KEYS = [
  { note: 'C4', freq: 261.63 },
  { note: 'D4', freq: 293.66 },
  { note: 'Eb4', freq: 311.13 },
  { note: 'F4', freq: 349.23 },
  { note: 'G4', freq: 392.0 },
  { note: 'Ab4', freq: 415.3 },
  { note: 'Bb4', freq: 466.16 },
  { note: 'C5', freq: 523.25 }
];

const SEQUENCER_TRACKS = ['Kick', 'Snare', 'Hi-Hat', 'Synth Arp'];

const INITIAL_STEP_GRID = {
  Kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0],
  Snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
  'Hi-Hat': [1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0],
  'Synth Arp': [1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0]
};

const PATCH_CABLES = [
  { id: 'c1', from: 'VCO Oscillator', to: 'Ladder Filter', color: '#F97316' },
  { id: 'c2', from: 'Ladder Filter', to: 'Ping-Pong Delay', color: '#38BDF8' },
  { id: 'c3', from: 'Ping-Pong Delay', to: 'Spatial Panner', color: '#10B981' },
  { id: 'c4', from: 'VCO Oscillator', to: 'Spatial Panner', color: '#8B5CF6' }
];

const CABLE_PALETTE = ['#F97316', '#38BDF8', '#10B981', '#8B5CF6'];

const STEM_EXPORT_CATALOG = [
  {
    stemId: 'KW-ADM-001',
    title: 'Midnight Tokyo — Dolby Atmos 7.1.4 ADM BWF',
    category: 'Atmos ADM',
    formatSpec: '96 kHz / 24-Bit • Object Bed + 4 Spatial Stems',
    sizeMb: '412 MB',
    status: 'Ready'
  },
  {
    stemId: 'KW-MST-002',
    title: 'Midnight Tokyo — Analog Mastering Bus',
    category: 'Mastered 24-Bit',
    formatSpec: '48 kHz / 24-Bit WAV • -14.2 LUFS / -1.0 dBTP',
    sizeMb: '88 MB',
    status: 'Ready'
  },
  {
    stemId: 'KW-INS-003',
    title: 'Sub Bass 808 & Analog Saw Synth Stem',
    category: 'Instrumental',
    formatSpec: '96 kHz / 24-Bit Stereo • Dry + Shimmer Bus',
    sizeMb: '154 MB',
    status: 'Ready'
  },
  {
    stemId: 'KW-ADM-004',
    title: 'Solaris Drift — Binaural Headphone Render',
    category: 'Atmos ADM',
    formatSpec: '48 kHz / 24-Bit • HRTF Spatial Dome Mix',
    sizeMb: '118 MB',
    status: 'Ready'
  },
  {
    stemId: 'KW-MST-005',
    title: 'Hyperion Pulse — Club Sub & Break Master',
    category: 'Mastered 24-Bit',
    formatSpec: '48 kHz / 24-Bit WAV • High-Headroom Master',
    sizeMb: '94 MB',
    status: 'Ready'
  },
  {
    stemId: 'KW-INS-006',
    title: 'Crystal Arp & Atmos Choir Pad Stem',
    category: 'Instrumental',
    formatSpec: '96 kHz / 24-Bit • Wide Stereo Stem',
    sizeMb: '132 MB',
    status: 'Ready'
  }
];

function formatUsd(amount) {
  return '$' + Math.round(amount).toLocaleString('en-US');
}

// ============================================================================
// 2. INTERACTIVE SVG 360° DOLBY ATMOS 7.1.4 SPATIAL LISTENER DOME
// ============================================================================
function SpatialAtmosDomeSVG({
  stemOrbs,
  selectedStemId,
  onSelectStem,
  onMoveStem,
  monitorMode,
  isPlaying
}) {
  const svgRef = useRef(null);
  const [draggingId, setDraggingId] = useState(null);
  const [waveTick, setWaveTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWaveTick((t) => (t + 1) % 360);
    }, 90);
    return () => clearInterval(interval);
  }, []);

  const cx = 230;
  const cy = 190;
  const maxRadius = 148;

  const orbToXY = (orb) => {
    // elevationPct 0% = outer perimeter, 100% = near center zenith
    const radiusFactor = Math.max(0.2, 1 - (orb.elevationPct / 100) * 0.72);
    const r = maxRadius * radiusFactor;
    const rad = ((orb.azimuthDeg - 90) * Math.PI) / 180;
    return {
      x: cx + Math.cos(rad) * r,
      y: cy + Math.sin(rad) * r
    };
  };

  const updateOrbFromPointer = (clientX, clientY, stemId) => {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const rect = svgEl.getBoundingClientRect();
    const scaleX = 460 / rect.width;
    const scaleY = 380 / rect.height;
    const vx = (clientX - rect.left) * scaleX;
    const vy = (clientY - rect.top) * scaleY;

    const dx = vx - cx;
    const dy = vy - cy;
    const dist = Math.min(maxRadius, Math.hypot(dx, dy));
    const angleDeg = Math.round((Math.atan2(dy, dx) * 180) / Math.PI + 90);
    const wrappedAzimuth = angleDeg > 180 ? angleDeg - 360 : angleDeg < -180 ? angleDeg + 360 : angleDeg;
    const radiusFactor = Math.max(0.2, Math.min(1, dist / maxRadius));
    const elevPct = Math.round(Math.max(0, Math.min(100, ((1 - radiusFactor) / 0.8) * 100)));

    onMoveStem(stemId, wrappedAzimuth, elevPct);
  };

  const speakerNodes = [
    { label: 'L', angle: -30 },
    { label: 'C', angle: 0 },
    { label: 'R', angle: 30 },
    { label: 'Ls', angle: -105 },
    { label: 'Rs', angle: 105 },
    { label: 'Top-FL', angle: -45, inner: true },
    { label: 'Top-FR', angle: 45, inner: true }
  ];

  return (
    <div className="w-full rounded-2xl overflow-hidden border border-slate-800 bg-[#05070C]">
      <svg
        ref={svgRef}
        viewBox="0 0 460 380"
        onPointerMove={(e) => {
          if (draggingId) {
            updateOrbFromPointer(e.clientX, e.clientY, draggingId);
          }
        }}
        onPointerUp={() => setDraggingId(null)}
        onPointerLeave={() => setDraggingId(null)}
        className="w-full h-auto block select-none touch-none"
        role="img"
        aria-label="Interactive 360 Degree Dolby Atmos 7.1.4 Spatial Soundstage Dome"
      >
        <rect x="0" y="0" width="460" height="380" fill="#05070C" />

        {/* Concentric Azimuth & Elevation Rings */}
        {[0.35, 0.68, 1.0].map((factor, idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r={maxRadius * factor}
            fill="none"
            stroke={idx === 2 ? 'rgba(56, 189, 248, 0.35)' : 'rgba(148, 163, 184, 0.16)'}
            strokeWidth={idx === 2 ? '1.3' : '0.9'}
            strokeDasharray={idx === 1 ? '4 4' : 'none'}
          />
        ))}

        {/* Crosshair Axes */}
        <line x1={cx - maxRadius} y1={cy} x2={cx + maxRadius} y2={cy} stroke="rgba(148, 163, 184, 0.14)" strokeWidth="0.9" />
        <line x1={cx} y1={cy - maxRadius} x2={cx} y2={cy + maxRadius} stroke="rgba(148, 163, 184, 0.14)" strokeWidth="0.9" />

        {/* 7.1.4 Surround Speaker Nodes */}
        {speakerNodes.map((sp, i) => {
          const rad = ((sp.angle - 90) * Math.PI) / 180;
          const r = sp.inner ? maxRadius * 0.58 : maxRadius + 14;
          const sx = cx + Math.cos(rad) * r;
          const sy = cy + Math.sin(rad) * r;
          return (
            <g key={i}>
              <circle
                cx={sx}
                cy={sy}
                r={sp.inner ? 3.5 : 4.5}
                fill={monitorMode === '7.1.4 Studio Array' ? '#38BDF8' : '#64748B'}
              />
              <text
                x={sx}
                y={sy - 7}
                textAnchor="middle"
                fontSize="7.5"
                fontFamily="monospace"
                fill="#94A3B8"
              >
                {sp.label}
              </text>
            </g>
          );
        })}

        {/* Central Listener Head */}
        <circle cx={cx} cy={cy} r="15" fill="#0D1018" stroke="#F97316" strokeWidth="2" />
        <text x={cx} y={cy + 3} textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="bold" fill="#F97316">
          HRTF
        </text>

        {/* Acoustic Wave-Rings Radiating from Active Stems */}
        {stemOrbs.map((orb) => {
          if (!orb.active) return null;
          const pos = orbToXY(orb);
          const pulseR = 12 + ((waveTick * (isPlaying ? 3 : 1)) % 18);
          return (
            <circle
              key={`wave-${orb.id}`}
              cx={pos.x}
              cy={pos.y}
              r={pulseR}
              fill="none"
              stroke={orb.color}
              strokeWidth="1"
              opacity={0.35}
            />
          );
        })}

        {/* Draggable Spatial Stem Orbs */}
        {stemOrbs.map((orb) => {
          const pos = orbToXY(orb);
          const isSelected = orb.id === selectedStemId;
          return (
            <g
              key={orb.id}
              onPointerDown={(e) => {
                e.stopPropagation();
                onSelectStem(orb.id);
                setDraggingId(orb.id);
              }}
              onClick={() => onSelectStem(orb.id)}
              className="cursor-grab active:cursor-grabbing"
            >
              {isSelected && (
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r="17"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeDasharray="3 2"
                />
              )}
              <circle
                cx={pos.x}
                cy={pos.y}
                r="10.5"
                fill={orb.color}
                stroke="#05070C"
                strokeWidth="2"
                opacity={orb.active ? 1 : 0.35}
              />
              <rect
                x={pos.x - 32}
                y={pos.y + 13}
                width="64"
                height="13"
                rx="4"
                fill="#0D1018"
                stroke={isSelected ? '#FFFFFF' : orb.color}
                strokeWidth="0.9"
              />
              <text
                x={pos.x}
                y={pos.y + 22.5}
                textAnchor="middle"
                fontSize="7.2"
                fontFamily="monospace"
                fontWeight="bold"
                fill="#F8FAFC"
              >
                {orb.shortTag}
              </text>
            </g>
          );
        })}

        <text x="14" y="20" fontSize="9.5" fontFamily="monospace" fontWeight="bold" fill="#38BDF8">
          360° ATMOS DOME • DRAG ORBS (AZIMUTH &amp; ELEVATION)
        </text>
      </svg>
    </div>
  );
}

// ============================================================================
// 3. 32-BAND HARMONIC FFT SPECTRUM ANALYZER SVG
// ============================================================================
function HarmonicSpectrumSVG({
  isPlaying,
  filterCutoffHz,
  reverbPct
}) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setTick((t) => t + 1);
    }, 85);
    return () => clearInterval(id);
  }, []);

  const bandCount = 32;
  const maxBarH = 112;
  const cutoffRatio = Math.min(1, Math.max(0.15, filterCutoffHz / 8000));

  return (
    <div className="w-full rounded-2xl overflow-hidden border border-slate-800 bg-[#05070C] p-3">
      <svg
        viewBox="0 0 512 132"
        className="w-full h-auto block select-none"
        role="img"
        aria-label="32-Band Harmonic FFT Spectrum Analyzer"
      >
        <rect x="0" y="0" width="512" height="132" fill="#05070C" />

        {Array.from({ length: bandCount }).map((_, idx) => {
          const normIdx = idx / (bandCount - 1);
          const filterAtten = normIdx <= cutoffRatio ? 1 : Math.max(0.12, 1 - (normIdx - cutoffRatio) * 2.5);
          const baseWave = isPlaying
            ? Math.abs(Math.sin(tick * 0.22 + idx * 0.42)) * 0.78 +
              Math.abs(Math.cos(tick * 0.14 - idx * 0.25)) * 0.22
            : 0.14 + Math.abs(Math.sin(idx * 0.35)) * 0.12;

          const tailBoost = 1 + (reverbPct / 100) * 0.15;
          const barH = Math.max(6, Math.min(maxBarH, baseWave * maxBarH * filterAtten * tailBoost));
          const x = 8 + idx * 15.6;
          const y = 122 - barH;
          const barColor =
            normIdx < 0.25 ? '#10B981' : normIdx < 0.72 ? '#F97316' : '#8B5CF6';

          return (
            <rect
              key={idx}
              x={x}
              y={y}
              width="11"
              height={barH}
              rx="3"
              fill={barColor}
              opacity={isPlaying ? 0.92 : 0.55}
            />
          );
        })}
      </svg>
    </div>
  );
}

// ============================================================================
// 4. MODULAR PATCH-CABLE ROUTER SVG & ACOUSTIC ROOM FREQUENCY RESPONSE SVG
// ============================================================================
function ModularPatchRouterSVG({
  cables,
  onCycleCableColor
}) {
  const modulePositions = {
    'VCO Oscillator': { x: 85, y: 78 },
    'Ladder Filter': { x: 255, y: 78 },
    'Ping-Pong Delay': { x: 425, y: 78 },
    'Spatial Panner': { x: 595, y: 78 }
  };

  return (
    <div className="w-full rounded-2xl overflow-hidden border border-slate-800 bg-[#05070C]">
      <svg
        viewBox="0 0 680 156"
        className="w-full h-auto block select-none"
        role="img"
        aria-label="Interactive SVG Modular Patch-Cable Router"
      >
        <rect x="0" y="0" width="680" height="156" fill="#05070C" />

        {/* Patch Cables (Click to cycle Signal Orange / Cyan / Emerald / Violet) */}
        {cables.map((cable, idx) => {
          const p1 = modulePositions[cable.from];
          const p2 = modulePositions[cable.to];
          const midX = (p1.x + p2.x) / 2;
          const sagY = p1.y + 42 + (idx % 2) * 14;
          const d = `M ${p1.x} ${p1.y + 18} Q ${midX} ${sagY} ${p2.x} ${p2.y + 18}`;
          return (
            <g
              key={cable.id}
              onClick={() => onCycleCableColor(cable.id)}
              className="cursor-pointer"
            >
              <path d={d} fill="none" stroke={cable.color} strokeWidth="3.2" strokeLinecap="round" />
              <circle cx={midX} cy={sagY - 6} r="7" fill="#0D1018" stroke={cable.color} strokeWidth="1.5" />
              <text x={midX} y={sagY - 3.5} textAnchor="middle" fontSize="6.5" fontFamily="monospace" fill="#F8FAFC">
                #{idx + 1}
              </text>
            </g>
          );
        })}

        {/* Hardware Module Blocks */}
        {Object.entries(modulePositions).map(([name, pos]) => (
          <g key={name}>
            <rect
              x={pos.x - 62}
              y={pos.y - 20}
              width="124"
              height="38"
              rx="8"
              fill="#0D1018"
              stroke="#334155"
              strokeWidth="1.4"
            />
            <text
              x={pos.x}
              y={pos.y + 3}
              textAnchor="middle"
              fontSize="9"
              fontFamily="monospace"
              fontWeight="bold"
              fill="#F8FAFC"
            >
              {name}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function RoomFrequencyResponseSVG({
  tapeSatPct,
  stereoSpreadPct,
  glueCompPct,
  roomDecayPct,
  isDaylightUI
}) {
  const W = 740;
  const H = 240;
  const padL = 48;
  const padR = 24;
  const padT = 24;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const points = useMemo(() => {
    const pts = [];
    const steps = 24;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps; // 0 = 20Hz sub, 1 = 20kHz air
      const subLift = Math.exp(-Math.pow((t - 0.15) * 6, 2)) * (tapeSatPct / 100) * 14;
      const midGlue = Math.exp(-Math.pow((t - 0.5) * 5, 2)) * (glueCompPct / 100) * 10;
      const airSpread = Math.exp(-Math.pow((t - 0.85) * 5, 2)) * (stereoSpreadPct / 100) * 13;
      const reflectionRipple = Math.sin(t * 28) * (roomDecayPct / 100) * 4.5;
      const dbOffset = Math.max(-18, Math.min(18, subLift + midGlue + airSpread + reflectionRipple - 4));
      const x = padL + t * plotW;
      const y = padT + plotH * (0.5 - dbOffset / 36);
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [glueCompPct, roomDecayPct, stereoSpreadPct, tapeSatPct]);

  return (
    <div
      className={`w-full rounded-2xl border p-4 ${
        isDaylightUI ? 'bg-white border-slate-200' : 'bg-[#080B13] border-slate-800'
      }`}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto block select-none"
        role="img"
        aria-label="Frequency Response and Dynamic Range Mastering Curve"
      >
        {[-12, 0, 12].map((dbVal) => {
          const y = padT + plotH * (0.5 - dbVal / 36);
          return (
            <g key={dbVal}>
              <line
                x1={padL}
                y1={y}
                x2={W - padR}
                y2={y}
                stroke={dbVal === 0 ? '#F97316' : isDaylightUI ? '#E2E8F0' : '#1E293B'}
                strokeWidth={dbVal === 0 ? '1.2' : '0.9'}
                strokeDasharray={dbVal === 0 ? '4 4' : 'none'}
              />
              <text
                x={padL - 8}
                y={y + 3.5}
                textAnchor="end"
                fontSize="9"
                fontFamily="monospace"
                fill={isDaylightUI ? '#475569' : '#94A3B8'}
              >
                {dbVal > 0 ? `+${dbVal}dB` : `${dbVal}dB`}
              </text>
            </g>
          );
        })}

        <polyline
          fill="none"
          stroke="#38BDF8"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />

        {[
          { label: '20 Hz SUB', x: padL },
          { label: '250 Hz LOW-MID', x: padL + plotW * 0.33 },
          { label: '4 kHz PRESENCE', x: padL + plotW * 0.67 },
          { label: '20 kHz AIR', x: W - padR }
        ].map((lbl) => (
          <text
            key={lbl.label}
            x={lbl.x}
            y={H - 10}
            textAnchor="middle"
            fontSize="9"
            fontFamily="monospace"
            fill={isDaylightUI ? '#475569' : '#94A3B8'}
          >
            {lbl.label}
          </text>
        ))}
      </svg>
    </div>
  );
}

// ============================================================================
// 5. MAIN APPLICATION COMPONENT: KLANGWERK SPATIAL
// ============================================================================
export default function App() {
  const initialStored = useMemo(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          themeMode: parsed.themeMode === 'daylight' ? 'daylight' : 'dark',
          selectedProjectId: SESSION_PROJECTS.some((p) => p.id === parsed.selectedProjectId)
            ? parsed.selectedProjectId
            : 'midnight-tokyo',
          stemOrbs:
            Array.isArray(parsed.stemOrbs) && parsed.stemOrbs.length === INITIAL_STEM_ORBS.length
              ? parsed.stemOrbs
              : INITIAL_STEM_ORBS,
          waveform: ['sawtooth', 'triangle', 'sine', 'square'].includes(parsed.waveform)
            ? parsed.waveform
            : 'sawtooth',
          filterCutoffHz:
            typeof parsed.filterCutoffHz === 'number' ? parsed.filterCutoffHz : 2400,
          reverbPct: typeof parsed.reverbPct === 'number' ? parsed.reverbPct : 38,
          stepGrid:
            parsed.stepGrid && typeof parsed.stepGrid === 'object'
              ? parsed.stepGrid
              : INITIAL_STEP_GRID
        };
      }
    } catch {
      // Fallback cleanly
    }
    return {
      themeMode: 'dark',
      selectedProjectId: 'midnight-tokyo',
      stemOrbs: INITIAL_STEM_ORBS,
      waveform: 'sawtooth',
      filterCutoffHz: 2400,
      reverbPct: 38,
      stepGrid: INITIAL_STEP_GRID
    };
  }, []);

  // Top Studio Console Header & Navigation State
  const [activeTab, setActiveTab] = useState('deck'); // 'deck' | 'patch' | 'mastering' | 'stems'
  const [themeMode, setThemeMode] = useState(initialStored.themeMode);
  const [selectedProjectId, setSelectedProjectId] = useState(initialStored.selectedProjectId);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [toastBanner, setToastBanner] = useState('');

  // Module 1: 360° Spatial Dome & Playable Synth Deck State
  const [stemOrbs, setStemOrbs] = useState(initialStored.stemOrbs);
  const [selectedStemId, setSelectedStemId] = useState('stem-saw');
  const [monitorMode, setMonitorMode] = useState('7.1.4 Studio Array');
  const [waveform, setWaveform] = useState(initialStored.waveform);
  const [filterCutoffHz, setFilterCutoffHz] = useState(initialStored.filterCutoffHz);
  const [reverbPct, setReverbPct] = useState(initialStored.reverbPct);
  const [isSynthPlaying, setIsSynthPlaying] = useState(false);

  // Module 2: Modular Patch-Cable Matrix & 16-Step Sequencer State
  const [stepGrid, setStepGrid] = useState(initialStored.stepGrid);
  const [patchCables, setPatchCables] = useState(PATCH_CABLES);

  // Module 3: Acoustic Room Simulation & Mastering Chain State
  const [tapeSatPct, setTapeSatPct] = useState(42);
  const [stereoSpreadPct, setStereoSpreadPct] = useState(64);
  const [glueCompPct, setGlueCompPct] = useState(36);
  const [roomDecayPct, setRoomDecayPct] = useState(28);

  // Module 4: Multi-Track Stem Export & Commercial Sync Licensing State
  const [stemCategoryFilter, setStemCategoryFilter] = useState('All');
  const [stemSearch, setStemSearch] = useState('');
  const [syncTier, setSyncTier] = useState('Global OTT & Cinema');

  // Web Audio API Synthesizer Engine Ref
  const audioCtxRef = useRef(null);
  const arpStepRef = useRef(0);

  const currentProject = useMemo(
    () => SESSION_PROJECTS.find((p) => p.id === selectedProjectId) || SESSION_PROJECTS[0],
    [selectedProjectId]
  );

  const selectedStem = useMemo(
    () => stemOrbs.find((s) => s.id === selectedStemId) || stemOrbs[0],
    [stemOrbs, selectedStemId]
  );

  // Play a single note via Web Audio API
  const playSynthNote = (freq, durationSec = 0.26) => {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextClass();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = waveform;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(filterCutoffHz, ctx.currentTime);

      const peakGain = 0.12 + (reverbPct / 100) * 0.05;
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(peakGain, ctx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + durationSec);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + durationSec + 0.02);
    } catch {
      // Safe fallback if browser blocks autoplay
    }
  };

  // Arpeggio loop when Play / Stop Live Synth is active
  useEffect(() => {
    if (!isSynthPlaying) return;
    const stepMs = Math.max(120, Math.round((60 / currentProject.bpm / 2) * 1000));
    const timer = setInterval(() => {
      const notes = currentProject.arpNotes;
      const freq = notes[arpStepRef.current % notes.length];
      arpStepRef.current += 1;
      playSynthNote(freq, stepMs / 1100);
    }, stepMs);
    return () => clearInterval(timer);
  }, [isSynthPlaying, currentProject, waveform, filterCutoffHz, reverbPct]);

  // Persist user configuration to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          themeMode,
          selectedProjectId,
          stemOrbs,
          waveform,
          filterCutoffHz,
          reverbPct,
          stepGrid
        })
      );
    } catch {
      // Ignore storage quota warnings
    }
  }, [
    filterCutoffHz,
    reverbPct,
    selectedProjectId,
    stemOrbs,
    stepGrid,
    themeMode,
    waveform
  ]);

  useEffect(() => {
    if (!toastBanner) return;
    const t = setTimeout(() => setToastBanner(''), 3200);
    return () => clearTimeout(t);
  }, [toastBanner]);

  // ==========================================================================
  // LIVE ACOUSTIC & MASTERING KPI TELEMETRY
  // ==========================================================================
  const acousticTelemetry = useMemo(() => {
    const loudnessBoost =
      (tapeSatPct / 100) * 1.6 +
      (glueCompPct / 100) * 1.4 +
      (isSynthPlaying ? 0.6 : 0);
    const lufsVal = Number(
      Math.min(-8.5, currentProject.baseLufs + loudnessBoost).toFixed(1)
    );

    const phaseCorr = Math.max(
      76,
      Math.min(99, Math.round(currentProject.basePhasePct - (stereoSpreadPct - 60) * 0.14))
    );

    const activeStemCount = stemOrbs.filter((s) => s.active).length;
    const dspLoadPct = Number(
      (
        currentProject.baseDspPct +
        activeStemCount * 2.4 +
        (reverbPct / 100) * 6.5 +
        (isSynthPlaying ? 4.2 : 0)
      ).toFixed(1)
    );

    const tierMultiplier =
      syncTier === 'Global OTT & Cinema'
        ? 1.0
        : syncTier === 'Worldwide Broadcast & Ad'
        ? 1.35
        : 0.65;
    const licenseValue = Math.round(currentProject.licenseValueUsd * tierMultiplier);

    return {
      lufsVal,
      phaseCorr,
      dspLoadPct,
      licenseValue
    };
  }, [
    currentProject,
    glueCompPct,
    isSynthPlaying,
    reverbPct,
    stemOrbs,
    stereoSpreadPct,
    syncTier,
    tapeSatPct
  ]);

  // Module 4: Filtered Stems
  const filteredStems = useMemo(() => {
    return STEM_EXPORT_CATALOG.filter((item) => {
      const matchesCat =
        stemCategoryFilter === 'All' || item.category === stemCategoryFilter;
      const q = stemSearch.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.stemId.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.formatSpec.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [stemCategoryFilter, stemSearch]);

  // ==========================================================================
  // INTERACTION HANDLERS
  // ==========================================================================
  const handleMoveStemOrb = (stemId, azimuthDeg, elevationPct) => {
    setStemOrbs((prev) =>
      prev.map((orb) =>
        orb.id === stemId ? { ...orb, azimuthDeg, elevationPct } : orb
      )
    );
  };

  const handleToggleStep = (track, stepIdx) => {
    setStepGrid((prev) => {
      const currentRow = prev[track] || [];
      const nextRow = currentRow.map((val, idx) => (idx === stepIdx ? (val ? 0 : 1) : val));
      return { ...prev, [track]: nextRow };
    });
  };

  const handleCycleCableColor = (cableId) => {
    setPatchCables((prev) =>
      prev.map((c) => {
        if (c.id !== cableId) return c;
        const currIdx = CABLE_PALETTE.indexOf(c.color);
        const nextColor = CABLE_PALETTE[(currIdx + 1) % CABLE_PALETTE.length];
        return { ...c, color: nextColor };
      })
    );
  };

  const applyRoomPreset = (preset) => {
    if (preset === 'abbey') {
      setTapeSatPct(38);
      setStereoSpreadPct(68);
      setGlueCompPct(34);
      setRoomDecayPct(24);
    } else if (preset === 'car') {
      setTapeSatPct(56);
      setStereoSpreadPct(42);
      setGlueCompPct(58);
      setRoomDecayPct(12);
    } else if (preset === 'club') {
      setTapeSatPct(74);
      setStereoSpreadPct(82);
      setGlueCompPct(66);
      setRoomDecayPct(48);
    }
    setToastBanner('Acoustic mastering profile applied');
  };

  const handleExportCueSheetCsv = () => {
    const rows = [
      ['KLANGWERK SPATIAL — DOLBY ATMOS CUE SHEET & STEM MANIFEST'],
      ['Session Project', currentProject.shortLabel],
      ['Integrated Loudness', `${acousticTelemetry.lufsVal} LUFS`],
      ['Spatial Binaural Width', `360° Atmos 7.1.4 • ${acousticTelemetry.phaseCorr}% Phase Correlation`],
      ['Sync License Tier', `${syncTier} (${formatUsd(acousticTelemetry.licenseValue)})`],
      [],
      ['Stem ID', 'Title', 'Category', 'Format Spec', 'File Size', 'Status'],
      ...STEM_EXPORT_CATALOG.map((s) => [
        s.stemId,
        `"${s.title.replace(/"/g, '""')}"`,
        s.category,
        `"${s.formatSpec.replace(/"/g, '""')}"`,
        s.sizeMb,
        s.status
      ])
    ];

    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `KlangWerk-${currentProject.code}-AtmosCueSheet.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setToastBanner('Atmos Cue Sheet & Stem Manifest (.CSV) exported');
  };

  const isDaylightUI = themeMode === 'daylight';
  const pageBg = isDaylightUI ? 'bg-[#F4F4F5] text-slate-900' : 'bg-[#06070B] text-slate-100';
  const headerBg = isDaylightUI
    ? 'bg-white/95 border-zinc-200'
    : 'bg-[#06070B]/90 border-slate-800/90';
  const cardBg = isDaylightUI
    ? 'bg-white border-zinc-200 shadow-sm'
    : 'bg-[#0D1018] border-slate-800/90 shadow-xl';
  const subPanelBg = isDaylightUI
    ? 'bg-zinc-50 border-zinc-200'
    : 'bg-[#080B13] border-slate-800/80';
  const mutedText = isDaylightUI ? 'text-zinc-500' : 'text-slate-400';

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-300 overflow-x-hidden flex flex-col ${pageBg}`}
    >
      {/* Toast Notification Banner */}
      {toastBanner && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl bg-orange-500 text-slate-950 text-xs sm:text-sm font-bold shadow-2xl flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" />
          <span>{toastBanner}</span>
        </div>
      )}

      {/* ====================================================================
          TOP STUDIO CONSOLE HEADER & 4 CORE MODULES
         ==================================================================== */}
      <header className={`sticky top-0 z-30 w-full border-b backdrop-blur-xl ${headerBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Brand Crest + Session Project Selector */}
          <div className="flex flex-wrap items-center gap-3 min-w-0">
            <div className="flex items-center gap-2.5 shrink-0">
              <div
                className={`w-9 h-9 rounded-xl border flex items-center justify-center ${
                  isDaylightUI
                    ? 'bg-orange-50 border-orange-300 text-orange-600'
                    : 'bg-orange-500/15 border-orange-500/40 text-orange-500'
                }`}
              >
                <Disc className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-sm sm:text-base tracking-tight block leading-none">
                  KlangWerk Spatial
                </span>
                <span
                  className={`text-[10px] uppercase tracking-[0.2em] font-semibold ${mutedText}`}
                >
                  Dolby Atmos &amp; Modular Synth OS
                </span>
              </div>
            </div>

            <select
              aria-label="Select Session Project"
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              className={`pl-3 pr-8 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer focus:outline-none ${
                isDaylightUI
                  ? 'bg-zinc-100 border-zinc-300 text-slate-800 hover:border-orange-500'
                  : 'bg-[#0D1018] border-slate-700 text-slate-100 hover:border-orange-500/60'
              }`}
            >
              {SESSION_PROJECTS.map((proj) => (
                <option key={proj.id} value={proj.id}>
                  {proj.shortLabel}
                </option>
              ))}
            </select>
          </div>

          {/* Right Controls: Play / Stop Live Synth, Daylight/Dark & ? Guide */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                const next = !isSynthPlaying;
                setIsSynthPlaying(next);
                if (next) {
                  playSynthNote(currentProject.arpNotes[0], 0.25);
                }
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                isSynthPlaying
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/25'
                  : 'bg-orange-500 hover:bg-orange-400 text-slate-950 shadow-md shadow-orange-500/25'
              }`}
            >
              {isSynthPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Stop Live Synth</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Play Live Synth</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setThemeMode((t) => (t === 'dark' ? 'daylight' : 'dark'))}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition cursor-pointer ${
                isDaylightUI
                  ? 'bg-slate-900 border-slate-900 text-white hover:bg-slate-800'
                  : 'bg-[#0D1018] border-slate-700 text-slate-200 hover:border-slate-500'
              }`}
            >
              {isDaylightUI ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-sky-400" />
                  <span className="hidden sm:inline">Tactile Obsidian</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-orange-400" />
                  <span className="hidden sm:inline">Anodized Daylight</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsGuideOpen(true)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition cursor-pointer ${
                isDaylightUI
                  ? 'bg-white border-zinc-300 text-slate-700 hover:bg-zinc-100'
                  : 'bg-[#0D1018] border-slate-700 text-slate-200 hover:border-slate-500'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5 text-orange-500" />
              <span>? Guide</span>
            </button>
          </div>
        </div>

        {/* 4 Core Navigation Pills */}
        <div
          className={`border-t ${
            isDaylightUI
              ? 'border-zinc-200/80 bg-zinc-50/90'
              : 'border-slate-800/80 bg-[#080B13]/90'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center gap-2">
            {[
              { id: 'deck', label: '01. 360° Atmos & Synth Deck', icon: Headphones },
              { id: 'patch', label: '02. Modular Patch Matrix', icon: Sliders },
              { id: 'mastering', label: '03. LUFS Mastering & Room Sim', icon: Activity },
              { id: 'stems', label: '04. Stem Export & Licensing', icon: Music }
            ].map((tab) => {
              const IconComp = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer ${
                    isActive
                      ? 'bg-orange-500 text-slate-950 font-bold shadow-md shadow-orange-500/20'
                      : isDaylightUI
                      ? 'text-zinc-600 hover:bg-zinc-200/70'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* ====================================================================
          MAIN STUDIO WORKSPACE
         ==================================================================== */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-5 flex-1 flex flex-col gap-5">
        {/* TOP 4 LIVE ACOUSTIC & MASTERING KPI CARDS */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* KPI 1: Integrated Loudness (LUFS) */}
          <div className={`rounded-2xl p-4 border ${cardBg}`}>
            <div className="flex items-center justify-between mb-1.5">
              <span className={`text-[11px] font-semibold uppercase tracking-wider ${mutedText}`}>
                Integrated Loudness (LUFS)
              </span>
              <Volume2 className="w-4 h-4 text-emerald-500" />
            </div>
            <p className="text-xl sm:text-2xl font-bold tracking-tight text-emerald-500">
              {acousticTelemetry.lufsVal} LUFS
            </p>
            <p className={`text-xs font-medium mt-1 ${mutedText}`}>
              -1.0 dBTP True Peak Safe
            </p>
          </div>

          {/* KPI 2: Spatial Binaural Width */}
          <div className={`rounded-2xl p-4 border ${cardBg}`}>
            <div className="flex items-center justify-between mb-1.5">
              <span className={`text-[11px] font-semibold uppercase tracking-wider ${mutedText}`}>
                Spatial Binaural Width
              </span>
              <Radio className="w-4 h-4 text-sky-400" />
            </div>
            <p className="text-xl sm:text-2xl font-bold tracking-tight text-sky-400">
              360° Atmos 7.1.4
            </p>
            <p className="text-xs text-emerald-500 font-medium mt-1">
              {acousticTelemetry.phaseCorr}% Phase Correlation
            </p>
          </div>

          {/* KPI 3: Analog DSP Engine Load */}
          <div className={`rounded-2xl p-4 border ${cardBg}`}>
            <div className="flex items-center justify-between mb-1.5">
              <span className={`text-[11px] font-semibold uppercase tracking-wider ${mutedText}`}>
                Analog DSP Engine Load
              </span>
              <Cpu className="w-4 h-4 text-orange-500" />
            </div>
            <p className="text-xl sm:text-2xl font-bold tracking-tight text-orange-500">
              {acousticTelemetry.dspLoadPct}% DSP
            </p>
            <p className={`text-xs font-medium mt-1 ${mutedText}`}>
              96 kHz / 32-Bit Float
            </p>
          </div>

          {/* KPI 4: Sync & Stem License Value */}
          <div className={`rounded-2xl p-4 border ${cardBg}`}>
            <div className="flex items-center justify-between mb-1.5">
              <span className={`text-[11px] font-semibold uppercase tracking-wider ${mutedText}`}>
                Sync &amp; Stem License Value
              </span>
              <Award className="w-4 h-4 text-violet-400" />
            </div>
            <p className="text-xl sm:text-2xl font-bold tracking-tight">
              {formatUsd(acousticTelemetry.licenseValue)}
            </p>
            <p className="text-xs text-violet-400 font-medium mt-1">
              Commercial Buyout • Stems Ready
            </p>
          </div>
        </section>

        {/* ==================================================================
            MODULE 1: INTERACTIVE 360° SPATIAL DOLBY ATMOS DOME & SYNTH DECK
           ================================================================== */}
        {activeTab === 'deck' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left/Center (6 Cols): 360° Spatial Listener Dome & Stem Position Controls */}
            <div className={`lg:col-span-6 rounded-3xl p-5 border flex flex-col gap-4 ${cardBg}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                    Dolby Atmos Spatial Object Renderer
                  </span>
                  <h2 className="text-base sm:text-lg font-bold mt-0.5">
                    360° Spatial Soundstage Dome
                  </h2>
                </div>

                <div className="flex gap-1.5">
                  {['7.1.4 Studio Array', 'Binaural Headphone'].map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setMonitorMode(mode)}
                      className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold border transition cursor-pointer ${
                        monitorMode === mode
                          ? 'bg-sky-400 border-sky-300 text-slate-950 font-bold'
                          : `${subPanelBg} hover:border-sky-400/50`
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <SpatialAtmosDomeSVG
                stemOrbs={stemOrbs}
                selectedStemId={selectedStemId}
                onSelectStem={setSelectedStemId}
                onMoveStem={handleMoveStemOrb}
                monitorMode={monitorMode}
                isPlaying={isSynthPlaying}
              />

              {/* Selected Stem Azimuth & Elevation Sliders */}
              {selectedStem && (
                <div className={`p-4 rounded-2xl border space-y-3 ${subPanelBg}`}>
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span style={{ color: selectedStem.color }}>
                      Selected Object: {selectedStem.label}
                    </span>
                    <span className="font-mono">
                      Az {selectedStem.azimuthDeg}° • El {selectedStem.elevationPct}%
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className={`block text-[11px] font-semibold mb-1 ${mutedText}`}>
                        Azimuth Angle (-180° to +180°)
                      </label>
                      <input
                        type="range"
                        min={-180}
                        max={180}
                        step={2}
                        value={selectedStem.azimuthDeg}
                        onChange={(e) =>
                          handleMoveStemOrb(
                            selectedStem.id,
                            Number(e.target.value),
                            selectedStem.elevationPct
                          )
                        }
                        className="w-full accent-sky-400 cursor-pointer"
                      />
                    </div>

                    <div>
                      <label className={`block text-[11px] font-semibold mb-1 ${mutedText}`}>
                        Elevation Height (0% to 100%)
                      </label>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={2}
                        value={selectedStem.elevationPct}
                        onChange={(e) =>
                          handleMoveStemOrb(
                            selectedStem.id,
                            selectedStem.azimuthDeg,
                            Number(e.target.value)
                          )
                        }
                        className="w-full accent-orange-500 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right (6 Cols): 32-Band FFT Spectrum, Synth Controls & 8 Tactile Pads */}
            <div className={`lg:col-span-6 rounded-3xl p-5 border flex flex-col gap-4 ${cardBg}`}>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-orange-500">
                    OP-Style Tactile Engine &amp; Spectrum
                  </span>
                  <h2 className="text-base sm:text-lg font-bold mt-0.5">
                    32-Band FFT &amp; Polyphonic Synth
                  </h2>
                </div>
                <span className="font-mono text-xs font-bold text-orange-500">
                  {currentProject.bpm} BPM
                </span>
              </div>

              <HarmonicSpectrumSVG
                isPlaying={isSynthPlaying}
                filterCutoffHz={filterCutoffHz}
                reverbPct={reverbPct}
              />

              {/* Waveform Selector */}
              <div>
                <span className={`block text-[11px] font-semibold mb-1.5 ${mutedText}`}>
                  Oscillator Waveform
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { id: 'sawtooth', label: 'Sawtooth' },
                    { id: 'triangle', label: 'Triangle' },
                    { id: 'sine', label: 'Sine' },
                    { id: 'square', label: 'Square' }
                  ].map((wf) => (
                    <button
                      key={wf.id}
                      type="button"
                      onClick={() => setWaveform(wf.id)}
                      className={`py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                        waveform === wf.id
                          ? 'bg-orange-500 border-orange-400 text-slate-950 font-bold'
                          : `${subPanelBg} hover:border-orange-500/50`
                      }`}
                    >
                      {wf.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Filter Cutoff & Shimmer Reverb Sliders */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Low-Pass Filter Cutoff</span>
                    <span className="font-mono text-orange-500">{filterCutoffHz} Hz</span>
                  </div>
                  <input
                    type="range"
                    min={120}
                    max={8000}
                    step={40}
                    value={filterCutoffHz}
                    onChange={(e) => setFilterCutoffHz(Number(e.target.value))}
                    className="w-full accent-orange-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Shimmer Reverb Tail</span>
                    <span className="font-mono text-violet-400">{reverbPct}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={2}
                    value={reverbPct}
                    onChange={(e) => setReverbPct(Number(e.target.value))}
                    className="w-full accent-violet-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* 8 Playable Tactile Keyboard Pads (C4 to C5) */}
              <div>
                <span className={`block text-[11px] font-semibold mb-1.5 ${mutedText}`}>
                  8 Playable Tactile Note Pads (C4 – C5)
                </span>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                  {TACTILE_KEYS.map((k) => (
                    <button
                      key={k.note}
                      type="button"
                      onClick={() => playSynthNote(k.freq, 0.32)}
                      className={`py-3 rounded-xl font-mono text-xs font-bold border transition active:scale-95 cursor-pointer ${
                        isDaylightUI
                          ? 'bg-zinc-100 border-zinc-300 text-slate-900 hover:bg-orange-500 hover:text-slate-950'
                          : 'bg-[#080B13] border-slate-700 text-slate-100 hover:border-orange-500 hover:bg-orange-500/20'
                      }`}
                    >
                      {k.note}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ==================================================================
            MODULE 2: MODULAR PATCH-CABLE MATRIX & 16-STEP SEQUENCER
           ================================================================== */}
        {activeTab === 'patch' && (
          <section className={`rounded-3xl p-5 border flex flex-col gap-5 ${cardBg}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-orange-500">
                  Eurorack Signal Routing &amp; 16-Step Pattern Grid
                </span>
                <h2 className="text-base sm:text-lg font-bold mt-0.5">
                  Modular Patch-Cable Matrix &amp; Step Sequencer
                </h2>
              </div>
              <span className="text-xs font-mono text-sky-400">
                Click any patch cable to cycle color
              </span>
            </div>

            <ModularPatchRouterSVG
              cables={patchCables}
              onCycleCableColor={handleCycleCableColor}
            />

            {/* 16-Step Drum & Arpeggio Matrix Sequencer */}
            <div className="space-y-2.5 overflow-x-auto">
              {SEQUENCER_TRACKS.map((track) => {
                const steps = stepGrid[track] || [];
                return (
                  <div key={track} className="flex items-center gap-3 min-w-[540px]">
                    <span className="w-24 text-xs font-mono font-bold shrink-0">{track}</span>
                    <div className="grid grid-cols-16 gap-1.5 flex-1">
                      {steps.map((active, stepIdx) => (
                        <button
                          key={stepIdx}
                          type="button"
                          onClick={() => handleToggleStep(track, stepIdx)}
                          aria-label={`${track} step ${stepIdx + 1}`}
                          className={`h-8 rounded-lg text-[10px] font-mono font-bold border transition cursor-pointer ${
                            active
                              ? 'bg-orange-500 border-orange-400 text-slate-950'
                              : `${subPanelBg} text-slate-500 hover:border-orange-500/50`
                          }`}
                        >
                          {stepIdx + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ==================================================================
            MODULE 3: ACOUSTIC ROOM SIMULATION & MASTERING CHAIN LAB
           ================================================================== */}
        {activeTab === 'mastering' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className={`lg:col-span-5 rounded-3xl p-5 border flex flex-col gap-5 ${cardBg}`}>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-500">
                  Mastering Bus &amp; Spatial Room Calibration
                </span>
                <h2 className="text-base font-bold mt-0.5">Acoustic Environment Presets</h2>

                <div className="grid grid-cols-3 gap-2 mt-3">
                  {[
                    { id: 'abbey', label: 'Abbey Mastering Suite' },
                    { id: 'car', label: 'Car Stereo Translation Check' },
                    { id: 'club', label: 'Club Sub-Array Test' }
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => applyRoomPreset(p.id)}
                      className={`py-2 px-2 rounded-xl text-[11px] font-semibold border transition cursor-pointer ${
                        isDaylightUI
                          ? 'bg-zinc-100 border-zinc-300 text-slate-800 hover:border-orange-500'
                          : 'bg-[#080B13] border-slate-700 text-slate-200 hover:border-orange-500/60'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Analog Tape Saturation</span>
                    <span className="font-mono text-orange-500">{tapeSatPct}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={2}
                    value={tapeSatPct}
                    onChange={(e) => setTapeSatPct(Number(e.target.value))}
                    className="w-full accent-orange-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Stereo Imager Spread</span>
                    <span className="font-mono text-sky-400">{stereoSpreadPct}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={2}
                    value={stereoSpreadPct}
                    onChange={(e) => setStereoSpreadPct(Number(e.target.value))}
                    className="w-full accent-sky-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Multiband Glue Compression</span>
                    <span className="font-mono text-emerald-500">{glueCompPct}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={2}
                    value={glueCompPct}
                    onChange={(e) => setGlueCompPct(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Room Early-Reflection Decay</span>
                    <span className="font-mono text-violet-400">{roomDecayPct}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={2}
                    value={roomDecayPct}
                    onChange={(e) => setRoomDecayPct(Number(e.target.value))}
                    className="w-full accent-violet-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className={`lg:col-span-7 rounded-3xl p-5 border flex flex-col gap-4 ${cardBg}`}>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                  Real-Time Spectral &amp; Dynamic Response
                </span>
                <h2 className="text-base sm:text-lg font-bold mt-0.5">
                  Frequency Response &amp; Dynamic Range Curve
                </h2>
              </div>

              <RoomFrequencyResponseSVG
                tapeSatPct={tapeSatPct}
                stereoSpreadPct={stereoSpreadPct}
                glueCompPct={glueCompPct}
                roomDecayPct={roomDecayPct}
                isDaylightUI={isDaylightUI}
              />
            </div>
          </section>
        )}

        {/* ==================================================================
            MODULE 4: MULTI-TRACK STEM EXPORT & COMMERCIAL SYNC LICENSING LEDGER
           ================================================================== */}
        {activeTab === 'stems' && (
          <section className={`rounded-3xl p-5 border flex flex-col gap-4 ${cardBg}`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-orange-500">
                  Dolby Atmos ADM BWF &amp; Commercial Sync Rights
                </span>
                <h2 className="text-base sm:text-lg font-bold mt-0.5">
                  Multi-Track Stem Export &amp; Licensing Ledger
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative w-48">
                  <Search
                    className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 ${mutedText}`}
                  />
                  <input
                    type="text"
                    value={stemSearch}
                    onChange={(e) => setStemSearch(e.target.value)}
                    placeholder="Filter stems or format..."
                    className={`w-full pl-8 pr-3 py-1.5 rounded-xl text-xs border focus:outline-none ${
                      isDaylightUI
                        ? 'bg-zinc-50 border-zinc-300 text-slate-900'
                        : 'bg-[#080B13] border-slate-700 text-slate-100'
                    }`}
                  />
                </div>

                <button
                  type="button"
                  onClick={handleExportCueSheetCsv}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-orange-500 hover:bg-orange-400 text-slate-950 flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export Atmos Cue Sheet &amp; Stem Manifest (.CSV)</span>
                </button>
              </div>
            </div>

            {/* Sync License Quote Selector & Category Filter */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {['All', 'Atmos ADM', 'Mastered 24-Bit', 'Instrumental'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setStemCategoryFilter(cat)}
                    className={`px-3 py-1 rounded-xl text-[11px] font-semibold border transition cursor-pointer ${
                      stemCategoryFilter === cat
                        ? 'bg-orange-500 border-orange-400 text-slate-950 font-bold'
                        : `${subPanelBg} hover:border-orange-500/50`
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <span className={`text-xs font-semibold ${mutedText}`}>Sync License Tier:</span>
                <select
                  aria-label="Sync License Tier"
                  value={syncTier}
                  onChange={(e) => setSyncTier(e.target.value)}
                  className={`px-2.5 py-1 rounded-xl text-xs font-semibold border cursor-pointer ${
                    isDaylightUI
                      ? 'bg-zinc-100 border-zinc-300 text-slate-800'
                      : 'bg-[#080B13] border-slate-700 text-slate-100'
                  }`}
                >
                  <option>Global OTT &amp; Cinema</option>
                  <option>Worldwide Broadcast &amp; Ad</option>
                  <option>Indie Game &amp; Web</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-800/40">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr
                    className={
                      isDaylightUI
                        ? 'bg-zinc-100 text-zinc-600 border-b border-zinc-200'
                        : 'bg-[#080B13] text-slate-400 border-b border-slate-800'
                    }
                  >
                    <th className="py-2.5 px-3.5 font-semibold">Stem ID</th>
                    <th className="py-2.5 px-3.5 font-semibold">Track &amp; Format Spec</th>
                    <th className="py-2.5 px-3.5 font-semibold hidden sm:table-cell">Category</th>
                    <th className="py-2.5 px-3.5 font-semibold text-right">Size</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/30">
                  {filteredStems.map((stem) => (
                    <tr
                      key={stem.stemId}
                      className={isDaylightUI ? 'hover:bg-zinc-50' : 'hover:bg-slate-800/30'}
                    >
                      <td className="py-3 px-3.5 font-mono font-bold text-orange-500 whitespace-nowrap">
                        {stem.stemId}
                      </td>
                      <td className="py-3 px-3.5">
                        <p className="font-bold">{stem.title}</p>
                        <p className={`text-[11px] mt-0.5 ${mutedText}`}>{stem.formatSpec}</p>
                      </td>
                      <td className="py-3 px-3.5 font-mono text-sky-400 hidden sm:table-cell whitespace-nowrap">
                        {stem.category}
                      </td>
                      <td className="py-3 px-3.5 font-mono text-right whitespace-nowrap text-emerald-500">
                        {stem.sizeMb}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      {/* ====================================================================
          STUDIO WORKSTATION GUIDE MODAL ('? Guide')
         ==================================================================== */}
      {isGuideOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className={`relative w-full max-w-xl rounded-3xl p-6 sm:p-7 border ${cardBg}`}>
            <button
              type="button"
              onClick={() => setIsGuideOpen(false)}
              aria-label="Close Studio Guide"
              className="absolute top-4 right-4 w-8 h-8 rounded-full border border-slate-700/60 flex items-center justify-center hover:bg-slate-800/40 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-orange-500">
              KlangWerk Spatial • Workstation Guide
            </span>
            <h3 className="text-xl font-bold mt-1 mb-4">
              Spatial 360° Mixing, Web Audio Synthesis &amp; Mastering
            </h3>

            <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
              <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                <p className="font-bold text-orange-500 mb-1">01. 360° Atmos &amp; Synth Deck</p>
                <p className={mutedText}>
                  Drag stem orbs directly across the 7.1.4 SVG dome, click <strong>Play Live Synth</strong>{' '}
                  to run the session arpeggio, or tap the 8 tactile C4–C5 note pads.
                </p>
              </div>
              <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                <p className="font-bold text-sky-400 mb-1">02. Modular Patch Matrix</p>
                <p className={mutedText}>
                  Toggle 16-step sequence triggers across four tracks and click patch cables to cycle
                  signal colors.
                </p>
              </div>
              <div className={`p-3.5 rounded-2xl border ${subPanelBg}`}>
                <p className="font-bold text-emerald-500 mb-1">
                  03. LUFS Mastering &amp; 04. Stem Export
                </p>
                <p className={mutedText}>
                  Tune saturation, stereo width, glue compression, and room reflections, calculate
                  sync buyout pricing, and export a <code>.CSV</code> cue sheet.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}