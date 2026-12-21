import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  GitBranch,
  Package,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
  Zap,
} from 'lucide-react';
import { copyText } from './clipboard';
import {
  FLOW_NODES,
  SETUP_ROADMAP_STAGES,
  SIMULATION_SCENARIOS,
  type FlowNodeSpec,
} from './openreplyData';
import './openreply.css';

interface OpenReplyFlowPageProps {
  onBackHome: () => void;
  onNavigate: (id: string) => void;
}

interface EdgeSpec {
  id: string;
  d: string;
  label?: string;
  labelX?: number;
  labelY?: number;
  tone?: 'cobalt' | 'emerald' | 'amber';
  isLoop?: boolean;
}

const FLOW_EDGES: EdgeSpec[] = [
  {
    id: 'e-ig-meta',
    d: 'M 230 124 L 282 124',
    tone: 'cobalt',
  },
  {
    id: 'e-meta-vercel',
    d: 'M 486 124 L 538 124',
    tone: 'cobalt',
  },
  {
    id: 'e-vercel-data',
    d: 'M 742 124 L 786 124',
    tone: 'cobalt',
  },
  {
    id: 'e-data-worker',
    d: 'M 878 176 C 878 290, 825 311, 762 311',
    label: 'BullMQ Pull',
    labelX: 856,
    labelY: 248,
    tone: 'emerald',
  },
  {
    id: 'e-worker-gate',
    d: 'M 538 311 L 472 311',
    label: 'Rate OK',
    labelX: 505,
    labelY: 288,
    tone: 'emerald',
  },
  {
    id: 'e-gate-follow',
    d: 'M 326 364 C 326 396, 170 388, 170 422',
    label: 'Hayır (Takip Yok)',
    labelX: 204,
    labelY: 392,
    tone: 'amber',
  },
  {
    id: 'e-gate-link',
    d: 'M 412 364 C 412 396, 526 388, 526 422',
    label: 'Evet (Takipçi ✓)',
    labelX: 520,
    labelY: 392,
    tone: 'emerald',
  },
  {
    id: 'e-follow-loop',
    d: 'M 34 472 C 6 472, 6 226, 224 226 C 324 226, 384 218, 384 176',
    label: 'messaging_postbacks ↺',
    labelX: 152,
    labelY: 215,
    tone: 'amber',
    isLoop: true,
  },
];

const ACCENT_HEX: Record<FlowNodeSpec['accent'], { pillBg: string; pillText: string; bar: string }> = {
  instagram: { pillBg: 'rgba(220, 39, 67, 0.12)', pillText: '#be185d', bar: '#dc2743' },
  amber: { pillBg: 'rgba(245, 158, 11, 0.14)', pillText: '#b45309', bar: '#f59e0b' },
  cobalt: { pillBg: 'rgba(79, 124, 255, 0.14)', pillText: '#3461eb', bar: '#4f7cff' },
  red: { pillBg: 'rgba(239, 68, 68, 0.12)', pillText: '#b91c1c', bar: '#ef4444' },
  emerald: { pillBg: 'rgba(22, 163, 74, 0.13)', pillText: '#15803d', bar: '#16a34a' },
  ink: { pillBg: 'rgba(11, 11, 12, 0.08)', pillText: '#0b0b0c', bar: '#0b0b0c' },
};

