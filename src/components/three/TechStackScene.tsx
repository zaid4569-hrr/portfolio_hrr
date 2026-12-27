import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { renderToStaticMarkup } from 'react-dom/server';
import type { MotionValue } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { SKILL_TILES, TECH_LOGOS, type TechLogo } from './techLogos';

export interface TechStackSceneProps {
  /** 0 → 1 scroll progress across the stack section */
  progress: MotionValue<number>;
  /** disables idle + pointer motion for prefers-reduced-motion */
  still?: boolean;
}

const TILE_CANVAS_W = 640;
const TILE_CANVAS_H = 400;
const TILE_ASPECT = TILE_CANVAS_W / TILE_CANVAS_H;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/* ─────────────────────────── SVG → canvas helpers ─────────────────────────── */

interface Drawable {
  d: string;
  fill: boolean;
  stroke: boolean;
  strokeWidth: number;
  fillRule: CanvasFillRule;
}

function numAttr(el: Element, attr: string, fallback = 0): number {
  const v = parseFloat(el.getAttribute(attr) ?? '');
  return Number.isFinite(v) ? v : fallback;
}

function parseIconMarkup(markup: string): {
  viewBox: [number, number, number, number];
  drawables: Drawable[];
} {
  const doc = new DOMParser().parseFromString(markup, 'image/svg+xml');
  const svg = doc.documentElement;
  const vb = (svg.getAttribute('viewBox') ?? '0 0 24 24')
    .trim()
    .split(/[\s,]+/)
    .map(Number);
  const viewBox: [number, number, number, number] = [
    Number.isFinite(vb[0]) ? vb[0] : 0,
    Number.isFinite(vb[1]) ? vb[1] : 0,
    Number.isFinite(vb[2]) ? vb[2] : 24,
    Number.isFinite(vb[3]) ? vb[3] : 24,
  ];

  const rootFill = svg.getAttribute('fill') ?? 'currentColor';
  const rootStroke = svg.getAttribute('stroke') ?? 'none';
  const rootWidth = parseFloat(svg.getAttribute('stroke-width') ?? '0') || 0;
  const drawables: Drawable[] = [];

  const push = (d: string, el: Element) => {
    const fillAttr = el.getAttribute('fill') ?? rootFill;
    const strokeAttr = el.getAttribute('stroke') ?? rootStroke;
    const widthAttr = el.getAttribute('stroke-width');
    const sw = widthAttr ? parseFloat(widthAttr) || 0 : rootWidth;
    drawables.push({
      d,
      fill: fillAttr !== 'none',
      stroke: strokeAttr !== 'none' && sw > 0,
      strokeWidth: sw,
      fillRule: (el.getAttribute('fill-rule') ?? 'nonzero') === 'evenodd' ? 'evenodd' : 'nonzero',
    });
  };

  const elements = Array.from(
    svg.querySelectorAll('path, circle, ellipse, line, polyline, polygon, rect'),
  );

  for (const el of elements) {
    const tag = el.tagName.toLowerCase();
    let d = '';

    if (tag === 'path') {
      d = el.getAttribute('d') ?? '';
    } else if (tag === 'circle') {
      const cx = numAttr(el, 'cx');
      const cy = numAttr(el, 'cy');
      const r = numAttr(el, 'r');
      d = `M ${cx - r} ${cy} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 Z`;
    } else if (tag === 'ellipse') {
      const cx = numAttr(el, 'cx');
      const cy = numAttr(el, 'cy');
      const rx = numAttr(el, 'rx');
      const ry = numAttr(el, 'ry');
      d = `M ${cx - rx} ${cy} a ${rx} ${ry} 0 1 0 ${2 * rx} 0 a ${rx} ${ry} 0 1 0 ${-2 * rx} 0 Z`;
    } else if (tag === 'line') {
      d = `M ${numAttr(el, 'x1')} ${numAttr(el, 'y1')} L ${numAttr(el, 'x2')} ${numAttr(el, 'y2')}`;
    } else if (tag === 'polyline' || tag === 'polygon') {
      const pts = (el.getAttribute('points') ?? '')
        .trim()
        .split(/[\s,]+/)
        .map(Number);
      if (pts.length >= 4) {
        let s = `M ${pts[0]} ${pts[1]}`;
        for (let i = 2; i + 1 < pts.length; i += 2) s += ` L ${pts[i]} ${pts[i + 1]}`;
        if (tag === 'polygon') s += ' Z';
        d = s;
      }
    } else if (tag === 'rect') {
      const x = numAttr(el, 'x');
      const y = numAttr(el, 'y');
      const w = numAttr(el, 'width');
      const h = numAttr(el, 'height');
      d = `M ${x} ${y} h ${w} v ${h} h ${-w} Z`;
    }

    if (d) push(d, el);
  }

  return { viewBox, drawables };
}

