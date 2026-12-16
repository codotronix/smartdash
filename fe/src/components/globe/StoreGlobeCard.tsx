import React, { useEffect, useMemo, useRef, useState } from 'react';
import Globe from 'globe.gl';
import { Globe2, Minus, Plus, RotateCcw } from 'lucide-react';
import * as THREE from 'three';
import { feature } from 'topojson-client';
import countriesAtlas from 'world-atlas/countries-110m.json';
import type { IGlobeStorePoint } from '../../types/globe';
import { BaseCard } from '../base/BaseCard';

export interface StoreGlobeCardProps {
  stores: IGlobeStorePoint[];
  selectedStoreId: string | null;
  selectedCountryCode: string | null;
  onSelectStore: (store: IGlobeStorePoint | null) => void;
  theme: 'light' | 'dark';
  dateRange: string;
  isLoading?: boolean;
  error?: string | null;
}

interface GlobeThemePalette {
  background: string;
  canvasBackdrop: string;
  ocean: string;
  land: string;
  landStroke: string;
  atmosphere: string;
  starColor: string;
  starOpacity: number;
  pinDefault: string;
  pinSelected: string;
  pinMuted: string;
}

const LIGHT_PALETTE: GlobeThemePalette = {
  background: 'rgba(241, 243, 246, 0)',
  canvasBackdrop:
    'radial-gradient(circle at 50% 48%, #ffffff 0%, #f1f5fe 58%, #e2ecfb 100%)',
  ocean: '#dbeafe',
  land: '#cbd5e1',
  landStroke: '#94a3b8',
  atmosphere: '#3b82f6',
  starColor: '#475569',
  starOpacity: 0,
  pinDefault: '#1d4ed8',
  pinSelected: '#047857',
  pinMuted: '#94a3b8',
};

const DARK_PALETTE: GlobeThemePalette = {
  background: 'rgba(6, 9, 19, 0)',
  canvasBackdrop:
    'radial-gradient(circle at 50% 48%, #131c31 0%, #090e1a 60%, #04070f 100%)',
  ocean: '#0f172a',
  land: '#1e293b',
  landStroke: '#334155',
  atmosphere: '#38bdf8',
  starColor: '#e2e8f0',
  starOpacity: 0.85,
  pinDefault: '#38bdf8',
  pinSelected: '#34d399',
  pinMuted: '#475569',
};

function createStarfield(color: string, opacity: number): THREE.Points {
  const starCount = 650;
  const positions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    // Deterministic pseudo-random distribution on a surrounding celestial sphere (radius 550..900)
    const u = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
    const v = ((Math.sin(i * 78.233) * 19341.123) % 1 + 1) % 1;
    const w = ((Math.sin(i * 39.425) * 28411.719) % 1 + 1) % 1;
    const theta = 2 * Math.PI * u;
    const phi = Math.acos(2 * v - 1);
    const radius = 550 + w * 350;
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    color,
    size: 2.2,
    sizeAttenuation: true,
    transparent: true,
    opacity,
    depthWrite: false,
  });
  const points = new THREE.Points(geometry, material);
  points.name = 'smartdash-starfield';
  return points;
}

interface CircuitTrace {
  d: string;
  cx: number;
  cy: number;
  dur: string;
  delay: string;
}

const LEFT_CIRCUIT_TRACES: CircuitTrace[] = [
  { d: 'M 0 36 H 96 L 128 68 H 236', cx: 236, cy: 68, dur: '7.5s', delay: '0.4s' },
  { d: 'M 0 92 H 148 L 176 116 H 264', cx: 264, cy: 116, dur: '9.2s', delay: '2.6s' },
  { d: 'M 0 190 H 124 L 154 176 H 276', cx: 276, cy: 176, dur: '8.6s', delay: '1.2s' },
  { d: 'M 0 252 H 104 L 138 274 H 248', cx: 248, cy: 274, dur: '7.9s', delay: '4.4s' },
  { d: 'M 0 348 H 92 L 124 320 H 228', cx: 228, cy: 320, dur: '9.8s', delay: '3.1s' },
];