export default function OpenReplyFlowPage({ onBackHome, onNavigate }: OpenReplyFlowPageProps) {
  const [scenario, setScenario] = useState<'follower' | 'non-follower'>('non-follower');
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [inspectedNodeId, setInspectedNodeId] = useState<string | null>(null);

  // Setup roadmap interactive state
  const [selectedStageIdx, setSelectedStageIdx] = useState(0);
  const [completedStages, setCompletedStages] = useState<Record<string, boolean>>({});
  const [copiedCmd, setCopiedCmd] = useState(false);

  const activeScenario = SIMULATION_SCENARIOS[scenario];
  const currentStep = activeScenario.steps[stepIdx] ?? activeScenario.steps[0];

  // Auto-advance simulation
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => (prev + 1) % activeScenario.steps.length);
    }, currentStep.durationMs);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIdx, activeScenario.steps.length, currentStep.durationMs]);

  const handleScenarioChange = (next: 'follower' | 'non-follower') => {
    setScenario(next);
    setStepIdx(0);
    setInspectedNodeId(null);
    setIsPlaying(true);
  };

  const handleNodeClick = (nodeId: string) => {
    setInspectedNodeId(nodeId);
    setIsPlaying(false);
    const matchingStep = activeScenario.steps.findIndex((s) => s.nodeId === nodeId);
    if (matchingStep !== -1) {
      setStepIdx(matchingStep);
    }
  };

  const activeNodeId = inspectedNodeId ?? currentStep.nodeId;
  const inspectedNode = useMemo(
    () => FLOW_NODES.find((n) => n.id === activeNodeId) ?? FLOW_NODES[0],
    [activeNodeId],
  );

  const activeEdgeId = currentStep.edgeId;
  const selectedStage = SETUP_ROADMAP_STAGES[selectedStageIdx] ?? SETUP_ROADMAP_STAGES[0];
  const completedCount = Object.values(completedStages).filter(Boolean).length;

  const toggleStageDone = (stageId: string) => {
    setCompletedStages((prev) => ({ ...prev, [stageId]: !prev[stageId] }));
  };

  const handleCopyStageCmd = async (cmd: string) => {
    try {
      await copyText(cmd);
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      setCopiedCmd(false);
    }
  };

  return (
    <main key="openreply-flow-page" className="ec-shell ec-page-transition">
      <div className="bento-resource-breadcrumb">
        <button type="button" className="bento-back-link" onClick={onBackHome}>
          <ArrowLeft size={14} /> Ana sayfaya dön
        </button>
        <span>/</span>
        <button
          type="button"
          className="bento-back-link"
          onClick={() => onNavigate('openreply')}
        >
          OpenReply Portalı
        </button>
        <span>/</span>
        <span className="bento-keyword-pill">#KURULUM · AKIŞ</span>
      </div>

      {/* HERO */}
      <section className="ec-hero">
        <div className="ec-hero-head">
          <div className="ec-avatar-row">
            <img src="/avatar/selam.webp" alt="Burak Öksüz" className="ec-avatar" />
            <div className="ec-eyebrow-pill">
              <span className="ec-cobalt-dot" />
              <span>İNTERAKTİF MİMARİ · CANLI SİMÜLASYON · $0 BULUT</span>
            </div>
          </div>

          <h1 className="ec-title">
            OpenReply <span className="ec-title-accent">Animasyonlu Akış Şeması</span>
          </h1>

          <p className="ec-subtitle">
            Bir Instagram yorumunun saniyeler içinde Meta Graph API, Vercel, Redis BullMQ, Oracle 7/24 Worker ve
            Follow Gate döngüsünden geçerek nasıl link DM’ine dönüştüğünü canlı izle; herhangi bir kutuya tıklayıp
            teknik detayları ve gizli tuzakları incele.
          </p>

          <div className="ec-hero-cta-row">
            <button
              type="button"
              onClick={() => onNavigate('openreply')}
              className="ec-btn-cobalt"
            >
              <ArrowLeft size={15} /> OpenReply Doküman Portalına Dön
            </button>
            <a
              href="/downloads/openreply/openreply-ai-skill.zip"
              download="openreply-ai-skill.zip"
              className="ec-btn-ghost"
            >
              <Package size={15} /> AI Skill Paketi (.zip)
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 1: LIVE ANIMATED ARCHITECTURE FLOWCHART
          ========================================================= */}
      <section className="or-section">
        <div className="orf-controls-bar">
          <div className="orf-controls-group" role="tablist" aria-label="Simülasyon senaryosu">
            <button
              type="button"
              role="tab"
              aria-selected={scenario === 'non-follower'}
              className={`ec-filter-pill ${scenario === 'non-follower' ? 'is-active' : ''}`}
              onClick={() => handleScenarioChange('non-follower')}
            >
              <Sparkles size={13} /> Takip Etmeyen (Follow Gate Döngüsü)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={scenario === 'follower'}
              className={`ec-filter-pill ${scenario === 'follower' ? 'is-active' : ''}`}
              onClick={() => handleScenarioChange('follower')}
            >
              <Zap size={13} /> Takip Eden Kullanıcı (Direkt Akış)
            </button>
          </div>

          <div className="orf-controls-group">
            <button
              type="button"
              className="orf-play-btn"
              onClick={() => {
                setInspectedNodeId(null);
                setIsPlaying((p) => !p);
              }}
            >
              {isPlaying ? <><Pause size={14} /> Duraklat</> : <><Play size={14} /> Canlı Oynat</>}
            </button>
            <button
              type="button"
              className="orf-icon-btn"
              aria-label="Önceki adım"
              onClick={() => {
                setIsPlaying(false);
                setInspectedNodeId(null);
                setStepIdx((prev) => (prev - 1 + activeScenario.steps.length) % activeScenario.steps.length);
              }}
            >
              <SkipBack size={14} />
            </button>
            <button
              type="button"
              className="orf-icon-btn"
              aria-label="Sonraki adım"
              onClick={() => {
                setIsPlaying(false);
                setInspectedNodeId(null);
                setStepIdx((prev) => (prev + 1) % activeScenario.steps.length);
              }}
            >
              <SkipForward size={14} />
            </button>
            <button
              type="button"
              className="orf-icon-btn"
              aria-label="Başa al"
              onClick={() => {
                setInspectedNodeId(null);
                setStepIdx(0);
                setIsPlaying(true);
              }}
            >
              <RotateCcw size={14} />
            </button>
          </div>
        </div>

        {/* Live Narration Bar */}
        <div className="orf-narration" role="status" aria-live="polite">
          <div className="orf-narration-left">
            <div className="orf-narration-title">
              <span className="orf-live-dot" />
              <span>{currentStep.title}</span>
              <span className="or-mini-tag" style={{ background: 'rgba(79,124,255,0.22)', color: '#c2d4ff', borderColor: 'transparent' }}>
                {currentStep.statusTag}
              </span>
            </div>
            <p className="orf-narration-text">{currentStep.narration}</p>
          </div>
          <div className="orf-payload-chip">{currentStep.payloadPreview}</div>
        </div>

        {/* Flowchart SVG + Live Inspector */}
        <div className="orf-canvas-layout">
          <article className="bento-card orf-canvas-card">
            <div className="orf-dot-grid" aria-hidden="true" />
            <div className="orf-svg-wrap">
              <svg
                viewBox="0 0 1000 546"
                className="orf-svg"
                role="img"
                aria-label="OpenReply canlı sistem mimarisi akış şeması"
              >
                <defs>
                  <marker
                    id="orf-arrow-cobalt"
                    viewBox="0 0 10 10"
                    refX="8.5"
                    refY="5"
                    markerWidth="6.5"
                    markerHeight="6.5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.2 L 9.2 5 L 0 8.8 z" fill="#4f7cff" />
                  </marker>
                  <marker
                    id="orf-arrow-emerald"
                    viewBox="0 0 10 10"
                    refX="8.5"
                    refY="5"
                    markerWidth="6.5"
                    markerHeight="6.5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.2 L 9.2 5 L 0 8.8 z" fill="#16a34a" />
                  </marker>
                  <marker
                    id="orf-arrow-amber"
                    viewBox="0 0 10 10"
                    refX="8.5"
                    refY="5"
                    markerWidth="6.5"
                    markerHeight="6.5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.2 L 9.2 5 L 0 8.8 z" fill="#d97706" />
                  </marker>
                  <filter id="orf-glow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Section Swimlane Labels */}
                <text x="34" y="38" fontSize="11" fontWeight="700" fill="#7f838d" letterSpacing="0.08em">
                  KATMAN 1 · TETİKLEYİCİ &amp; WEBHOOK (SUNUCUSUZ)
                </text>
                <text x="268" y="238" fontSize="11" fontWeight="700" fill="#7f838d" letterSpacing="0.08em">
                  KATMAN 2 · 7/24 WORKER &amp; TAKİP KONTROLÜ
                </text>

                {/* Animated Edges */}
                {FLOW_EDGES.map((edge) => {
                  const isActive = activeEdgeId === edge.id;
                  const tone = edge.tone ?? 'cobalt';
                  const markerId =
                    tone === 'emerald'
                      ? 'url(#orf-arrow-emerald)'
                      : tone === 'amber'
                        ? 'url(#orf-arrow-amber)'
                        : 'url(#orf-arrow-cobalt)';
                  const packetColor =
                    tone === 'emerald' ? '#16a34a' : tone === 'amber' ? '#d97706' : '#4f7cff';

                  return (
                    <g key={edge.id}>
                      <path d={edge.d} className="orf-edge-base" />
                      <path
                        id={`path-${edge.id}`}
                        d={edge.d}
                        className={`orf-edge-flow orf-edge-flow--${tone} ${
                          isActive ? 'orf-edge-flow--active' : ''
                        } ${edge.isLoop ? 'orf-edge-loop' : ''}`}
                        markerEnd={markerId}
                      />

                      {/* Animated glowing packet travelling along the active path */}
                      {isActive && (
                        <circle r="6.5" fill={packetColor} filter="url(#orf-glow)">
                          <animateMotion dur="0.95s" repeatCount="indefinite" path={edge.d} />
                        </circle>
                      )}

                      {edge.label && edge.labelX && edge.labelY && (() => {
                        const pillW = Math.max(66, Math.min(148, edge.label.length * 6.8 + 18));
                        return (
                          <g transform={`translate(${edge.labelX}, ${edge.labelY})`}>
                            <rect
                              x={-pillW / 2}
                              y="-11"
                              width={pillW}
                              height="20"
                              rx="10"
                              fill={isActive ? packetColor : '#f3f3f1'}
                              stroke={isActive ? packetColor : 'rgba(11,11,12,0.1)'}
                              strokeWidth="1"
                            />
                            <text
                              x="0"
                              y="3"
                              textAnchor="middle"
                              fontSize="10.5"
                              fontWeight="700"
                              fill={isActive ? '#ffffff' : '#4c4f57'}
                            >
                              {edge.label}
                            </text>
                          </g>
                        );
                      })()}
                    </g>
                  );
                })}

                {/* Interactive Bento Nodes */}
                {FLOW_NODES.map((node) => {
                  const isActive = activeNodeId === node.id;
                  const palette = ACCENT_HEX[node.accent];
                  return (
                    <g
                      key={node.id}
                      className={`orf-node-g orf-accent-${node.accent} ${isActive ? 'is-active' : ''}`}
                      onClick={() => handleNodeClick(node.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={`${node.title} detayını incele`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleNodeClick(node.id);
                        }
                      }}
                    >
                      {/* Expanding ripple ring when active */}
                      <rect
                        x={node.x - 3}
                        y={node.y - 3}
                        width={node.w + 6}
                        height={node.h + 6}
                        rx="19"
                        className="orf-node-pulse"
                      />

                      {/* Main card */}
                      <rect
                        x={node.x}
                        y={node.y}
                        width={node.w}
                        height={node.h}
                        rx="16"
                        className="orf-node-card"
                      />

                      {/* Top accent bar */}
                      <rect
                        x={node.x + 14}
                        y={node.y}
                        width={node.w - 28}
                        height="3.5"
                        rx="2"
                        fill={palette.bar}
                        opacity={isActive ? 1 : 0.45}
                      />

                      {/* Step badge */}
                      <rect
                        x={node.x + 14}
                        y={node.y + 14}
                        width="32"
                        height="20"
                        rx="10"
                        fill={palette.pillBg}
                      />
                      <text
                        x={node.x + 30}
                        y={node.y + 28}
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight="800"
                        fill={palette.pillText}
                      >
                        {node.stepNum}
                      </text>

                      {/* Cost / Latency pill on top right */}
                      <text
                        x={node.x + node.w - 14}
                        y={node.y + 28}
                        textAnchor="end"
                        fontSize="10.5"
                        fontWeight="600"
                        fill="#7f838d"
                      >
                        {node.cost}
                      </text>

                      {/* Title */}
                      <text
                        x={node.x + 14}
                        y={node.y + 58}
                        fontSize="13.5"
                        fontWeight="750"
                        fill="#0b0b0c"
                      >
                        {node.title}
                      </text>

                      {/* Short label */}
                      <text
                        x={node.x + 14}
                        y={node.y + 78}
                        fontSize="11.5"
                        fontWeight="500"
                        fill="#4c4f57"
                      >
                        {node.shortLabel}
                      </text>

                      {/* Latency footer */}
                      <text
                        x={node.x + 14}
                        y={node.y + node.h - 10}
                        fontSize="10"
                        fontWeight="600"
                        fill={palette.pillText}
                      >
                        {node.service} · {node.latency}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Step progress indicator */}
            <div className="orf-step-dots" aria-label="Simülasyon adımları">
              {activeScenario.steps.map((s, idx) => (
                <button
                  key={`${scenario}-${idx}`}
                  type="button"
                  title={s.title}
                  aria-label={s.title}
                  className={`orf-step-dot ${
                    idx === stepIdx ? 'is-current' : idx < stepIdx ? 'is-done' : ''
                  }`}
                  onClick={() => {
                    setIsPlaying(false);
                    setInspectedNodeId(null);
                    setStepIdx(idx);
                  }}
                />
              ))}
            </div>
          </article>

          {/* Live Node Inspector */}
          <aside className="bento-card orf-inspector" aria-label="Seçili düğüm inceleyici">
            <div className="orf-inspector-head">
              <div>
                <span className="orf-inspector-num">ADIM {inspectedNode.stepNum} · CANLI İNCELEME</span>
                <h3>{inspectedNode.title}</h3>
              </div>
              <span className="or-cost-pill">{inspectedNode.cost}</span>
            </div>

            <div className="orf-inspector-meta">
              <span className="or-mini-tag">{inspectedNode.service}</span>
              <span className="or-mini-tag">Gecikme: {inspectedNode.latency}</span>
            </div>

            <p style={{ margin: 0, fontSize: 13.8, color: 'var(--secondary)', lineHeight: 1.55 }}>
              {inspectedNode.summary}
            </p>

            <ul className="orf-inspector-list">
              {inspectedNode.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>

            <div>
              <span className="or-kpi-label" style={{ display: 'block', marginBottom: 6 }}>
                İlgili .env Değişkenleri
              </span>
              <div className="orf-env-chips">
                {inspectedNode.envKeys.map((k) => (
                  <span key={k} className="orf-env-chip">{k}</span>
                ))}
              </div>
            </div>

            <div className="or-callout or-callout--warn" style={{ marginTop: 'auto' }}>
              <strong><AlertTriangle size={14} /> En Kritik Tuzak</strong>
              <p>{inspectedNode.criticalTrap}</p>
            </div>
          </aside>
        </div>
      </section>

      {/* =========================================================
          SECTION 2: 5-STAGE INTERACTIVE SETUP ROADMAP
          ========================================================= */}
      <section className="or-section" style={{ marginTop: 12 }}>
        <article className="bento-card">
          <div className="bento-section-head" style={{ marginBottom: 14 }}>
            <div>
              <span className="bento-section-eyebrow">5 AŞAMALI KURULUM YOLCULUĞU</span>
              <h2 className="bento-section-title">Sıfırdan canlıya interaktif kurulum haritası</h2>
            </div>
            <span className="or-cost-pill">
              <CheckCircle2 size={13} style={{ marginRight: 5 }} />
              {completedCount} / {SETUP_ROADMAP_STAGES.length} Tamamlandı
            </span>
          </div>

          <div className="orf-roadmap-track" role="tablist" aria-label="Kurulum aşamaları">
            {SETUP_ROADMAP_STAGES.map((stage, idx) => {
              const isSelected = selectedStageIdx === idx;
              const isDone = Boolean(completedStages[stage.id]);
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`orf-stage-btn ${isSelected ? 'is-selected' : ''} ${isDone ? 'is-completed' : ''}`}
                  onClick={() => setSelectedStageIdx(idx)}
                >
                  <div className="orf-stage-top">
                    <span className="orf-stage-num">
                      {isDone ? '✓ ' : ''}AŞAMA {stage.stageNum}
                    </span>
                    <span className="orf-stage-time">{stage.duration}</span>
                  </div>
                  <strong>{stage.title}</strong>
                  <span className="orf-stage-sub">{stage.subtitle}</span>
                </button>
              );
            })}
          </div>

          {/* Selected Stage Detail Panel */}
          <div className="or-grid-2" style={{ alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <h3 style={{ margin: 0, fontSize: 18 }}>
                  Aşama {selectedStage.stageNum}: {selectedStage.title}
                </h3>
                <button
                  type="button"
                  className={`orf-icon-btn ${completedStages[selectedStage.id] ? 'is-active' : ''}`}
                  onClick={() => toggleStageDone(selectedStage.id)}
                >
                  <Check size={14} />
                  {completedStages[selectedStage.id] ? 'Tamamlandı' : 'Tamamlandı İşaretle'}
                </button>
              </div>
              <p style={{ margin: 0, fontSize: 14, color: 'var(--secondary)', lineHeight: 1.6 }}>
                {selectedStage.summary}
              </p>
              <ul className="orf-checklist">
                {selectedStage.checklist.map((item) => (
                  <li key={item}>
                    <span className="orf-check-bullet"><Check size={12} /></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="or-callout or-callout--warn">
                <strong><AlertTriangle size={15} /> Bu Aşamada En Sık Takılınan Nokta</strong>
                <p>{selectedStage.trapNote}</p>
              </div>

              {selectedStage.command && (
                <div className="or-code-box">
                  <div className="or-code-head">
                    <span className="or-code-title">Hızlı Komut</span>
                    <button
                      type="button"
                      className={`or-copy-dark ${copiedCmd ? 'is-copied' : ''}`}
                      onClick={() => handleCopyStageCmd(selectedStage.command!)}
                    >
                      {copiedCmd ? <><Check size={13} /> Kopyalandı</> : <><Copy size={13} /> Kopyala</>}
                    </button>
                  </div>
                  <pre>{selectedStage.command}</pre>
                </div>
              )}

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {selectedStageIdx > 0 && (
                  <button
                    type="button"
                    className="orf-icon-btn"
                    onClick={() => setSelectedStageIdx((i) => i - 1)}
                  >
                    <ArrowLeft size={14} /> Önceki Aşama
                  </button>
                )}
                {selectedStageIdx < SETUP_ROADMAP_STAGES.length - 1 && (
                  <button
                    type="button"
                    className="orf-play-btn"
                    onClick={() => setSelectedStageIdx((i) => i + 1)}
                  >
                    Sonraki Aşama <ArrowRight size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* BOTTOM NAVIGATION */}
      <section className="td-bottom-grid">
        <article className="bento-card td-bottom-card">
          <span className="bento-keyword-pill">#KURULUM · DOKÜMAN PORTALI</span>
          <h3>Tüm teknik rehber, 12 hata çözümü ve .env şablonu</h3>
          <p>
            Akışın arkasındaki tüm kurulum komutlarını, Meta Unified Login adımlarını ve klasör içindeki tüm MD
            dokümanlarını ana portalda incele.
          </p>
          <button
            type="button"
            className="ec-btn-cobalt"
            onClick={() => onNavigate('openreply')}
            style={{ alignSelf: 'flex-start', marginTop: 'auto' }}
          >
            <GitBranch size={15} /> OpenReply Portalına Git <ArrowRight size={15} />
          </button>
        </article>

        <article className="bento-card td-bottom-card td-bottom-card--accent">
          <span className="bento-keyword-pill">#AI-SKILL · İNDİR</span>
          <h3>Kurulumu yapay zeka asistanına yaptır</h3>
          <p>
            <code className="or-inline-code">openreply-ai-skill.zip</code> paketini indirip Claude, Codex, Antigravity
            veya Gemini’ye vererek sıfırdan adım adım kurulum yap.
          </p>
          <a
            href="/downloads/openreply/openreply-ai-skill.zip"
            download="openreply-ai-skill.zip"
            className="ec-btn-ghost"
            style={{ alignSelf: 'flex-start', marginTop: 'auto' }}
          >
            <Package size={15} /> openreply-ai-skill.zip
          </a>
        </article>
      </section>
    </main>
  );
}