function drawIcon(
  ctx: CanvasRenderingContext2D,
  parsed: ReturnType<typeof parseIconMarkup>,
  color: string,
  cx: number,
  cy: number,
  size: number,
) {
  const [vx, vy, vw, vh] = parsed.viewBox;
  const scale = size / Math.max(vw, vh);
  ctx.save();
  ctx.translate(cx - (vw * scale) / 2, cy - (vh * scale) / 2);
  ctx.scale(scale, scale);
  ctx.translate(-vx, -vy);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const dr of parsed.drawables) {
    const path = new Path2D(dr.d);
    if (dr.fill) {
      ctx.fillStyle = color;
      ctx.fill(path, dr.fillRule);
    }
    if (dr.stroke) {
      ctx.strokeStyle = color;
      ctx.lineWidth = dr.strokeWidth;
      ctx.stroke(path);
    }
  }
  ctx.restore();
}

function hexToRgba(hex: string, alpha: number): string {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

const iconMarkupCache = new Map<string, ReturnType<typeof parseIconMarkup>>();

function getParsedIcon(logo: TechLogo): ReturnType<typeof parseIconMarkup> {
  const cached = iconMarkupCache.get(logo.id);
  if (cached) return cached;
  const markup = renderToStaticMarkup(React.createElement(logo.Icon, { size: 24 }));
  const parsed = parseIconMarkup(markup);
  iconMarkupCache.set(logo.id, parsed);
  return parsed;
}

/* ─────────────────────────── Tile artwork ─────────────────────────── */

function createTileCanvas(
  logo: TechLogo,
  index: number,
  total: number,
  isLight: boolean,
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = TILE_CANVAS_W;
  canvas.height = TILE_CANVAS_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const W = TILE_CANVAS_W;
  const H = TILE_CANVAS_H;
  const pad = 10;
  const radius = 44;

  const brand = isLight ? (logo.colorLight ?? logo.color) : logo.color;
  const bgA = isLight ? '#fcf9f2' : '#1a2017';
  const bgB = isLight ? '#efe9db' : '#10140e';
  const border = isLight ? 'rgba(20, 23, 15, 0.16)' : 'rgba(237, 232, 220, 0.2)';
  const textMain = isLight ? '#14170f' : '#f2ede2';
  const textMuted = isLight ? '#5b574b' : '#b6af9f';
  const accent = isLight ? '#2f6653' : '#82b49c';

  // body + rounded clip
  ctx.save();
  roundedRect(ctx, pad, pad, W - pad * 2, H - pad * 2, radius);
  ctx.clip();

  const body = ctx.createLinearGradient(0, 0, W, H);
  body.addColorStop(0, bgA);
  body.addColorStop(1, bgB);
  ctx.fillStyle = body;
  ctx.fillRect(0, 0, W, H);

  // glass sheen from the top-left
  const sheen = ctx.createLinearGradient(0, 0, W * 0.72, H);
  sheen.addColorStop(0, isLight ? 'rgba(255,255,255,0.62)' : 'rgba(237,232,220,0.075)');
  sheen.addColorStop(0.48, 'rgba(255,255,255,0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, W, H);

  // brand aura in the lower-right corner
  const aura = ctx.createRadialGradient(W * 0.88, H * 0.94, 8, W * 0.88, H * 0.94, 330);
  aura.addColorStop(0, hexToRgba(brand, isLight ? 0.22 : 0.26));
  aura.addColorStop(1, hexToRgba(brand, 0));
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, W, H);

  // faint architectural hairline grid
  ctx.strokeStyle = isLight ? 'rgba(20,23,15,0.05)' : 'rgba(237,232,220,0.05)';
  ctx.lineWidth = 1;
  for (let x = 64; x < W; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 64; y < H; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.restore();

  // rim stroke
  roundedRect(ctx, pad + 1, pad + 1, W - pad * 2 - 2, H - pad * 2 - 2, radius - 1);
  ctx.strokeStyle = border;
  ctx.lineWidth = 2;
  ctx.stroke();

  // top meta row
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = '600 19px "JetBrains Mono", monospace';
  ctx.fillStyle = textMuted;
  ctx.fillText(
    `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`,
    44,
    60,
  );
  ctx.textAlign = 'right';
  ctx.fillStyle = accent;
  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillText(logo.category, W - 44, 60);
  ctx.textAlign = 'left';

  // logo badge
  const bx = 42;
  const by = 122;
  const bs = 150;
  roundedRect(ctx, bx, by, bs, bs, 38);
  ctx.fillStyle = hexToRgba(brand, isLight ? 0.13 : 0.15);
  ctx.fill();
  roundedRect(ctx, bx + 1, by + 1, bs - 2, bs - 2, 37);
  ctx.strokeStyle = hexToRgba(brand, 0.38);
  ctx.lineWidth = 2;
  ctx.stroke();

  const parsed = getParsedIcon(logo);
  drawIcon(ctx, parsed, brand, bx + bs / 2, by + bs / 2, 86);

  // name + role — auto-fits on one line, then falls back to a balanced two-line wrap
  const textX = bx + bs + 28;
  const maxW = W - 44 - textX;
  const nameFamily = '"Plus Jakarta Sans", sans-serif';
  const fitName = (size: number) => `800 ${size}px ${nameFamily}`;

  let nameSize = 46;
  ctx.font = fitName(nameSize);
  while (ctx.measureText(logo.name).width > maxW && nameSize > 36) {
    nameSize -= 2;
    ctx.font = fitName(nameSize);
  }

  let nameLines: string[] = [logo.name];
  if (ctx.measureText(logo.name).width > maxW) {
    const words = logo.name.split(' ');
    if (words.length > 1) {
      let best: [string, string] | null = null;
      let bestWidth = Infinity;
      for (let i = 1; i < words.length; i++) {
        const a = words.slice(0, i).join(' ');
        const b = words.slice(i).join(' ');
        const w = Math.max(ctx.measureText(a).width, ctx.measureText(b).width);
        if (w < bestWidth) {
          bestWidth = w;
          best = [a, b];
        }
      }
      if (best) nameLines = [best[0], best[1]];
    }
    nameSize = 36;
    ctx.font = fitName(nameSize);
    const widest = Math.max(...nameLines.map((line) => ctx.measureText(line).width));
    if (widest > maxW) {
      nameSize = Math.max(22, Math.floor((nameSize * maxW) / widest));
      ctx.font = fitName(nameSize);
    }
  }

  ctx.fillStyle = textMain;
  const nameYs =
    nameLines.length === 1 ? [by + 54] : [by + 36, by + 36 + nameSize * 1.06];
  nameLines.forEach((line, i) => ctx.fillText(line, textX, nameYs[i]));

  let subSize = 19;
  ctx.font = `400 ${subSize}px "JetBrains Mono", monospace`;
  while (ctx.measureText(logo.sub).width > maxW && subSize > 12) {
    subSize -= 1;
    ctx.font = `400 ${subSize}px "JetBrains Mono", monospace`;
  }
  ctx.fillStyle = textMuted;
  ctx.fillText(
    logo.sub,
    textX,
    nameLines.length === 1 ? by + 100 : Math.max(by + 94, nameYs[1] + 28),
  );

  // footer: index bar + arrow chip
  roundedRect(ctx, 44, 330, 44, 5, 2.5);
  ctx.fillStyle = brand;
  ctx.fill();

  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillStyle = textMuted;
  ctx.fillText(logo.footer ?? 'FIELD-TESTED TOOLKIT', 102, 333);

  ctx.beginPath();
  ctx.arc(W - 68, 332, 22, 0, Math.PI * 2);
  ctx.strokeStyle = hexToRgba(brand, 0.6);
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(W - 75, 339);
  ctx.lineTo(W - 61, 325);
  ctx.moveTo(W - 70, 325);
  ctx.lineTo(W - 61, 325);
  ctx.lineTo(W - 61, 334);
  ctx.strokeStyle = brand;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  return canvas;
}

/* ─────────────────────────── Shaders ─────────────────────────── */

const TILE_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const TILE_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform float uLift;
  varying vec2 vUv;

  void main() {
    vec4 tex = texture2D(uMap, vUv);
    if (tex.a < 0.01) discard;
    vec3 col = tex.rgb;
    float sheen = smoothstep(0.9, 0.0, abs(vUv.x * 0.6 + vUv.y * 0.4 - 0.26));
    col += vec3(1.0, 0.94, 0.84) * 0.05 * sheen * uLift;
    gl_FragColor = vec4(col, tex.a * uOpacity);
  }
`;

interface Layout {
  radiusX: number;
  radiusZ: number;
  tileW: number;
  camZ: number;
  fov: number;
  drift: number;
  scrollSpin: number;
  /* second lane — skill tiles ride on a tighter orbit below the tool ring */
  innerRadiusX: number;
  innerRadiusZ: number;
  innerTileW: number;
  innerDrift: number;
  innerSpin: number;
  outerY: number;
  innerY: number;
}

const WIDE_LAYOUT: Layout = {
  radiusX: 3.5,
  radiusZ: 1.5,
  tileW: 1.98,
  camZ: 9.2,
  fov: 32,
  drift: 0.05,
  scrollSpin: 4.8,
  innerRadiusX: 2.62,
  innerRadiusZ: 1.12,
  innerTileW: 1.42,
  innerDrift: -0.06,
  innerSpin: -2.9,
  outerY: 0.78,
  innerY: -0.86,
};

const COMPACT_LAYOUT: Layout = {
  radiusX: 1.5,
  radiusZ: 0.8,
  tileW: 1.5,
  camZ: 8.4,
  fov: 34,
  drift: 0.035,
  scrollSpin: 3.8,
  innerRadiusX: 0.98,
  innerRadiusZ: 0.48,
  innerTileW: 1.08,
  innerDrift: -0.045,
  innerSpin: -2.2,
  outerY: 0.56,
  innerY: -0.6,
};

interface TileRuntime {
  mesh: THREE.Mesh;
  material: THREE.ShaderMaterial;
  texture: THREE.CanvasTexture;
  index: number;
  ring: 0 | 1;
  baseAngle: number;
  yBase: number;
  rScale: number;
  tiltX: number;
  tiltZ: number;
}

export const TechStackScene: React.FC<TechStackSceneProps> = ({ progress, still = false }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const [compact, setCompact] = useState<boolean>(
    () => typeof window !== 'undefined' && window.innerWidth < 768,
  );
  const [failed, setFailed] = useState(false);

  const progressRef = useRef(progress);
  progressRef.current = progress;
  const stillRef = useRef(still);
  stillRef.current = still;

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = () => setCompact(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const layout = compact ? COMPACT_LAYOUT : WIDE_LAYOUT;
    const isLight = theme === 'white';
    const logos = compact ? TECH_LOGOS.filter((logo) => logo.core) : TECH_LOGOS;
    const skills = compact ? SKILL_TILES.filter((tile) => tile.core) : SKILL_TILES;
    const tileH = layout.tileW / TILE_ASPECT;
    const innerTileH = layout.innerTileW / TILE_ASPECT;

    let disposed = false;
    let rafId = 0;
    let inView = true;
    let observer: ResizeObserver | null = null;
    let intersection: IntersectionObserver | null = null;

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let fitGroup: THREE.Group | null = null;
    let parallax: THREE.Group | null = null;
    let beaconMesh: THREE.Mesh | null = null;
    let tileGeometry: THREE.PlaneGeometry | null = null;
    let innerTileGeometry: THREE.PlaneGeometry | null = null;
    const tiles: TileRuntime[] = [];
    const extraGeometries: THREE.BufferGeometry[] = [];
    const extraMaterials: THREE.Material[] = [];

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let smoothScroll = 0;
    let tilesReady = false;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const handlePointerLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };

    const start = () => {
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });
      } catch {
        setFailed(true);
        return;
      }
      if (!renderer.getContext()) {
        setFailed(true);
        return;
      }

      renderer.setClearColor(0x000000, 0);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      renderer.domElement.setAttribute('aria-hidden', 'true');
      container.appendChild(renderer.domElement);

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(layout.fov, 1, 0.1, 60);
      camera.position.set(0, 0.1, layout.camZ);
      camera.lookAt(0, 0, 0);

      fitGroup = new THREE.Group();
      parallax = new THREE.Group();
      scene.add(fitGroup);
      fitGroup.add(parallax);

      // orbital hairlines — one for the outer tool ring, one for the inner skill ring
      const ringColor = isLight ? '#2f6653' : '#82b49c';
      const amberColor = isLight ? '#8a5e26' : '#d8a96b';
      const addOrbit = (
        radiusX: number,
        radiusZ: number,
        y: number,
        opacity: number,
        color = ringColor,
      ) => {
        const geo = new THREE.TorusGeometry(radiusX, 0.007, 6, 180);
        const mat = new THREE.MeshBasicMaterial({
          color: new THREE.Color(color),
          transparent: true,
          opacity,
          depthTest: false,
          depthWrite: false,
        });
        const ring = new THREE.Mesh(geo, mat);
        ring.rotation.x = Math.PI / 2;
        // after the X rotation, local Y maps to world Z — flatten the ring depth here
        ring.scale.y = radiusZ / radiusX;
        ring.position.y = y;
        ring.renderOrder = -1;
        parallax?.add(ring);
        extraGeometries.push(geo);
        extraMaterials.push(mat);
      };
      addOrbit(layout.radiusX, layout.radiusZ, layout.outerY + 0.02, isLight ? 0.24 : 0.19);
      addOrbit(
        layout.innerRadiusX,
        layout.innerRadiusZ,
        layout.innerY - 0.02,
        isLight ? 0.2 : 0.16,
        amberColor,
      );

      // small orbit beacon that rides the main ring
      const beaconGeo = new THREE.SphereGeometry(0.055, 16, 16);
      const beaconMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(isLight ? '#b9491f' : '#e67347') });
      const beacon = new THREE.Mesh(beaconGeo, beaconMat);
      beacon.position.set(layout.radiusX, layout.outerY, 0);
      parallax.add(beacon);
      beaconMesh = beacon;
      extraGeometries.push(beaconGeo);
      extraMaterials.push(beaconMat);

      tileGeometry = new THREE.PlaneGeometry(layout.tileW, tileH);
      innerTileGeometry = new THREE.PlaneGeometry(layout.innerTileW, innerTileH);

      const resize = () => {
        if (!renderer || !camera || !fitGroup || !container) return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (w < 2 || h < 2) return;

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();

        const visH = 2 * Math.tan(THREE.MathUtils.degToRad(layout.fov / 2)) * layout.camZ;
        const visW = visH * camera.aspect;
        const neededW = 2 * (layout.radiusX * 1.14 + layout.tileW * 0.6);
        const neededH = compact ? 2.85 : 3.85;
        const fit = Math.min(1, (visW * 0.98) / neededW, (visH * 0.94) / neededH);
        fitGroup.scale.setScalar(Number.isFinite(fit) && fit > 0.05 ? fit : 0.6);
      };

      resize();
      observer = new ResizeObserver(resize);
      observer.observe(container);
      intersection = new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.01 },
      );
      intersection.observe(container);
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerleave', handlePointerLeave, { passive: true });

      // build textured tiles once webfonts are ready
      const fontsReady = Promise.all([
        document.fonts?.load('800 48px "Plus Jakarta Sans"') ?? Promise.resolve(),
        document.fonts?.load('500 14px "JetBrains Mono"') ?? Promise.resolve(),
        document.fonts?.ready ?? Promise.resolve(),
      ]).catch(() => undefined);

      fontsReady.then(() => {
        if (disposed || !renderer || !parallax || !tileGeometry || !innerTileGeometry) return;
        const yPattern = [-0.22, 0.28, -0.06, 0.38, -0.4, 0.12];
        const rPattern = [1, 1.1, 0.94, 1.05, 0.97, 1.14];
        const tiltPattern = [-0.05, 0.06, 0.03, -0.07, 0.05, -0.02];
        const yScale = compact ? 0.36 : 0.62;
        const innerYScale = compact ? 0.28 : 0.44;

        const buildRing = (
          items: TechLogo[],
          ring: 0 | 1,
          geometry: THREE.PlaneGeometry,
        ) => {
          items.forEach((item, index) => {
            const canvas = createTileCanvas(item, index, items.length, isLight);
            const texture = new THREE.CanvasTexture(canvas);
            texture.anisotropy = Math.min(8, renderer?.capabilities.getMaxAnisotropy() ?? 1);
            texture.minFilter = THREE.LinearMipmapLinearFilter;
            texture.magFilter = THREE.LinearFilter;
            texture.generateMipmaps = true;

            const material = new THREE.ShaderMaterial({
              vertexShader: TILE_VERTEX,
              fragmentShader: TILE_FRAGMENT,
              transparent: true,
              depthTest: false,
              depthWrite: false,
              side: THREE.FrontSide,
              uniforms: {
                uMap: { value: texture },
                uOpacity: { value: 0 },
                uLift: { value: 0.5 },
              },
            });

            const mesh = new THREE.Mesh(geometry, material);
            mesh.frustumCulled = false;
            parallax?.add(mesh);

            tiles.push({
              mesh,
              material,
              texture,
              index,
              ring,
              baseAngle: (index / items.length) * Math.PI * 2,
              yBase: yPattern[index % yPattern.length] * (ring === 0 ? yScale : innerYScale),
              rScale: ring === 0 ? rPattern[index % rPattern.length] : 1 + (rPattern[index % rPattern.length] - 1) * 0.6,
              tiltX: tiltPattern[index % tiltPattern.length],
              tiltZ: ((index % 3) - 1) * 0.028,
            });
          });
        };

        buildRing(logos, 0, tileGeometry as THREE.PlaneGeometry);
        buildRing(skills, 1, innerTileGeometry as THREE.PlaneGeometry);

        tilesReady = true;
      });

      let last = performance.now();

      const frame = (now: number) => {
        if (disposed) return;
        rafId = requestAnimationFrame(frame);
        if (!renderer || !camera || !parallax) return;

        const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
        last = now;
        const t = now / 1000;
        const stillNow = stillRef.current;
        const idle = stillNow ? 0 : 1;

        const rawScroll = stillNow ? 0 : clamp01(progressRef.current?.get() ?? 0);
        smoothScroll += (rawScroll - smoothScroll) * (1 - Math.exp(-dt * 6.5));

        const tx = stillNow ? 0 : pointer.tx;
        const ty = stillNow ? 0 : pointer.ty;
        pointer.x += (tx - pointer.x) * (1 - Math.exp(-dt * 3.6));
        pointer.y += (ty - pointer.y) * (1 - Math.exp(-dt * 3.6));

        const ringRotation =
          -0.45 + smoothScroll * layout.scrollSpin + t * layout.drift * idle;
        const innerRotation =
          0.55 + smoothScroll * layout.innerSpin + t * layout.innerDrift * idle;

        parallax.rotation.x = 0.055 + pointer.y * 0.13 * idle + Math.sin(t * 0.3) * 0.012 * idle;
        parallax.rotation.y = pointer.x * 0.18 * idle;
        parallax.position.x = pointer.x * 0.18 * idle;
        parallax.position.y = -pointer.y * 0.1 * idle + Math.sin(t * 0.45) * 0.035 * idle;

        for (const tile of tiles) {
          const outer = tile.ring === 0;
          const a = tile.baseAngle + (outer ? ringRotation : innerRotation);
          const rx = outer ? layout.radiusX : layout.innerRadiusX;
          const rz = outer ? layout.radiusZ : layout.innerRadiusZ;
          const x = Math.sin(a) * rx * tile.rScale;
          const z = Math.cos(a) * rz * tile.rScale;
          const y =
            (outer ? layout.outerY : layout.innerY) +
            tile.yBase +
            Math.sin(t * 0.72 + tile.index * 1.37 + tile.ring * 2.1) * 0.06 * idle;

          tile.mesh.position.set(x, y, z);
          tile.mesh.rotation.set(
            tile.tiltX + Math.sin(t * 0.5 + tile.index * 0.9) * 0.05 * idle,
            a,
            tile.tiltZ + Math.sin(t * 0.58 + tile.index * 1.9) * 0.04 * idle,
          );

          const facing = Math.cos(a);
          tile.material.uniforms.uOpacity.value = smoothstep(-0.2, 0.42, facing);
          tile.material.uniforms.uLift.value = 0.35 + 0.65 * smoothstep(0, 0.95, facing);
        }

        // beacon circles the main orbit
        if (beaconMesh) {
          const beaconAngle = ringRotation * 0.55 + 0.8;
          beaconMesh.position.set(
            Math.sin(beaconAngle) * layout.radiusX,
            layout.outerY + Math.sin(t * 0.8) * 0.1 * idle,
            Math.cos(beaconAngle) * layout.radiusZ,
          );
        }

        if (inView && tilesReady) {
          renderer.render(scene as THREE.Scene, camera);
        }
      };

      rafId = requestAnimationFrame(frame);
    };

    start();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      intersection?.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);

      for (const tile of tiles) {
        tile.material.dispose();
        tile.texture.dispose();
      }
      tileGeometry?.dispose();
      innerTileGeometry?.dispose();
      for (const geo of extraGeometries) geo.dispose();
      for (const mat of extraMaterials) mat.dispose();
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, [theme, compact]);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-wrap items-center justify-center gap-2.5 px-6">
        {[...TECH_LOGOS, ...SKILL_TILES].map((logo) => (
          <span
            key={logo.id}
            className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]"
          >
            {logo.name}
          </span>
        ))}
      </div>
    );
  }

  return <div ref={containerRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
};

export default TechStackScene;