const CircuitWingSvg: React.FC<{ side: 'left' | 'right' }> = ({ side }) => {
  const gradId = `sd-pulse-${side}`;
  const delayOffset = side === 'right' ? 0.9 : 0;
  const maskGradient =
    'linear-gradient(to right, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.75) 68%, transparent 100%)';

  return (
    <svg
      viewBox="0 0 320 400"
      preserveAspectRatio="none"
      className={`absolute inset-y-0 h-full w-[32%] ${
        side === 'left' ? 'left-0' : 'right-0 -scale-x-100'
      }`}
      style={{ maskImage: maskGradient, WebkitMaskImage: maskGradient }}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.95" />
          <stop offset="40%" stopColor="#2563eb" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      {LEFT_CIRCUIT_TRACES.map((t, idx) => {
        const animStyle = {
          '--sd-pulse-dur': t.dur,
          '--sd-pulse-delay': `${parseFloat(t.delay) + delayOffset}s`,
        } as React.CSSProperties;
        return (
          <g key={idx}>
            <path
              d={t.d}
              fill="none"
              stroke="rgba(29, 78, 216, 0.14)"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={t.d}
              pathLength={100}
              fill="none"
              stroke={`url(#${gradId})`}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="12 100"
              className="sd-circuit-signal"
              style={animStyle}
            />
            <circle
              cx={t.cx}
              cy={t.cy}
              r="4.5"
              fill="rgba(56, 189, 248, 0.45)"
              className="sd-circuit-node-halo"
              style={animStyle}
            />
            <circle cx={t.cx} cy={t.cy} r="2.6" fill="rgba(29, 78, 216, 0.3)" />
          </g>
        );
      })}
    </svg>
  );
};

const TelemetryCircuitWings: React.FC = () => (
  <div
    aria-hidden="true"
    data-testid="globe-daytime-circuit"
    className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden sm:block"
  >
    <CircuitWingSvg side="left" />
    <CircuitWingSvg side="right" />
  </div>
);

function getInitialCamera(
  stores: IGlobeStorePoint[],
  selectedStoreId: string | null,
  selectedCountryCode: string | null,
): { lat: number; lng: number; altitude: number } {
  const active = selectedStoreId ? stores.find((s) => s.id === selectedStoreId) : null;
  if (active) {
    return { lat: active.lat, lng: active.lng, altitude: 1.35 };
  }
  const scoped = selectedCountryCode
    ? stores.filter((s) => s.countryCode === selectedCountryCode)
    : stores;
  if (scoped.length === 1) {
    return { lat: scoped[0].lat, lng: scoped[0].lng, altitude: 1.45 };
  }
  if (scoped.length > 1 && selectedCountryCode) {
    const avgLat = scoped.reduce((acc, s) => acc + s.lat, 0) / scoped.length;
    const avgLng = scoped.reduce((acc, s) => acc + s.lng, 0) / scoped.length;
    return { lat: avgLat, lng: avgLng, altitude: 1.75 };
  }
  // Global view centered between North America, Europe & APAC
  return { lat: 36, lng: 12, altitude: 2.2 };
}

export const StoreGlobeCard: React.FC<StoreGlobeCardProps> = ({
  stores = [],
  selectedStoreId,
  selectedCountryCode,
  onSelectStore,
  theme,
  dateRange,
  isLoading = false,
  error = null,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const globeRef = useRef<InstanceType<typeof Globe> | null>(null);
  const onSelectRef = useRef(onSelectStore);
  const selectedIdRef = useRef(selectedStoreId);

  onSelectRef.current = onSelectStore;
  selectedIdRef.current = selectedStoreId;

  const [hoveredStore, setHoveredStore] = useState<IGlobeStorePoint | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const countryFeatures = useMemo(() => {
    const topology = countriesAtlas as unknown as Parameters<typeof feature>[0];
    const objects = (countriesAtlas as unknown as { objects: { countries: Parameters<typeof feature>[1] } }).objects;
    const geo = feature(topology, objects.countries) as unknown as { features: object[] };
    return geo.features ?? [];
  }, []);

  const palette = theme === 'dark' ? DARK_PALETTE : LIGHT_PALETTE;

  // Initialize offline globe.gl instance once
  useEffect(() => {
    const el = containerRef.current;
    if (!el || webglUnavailable) return;

    let instance: InstanceType<typeof Globe> | null = null;
    try {
      const width = Math.max(el.clientWidth || 640, 280);
      const height = Math.max(el.clientHeight || 360, 280);

      instance = new Globe(el, { animateIn: true })
        .width(width)
        .height(height)
        .backgroundColor(palette.background)
        .showGlobe(true)
        .showAtmosphere(true)
        .atmosphereColor(palette.atmosphere)
        .atmosphereAltitude(0.16)
        .globeMaterial(new THREE.MeshPhongMaterial({ color: palette.ocean, shininess: 12 }))
        .polygonsData(countryFeatures)
        .polygonCapColor(() => palette.land)
        .polygonSideColor(() => 'rgba(100, 116, 139, 0.15)')
        .polygonStrokeColor(() => palette.landStroke)
        .polygonAltitude(0.006)
        .pointLat((d: object) => (d as IGlobeStorePoint).lat)
        .pointLng((d: object) => (d as IGlobeStorePoint).lng)
        .pointAltitude((d: object) =>
          (d as IGlobeStorePoint).id === selectedIdRef.current ? 0.09 : 0.045,
        )
        .pointRadius((d: object) =>
          (d as IGlobeStorePoint).id === selectedIdRef.current ? 0.85 : 0.55,
        )
        .pointLabel(() => '')
        .onPointHover((point: object | null) => {
          setHoveredStore((point as IGlobeStorePoint | null) ?? null);
          if (el) {
            el.style.cursor = point ? 'pointer' : 'grab';
          }
        })
        .onPointClick((point: object) => {
          const store = point as IGlobeStorePoint;
          if (store.id === selectedIdRef.current) {
            onSelectRef.current(null);
          } else {
            onSelectRef.current(store);
          }
        });

      const controls = instance.controls();
      controls.enableZoom = true;
      controls.enableRotate = true;
      controls.enablePan = false;
      controls.minDistance = 140;
      controls.maxDistance = 420;
      controls.autoRotate = false;

      const starfield = createStarfield(palette.starColor, palette.starOpacity);
      instance.scene().add(starfield);

      globeRef.current = instance;
      const initial = getInitialCamera(stores, selectedStoreId, selectedCountryCode);
      instance.pointOfView(initial, 0);
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const observer = new ResizeObserver((entries) => {
      if (!globeRef.current) return;
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          globeRef.current.width(width).height(height);
        }
      }
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (globeRef.current) {
        try {
          globeRef.current._destructor();
        } catch {
          // ignore cleanup errors on unmount
        }
        globeRef.current = null;
      }
      el.innerHTML = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countryFeatures, webglUnavailable]);

  // Sync theme palette without destroying WebGL context
  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;
    globe
      .backgroundColor(palette.background)
      .atmosphereColor(palette.atmosphere)
      .globeMaterial(new THREE.MeshPhongMaterial({ color: palette.ocean, shininess: 12 }))
      .polygonCapColor(() => palette.land)
      .polygonStrokeColor(() => palette.landStroke);

    const starfield = globe.scene().getObjectByName('smartdash-starfield') as THREE.Points | undefined;
    if (starfield && starfield.material instanceof THREE.PointsMaterial) {
      starfield.material.color.set(palette.starColor);
      starfield.material.opacity = palette.starOpacity;
      starfield.material.needsUpdate = true;
    }
  }, [palette]);

  // Sync accessible store points & highlight state
  useEffect(() => {
    const globe = globeRef.current;
    if (!globe) return;
    globe
      .pointsData(stores)
      .pointColor((d: object) => {
        const s = d as IGlobeStorePoint;
        if (selectedStoreId) {
          return s.id === selectedStoreId ? palette.pinSelected : palette.pinMuted;
        }
        if (selectedCountryCode && s.countryCode !== selectedCountryCode) {
          return palette.pinMuted;
        }
        return s.id === hoveredStore?.id ? palette.pinSelected : palette.pinDefault;
      })
      .pointAltitude((d: object) => {
        const s = d as IGlobeStorePoint;
        if (s.id === selectedStoreId) return 0.1;
        if (s.id === hoveredStore?.id) return 0.075;
        return 0.045;
      })
      .pointRadius((d: object) => {
        const s = d as IGlobeStorePoint;
        if (s.id === selectedStoreId) return 0.9;
        if (s.id === hoveredStore?.id) return 0.72;
        return 0.55;
      });
  }, [stores, selectedStoreId, selectedCountryCode, hoveredStore?.id, palette]);

  // Smoothly fly camera when store or country selection changes
  useEffect(() => {
    const globe = globeRef.current;
    if (!globe || stores.length === 0) return;
    const cam = getInitialCamera(stores, selectedStoreId, selectedCountryCode);
    globe.pointOfView(cam, 750);
  }, [stores, selectedStoreId, selectedCountryCode]);

  const handleZoom = (factor: number) => {
    const globe = globeRef.current;
    if (!globe) return;
    const curr = globe.pointOfView();
    const nextAlt = Math.min(3.5, Math.max(0.65, (curr.altitude ?? 2.2) * factor));
    globe.pointOfView({ ...curr, altitude: nextAlt }, 350);
  };

  const handleResetView = () => {
    if (selectedStoreId) {
      onSelectStore(null);
    }
    const globe = globeRef.current;
    if (globe) {
      const cam = getInitialCamera(stores, null, selectedCountryCode);
      globe.pointOfView(cam, 650);
    }
  };

  const activeStore = selectedStoreId
    ? stores.find((s) => s.id === selectedStoreId) ?? null
    : null;
  const inspectedStore = hoveredStore ?? activeStore;

  return (
    <BaseCard
      id="global-store-globe"
      title="Global Store Network"
      subtitle={`Interactive 3D view · ${stores.length} accessible ${stores.length === 1 ? 'store' : 'stores'} (${dateRange})`}
      badge={activeStore ? `${activeStore.city} (${activeStore.countryCode})` : 'Drag · Scroll · Click'}
      isCollapsible
      isLoading={isLoading}
      error={error ?? undefined}
    >
      <div
        className="relative overflow-hidden rounded-lg border border-[var(--sd-border)]"
        style={{ background: palette.canvasBackdrop }}
      >
        {theme === 'light' && <TelemetryCircuitWings />}

        {/* Top-right zoom & reset controls */}
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1 rounded-lg border border-[var(--sd-border)] bg-[var(--sd-bg-card)]/90 p-1 backdrop-blur-sm">
          <button
            type="button"
            onClick={() => handleZoom(0.75)}
            aria-label="Zoom in globe"
            title="Zoom in"
            className="flex h-7 w-7 items-center justify-center rounded-md text-[var(--sd-text-secondary)] hover:bg-[var(--sd-bg-hover)] hover:text-[var(--sd-text-primary)]"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleZoom(1.3)}
            aria-label="Zoom out globe"
            title="Zoom out"
            className="flex h-7 w-7 items-center justify-center rounded-md text-[var(--sd-text-secondary)] hover:bg-[var(--sd-bg-hover)] hover:text-[var(--sd-text-primary)]"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleResetView}
            aria-label="Reset globe view"
            title="Reset view"
            className="flex h-7 w-7 items-center justify-center rounded-md text-[var(--sd-text-secondary)] hover:bg-[var(--sd-bg-hover)] hover:text-[var(--sd-text-primary)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* 3D Globe Canvas or graceful non-WebGL fallback */}
        {webglUnavailable ? (
          <div
            data-testid="globe-webgl-fallback"
            className="flex min-h-[260px] flex-col justify-between gap-3 p-4"
          >
            <div className="flex items-center gap-2 text-xs text-[var(--sd-text-secondary)]">
              <Globe2 className="h-4 w-4 text-[var(--sd-accent)]" />
              <span>3D WebGL canvas unavailable in this browser — select a store below:</span>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {stores.map((store) => {
                const isSelected = store.id === selectedStoreId;
                return (
                  <button
                    key={store.id}
                    type="button"
                    onMouseEnter={() => setHoveredStore(store)}
                    onMouseLeave={() => setHoveredStore(null)}
                    onClick={() => onSelectStore(isSelected ? null : store)}
                    className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                      isSelected
                        ? 'border-[var(--sd-positive)] bg-[var(--sd-positive-soft)] text-[var(--sd-text-primary)]'
                        : 'border-[var(--sd-border)] bg-[var(--sd-bg-card)] text-[var(--sd-text-secondary)] hover:bg-[var(--sd-bg-hover)]'
                    }`}
                  >
                    <div className="font-medium text-[var(--sd-text-primary)]">{store.name}</div>
                    <div className="text-[11px] text-[var(--sd-text-muted)]">
                      {store.city} · {store.countryCode}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div
            ref={containerRef}
            data-testid="store-globe-canvas"
            role="region"
            aria-label="Interactive 3D store network globe"
            className="relative z-[1] h-[360px] w-full cursor-grab active:cursor-grabbing sm:h-[420px]"
          />
        )}

        {/* Hover / Selected Top-3 Metrics Overlay */}
        {inspectedStore && (
          <div
            role="status"
            aria-live="polite"
            className="pointer-events-none absolute bottom-3 left-3 z-10 w-[calc(100%-1.5rem)] max-w-xs rounded-xl border border-[var(--sd-border)] bg-[var(--sd-bg-card)]/95 p-3 backdrop-blur-sm"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-[var(--sd-text-primary)]">
                  {inspectedStore.name}
                </p>
                <p className="text-[11px] text-[var(--sd-text-muted)]">
                  {inspectedStore.city}, {inspectedStore.countryCode} · {inspectedStore.format}
                </p>
              </div>
              <span
                className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-medium ${
                  inspectedStore.id === selectedStoreId
                    ? 'bg-[var(--sd-positive-soft)] text-[var(--sd-positive)]'
                    : 'bg-[var(--sd-accent-soft)] text-[var(--sd-accent)]'
                }`}
              >
                {inspectedStore.id === selectedStoreId ? 'Selected' : 'Click to filter'}
              </span>
            </div>

            <div className="mt-2.5 grid grid-cols-3 gap-2 border-t border-[var(--sd-border)] pt-2">
              {inspectedStore.topMetrics.slice(0, 3).map((m) => (
                <div key={m.label} className="min-w-0">
                  <div className="truncate text-[10px] text-[var(--sd-text-muted)]">{m.label}</div>
                  <div className="text-xs font-semibold text-[var(--sd-text-primary)] tabular-nums">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </BaseCard>
  );
};
