import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { MotionValue } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

export interface HeroPortraitProps {
  /** 0 → 1 scroll progress through the pinned hero */
  progress: MotionValue<number>;
  /** true once the intro curtain has lifted (starts the reveal sweep) */
  active: boolean;
  /** disables motion for prefers-reduced-motion */
  still?: boolean;
}

const PORTRAIT_SRC = '/assets/aistudio/harshal-portrait-v2.jpg';
const PLATE_SIZE = 3.24;
const CAMERA_FOV = 28;
const CAMERA_Z = 8;
const RADIUS_RATIO = 0.075;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const fract = (v: number) => v - Math.floor(v);
const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** Mirrors `hash21` from the shaders so plane and particles fracture in sync. */
function hash21(x: number, y: number): number {
  let px = fract(x * 123.34);
  let py = fract(y * 456.21);
  const d = px * (px + 45.32) + py * (py + 45.32);
  px += d;
  py += d;
  return fract(px * py);
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PLATE_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const PLATE_FRAGMENT = /* glsl */ `
  precision highp float;

  uniform sampler2D uTex;
  uniform float uProgress;
  uniform float uTime;
  uniform float uReveal;
  uniform float uCols;
  uniform float uRows;
  uniform vec2 uCropOffset;
  uniform vec2 uCropScale;
  uniform vec2 uPlane;
  uniform vec3 uRim;

  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float cellThreshold(vec2 cell) {
    float n = hash21(cell);
    float yNorm = (cell.y + 0.5) / uRows;
    return ((1.0 - yNorm) * 0.62 + n * 0.38) * 0.80;
  }

  void main() {
    vec2 uv = vUv;
    vec2 grid = vec2(uCols, uRows);
    vec2 cell = floor(uv * grid);
    vec2 cellCenter = (cell + 0.5) / grid;
    float th = cellThreshold(cell);
    float p = uProgress;

    // rounded plate mask, measured in plane units so corners stay circular
    vec2 p2 = (uv - 0.5) * uPlane;
    float rad = ${RADIUS_RATIO.toFixed(3)} * min(uPlane.x, uPlane.y);
    vec2 q = abs(p2) - (uPlane * 0.5 - rad);
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - rad;
    float aa = fwidth(d) * 1.3 + 0.0005;
    float mask = 1.0 - smoothstep(-aa, aa, d);

    // continuous photo turns into a mosaic of square pixels as the scroll begins
    float pixMix = smoothstep(0.0, 0.045, p);
    vec2 suv = mix(uv, cellCenter, pixMix);

    // cells shiver and split into RGB just before they tear away
    float live = smoothstep(0.0, 0.02, p);
    float near = smoothstep(th - 0.12, th, p) * (1.0 - step(th, p)) * live;
    float jitter = (hash21(cell + 17.0) - 0.5) * 0.03;
    suv.x += jitter * near;
    suv.y += jitter * 0.55 * near;
    float ab = 0.0032 * near + 0.0012 * pixMix;

    vec2 base = uCropOffset + suv * uCropScale;
    vec3 col;
    col.r = texture2D(uTex, base + vec2(ab, 0.0)).r;
    col.g = texture2D(uTex, base).g;
    col.b = texture2D(uTex, base - vec2(ab, 0.0)).b;

    // warm analogue film grade + vignette + living grain
    vec3 warm = col * vec3(1.045, 1.005, 0.945) + vec3(0.012, 0.011, 0.006);
    col = mix(col, warm, 0.82);
    vec2 vc = uv - 0.5;
    col *= 1.0 - dot(vc, vc) * 0.42;
    float grain = (hash21(uv * vec2(1371.0, 811.0) + fract(uTime) * 53.0) - 0.5) * 0.05;
    col += grain;

    // heat building at the fracture front
    col += vec3(1.0, 0.8, 0.56) * near * 0.16;

    // curtain reveal sweeping right -> left
    float edge = 1.04 - uReveal * 1.10;
    float revMask = smoothstep(edge - 0.002, edge + 0.028, uv.x);
    float edgeLine = smoothstep(0.04, 0.0, abs(uv.x - (edge + 0.022)));
    edgeLine *= step(0.002, uReveal) * (1.0 - step(0.985, uReveal));
    col += vec3(1.0, 0.84, 0.62) * edgeLine * 0.9;

    // hairline rim light hugging the plate edge
    float rim = smoothstep(-0.034, -0.006, d) * (1.0 - smoothstep(-0.006, 0.002, d));
    col = mix(col, uRim, rim * 0.5);

    float broken = smoothstep(th - 0.004, th + 0.004, p);
    float alpha = mask * (1.0 - broken) * revMask;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

const SHARD_VERTEX = /* glsl */ `
  precision highp float;

  attribute vec3 aColor;
  attribute vec4 aParams; // threshold, rand1, rand2, rand3
  attribute float aMask;

  uniform float uProgress;
  uniform float uTime;
  uniform float uViewportH;
  uniform float uTanHalfFov;
  uniform float uPointWorld;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vT;

  void main() {
    float th = aParams.x;
    float r1 = aParams.y;
    float r2 = aParams.z;
    float r3 = aParams.w;

    float age = max(uProgress - th, 0.0);
    float t = clamp(age / 0.44, 0.0, 1.0);
    vT = t;

    // born pixels tear upward, scatter sideways and drift off the page
    vec3 pos = position;
    float lift = 0.7 + r2 * 1.4;
    float side = (r1 - 0.5) * 2.2;
    pos.x += side * t * (0.55 + r3 * 1.1) + sin(t * 5.2 + r3 * 6.2831 + uTime * 0.7) * 0.14 * t;
    pos.y += lift * t * t * 2.6 + 0.35 * t + sin(t * 3.1 + r1 * 6.2831) * 0.05 * t;
    pos.z += (r3 - 0.5) * 1.6 * t + 0.18 * t;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;

    float px = uPointWorld * (uViewportH / (2.0 * uTanHalfFov * max(0.05, -mv.z)));
    float shrink = 1.0 - 0.7 * t;
    gl_PointSize = px * shrink * (0.86 + 0.32 * r3);

    vColor = aColor;
    float fade = 1.0 - smoothstep(0.5, 1.0, t);
    vAlpha = aMask * step(th, uProgress) * fade * smoothstep(0.0, 0.012, age);
  }
`;

const SHARD_FRAGMENT = /* glsl */ `
  precision highp float;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vT;

  void main() {
    if (vAlpha < 0.008) discard;
    vec3 c = vColor * vec3(1.05, 1.0, 0.93);
    // freshly torn pixels glow warm before cooling back to their true colour
    c = mix(c, vec3(1.0, 0.88, 0.7), (1.0 - vT) * 0.22);
    gl_FragColor = vec4(c, vAlpha);
  }
`;

interface ParticleGrid {
  positions: Float32Array;
  colors: Float32Array;
  params: Float32Array;
  masks: Float32Array;
}

function buildParticleGrid(
  textureImage: HTMLImageElement,
  cols: number,
  rows: number,
  crop: { x: number; y: number; w: number; h: number },
): ParticleGrid {
  const count = cols * rows;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const params = new Float32Array(count * 4);
  const masks = new Float32Array(count);

  // sample the cropped portrait at exactly one pixel per grid cell
  const sampler = document.createElement('canvas');
  sampler.width = cols;
  sampler.height = rows;
  const sctx = sampler.getContext('2d', { willReadFrequently: true });
  if (sctx) {
    sctx.imageSmoothingEnabled = true;
    sctx.imageSmoothingQuality = 'high';
    sctx.drawImage(
      textureImage,
      crop.x,
      crop.y,
      crop.w,
      crop.h,
      0,
      0,
      cols,
      rows,
    );
  }
  const pixels = sctx ? sctx.getImageData(0, 0, cols, rows).data : null;

  const rand = mulberry32(0x51a7c0de);
  const half = PLATE_SIZE / 2;
  const rad = RADIUS_RATIO * PLATE_SIZE;
  const inner = half - rad;

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const i = row * cols + col;
      const u = (col + 0.5) / cols;
      const v = (row + 0.5) / rows;
      const x = (u - 0.5) * PLATE_SIZE;
      const y = (v - 0.5) * PLATE_SIZE;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = 0;

      // rounded-corner mask (same SDF as the plate shader)
      const qx = Math.abs(x) - inner;
      const qy = Math.abs(y) - inner;
      const d = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rad;
      masks[i] = d <= 0 ? 1 : 0;

      // canvas rows run top → bottom while UV rows run bottom → top
      const dataRow = rows - 1 - row;
      const p = (dataRow * cols + col) * 4;
      if (pixels) {
        colors[i * 3] = pixels[p] / 255;
        colors[i * 3 + 1] = pixels[p + 1] / 255;
        colors[i * 3 + 2] = pixels[p + 2] / 255;
      } else {
        colors[i * 3] = 0.72;
        colors[i * 3 + 1] = 0.7;
        colors[i * 3 + 2] = 0.64;
      }

      const yNorm = (row + 0.5) / rows;
      const threshold = ((1 - yNorm) * 0.62 + hash21(col, row) * 0.38) * 0.8;
      params[i * 4] = threshold;
      params[i * 4 + 1] = rand();
      params[i * 4 + 2] = rand();
      params[i * 4 + 3] = rand();
    }
  }

  return { positions, colors, params, masks };
}

export const HeroPortrait: React.FC<HeroPortraitProps> = ({ progress, active, still = false }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const [failed, setFailed] = useState(false);

  // latest values for the render loop without re-initialising WebGL
  const progressRef = useRef(progress);
  progressRef.current = progress;
  const activeRef = useRef(active);
  activeRef.current = active;
  const stillRef = useRef(still);
  stillRef.current = still;
  const rimColorRef = useRef<THREE.Color | null>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;
    let observer: ResizeObserver | null = null;
    let intersection: IntersectionObserver | null = null;

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let group: THREE.Group | null = null;
    let plate: THREE.Mesh | null = null;
    let shards: THREE.Points | null = null;
    let plateGeo: THREE.PlaneGeometry | null = null;
    let plateMat: THREE.ShaderMaterial | null = null;
    let shardGeo: THREE.BufferGeometry | null = null;
    let shardMat: THREE.ShaderMaterial | null = null;
    let texture: THREE.Texture | null = null;

    const rim = new THREE.Color(themeRef.current === 'white' ? '#1c1f18' : '#efe8d9');
    rimColorRef.current = rim;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let groupScale = 0.9;
    let inView = true;
    let smoothScroll = 0;
    let reveal = stillRef.current ? 1 : 0;
    let firstFrame = true;
    let cols = 0;
    let rows = 0;
    let ready = false;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const handlePointerLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };

    const resize = () => {
      if (!renderer || !camera || !group || !container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w < 2 || h < 2) return;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      const visH = 2 * Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV / 2)) * CAMERA_Z;
      const visW = visH * camera.aspect;
      groupScale = Math.min(
        (visW * 0.9) / (PLATE_SIZE * 1.18),
        (visH * 0.86) / (PLATE_SIZE * 1.1),
      );
      group.scale.setScalar(groupScale);

      if (shardMat) {
        shardMat.uniforms.uViewportH.value = h * renderer.getPixelRatio();
        shardMat.uniforms.uPointWorld.value = (PLATE_SIZE / cols) * groupScale;
      }
    };

    const start = () => {
      if (disposed || !container) return;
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
      camera = new THREE.PerspectiveCamera(CAMERA_FOV, 1, 0.1, 40);
      camera.position.set(0, 0, CAMERA_Z);
      group = new THREE.Group();
      scene.add(group);

      cols = window.innerWidth < 768 ? 88 : 118;
      rows = cols;

      plateGeo = new THREE.PlaneGeometry(PLATE_SIZE, PLATE_SIZE, 1, 1);
      plateMat = new THREE.ShaderMaterial({
        vertexShader: PLATE_VERTEX,
        fragmentShader: PLATE_FRAGMENT,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          uTex: { value: null },
          uProgress: { value: 0 },
          uTime: { value: 0 },
          uReveal: { value: reveal },
          uCols: { value: cols },
          uRows: { value: rows },
          uCropOffset: { value: new THREE.Vector2(0, 0) },
          uCropScale: { value: new THREE.Vector2(1, 1) },
          uPlane: { value: new THREE.Vector2(PLATE_SIZE, PLATE_SIZE) },
          uRim: { value: rim },
        },
      });
      plate = new THREE.Mesh(plateGeo, plateMat);
      plate.renderOrder = 1;
      plate.frustumCulled = false;
      group.add(plate);

      shardMat = new THREE.ShaderMaterial({
        vertexShader: SHARD_VERTEX,
        fragmentShader: SHARD_FRAGMENT,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          uProgress: { value: 0 },
          uTime: { value: 0 },
          uViewportH: { value: 1 },
          uTanHalfFov: { value: Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV / 2)) },
          uPointWorld: { value: 0.03 },
        },
      });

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

      const loader = new THREE.TextureLoader();
      loader.load(
        PORTRAIT_SRC,
        (tex) => {
          if (disposed || !plateMat || !group || !plateGeo) {
            tex.dispose();
            return;
          }
          texture = tex;
          tex.generateMipmaps = true;
          tex.minFilter = THREE.LinearMipmapLinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.anisotropy = Math.min(8, renderer?.capabilities.getMaxAnisotropy() ?? 1);
          tex.wrapS = THREE.ClampToEdgeWrapping;
          tex.wrapT = THREE.ClampToEdgeWrapping;

          const img = tex.image as HTMLImageElement;
          const iw = img.naturalWidth || 1336;
          const ih = img.naturalHeight || 752;
          // right-aligned square crop around the subject
          const cropH = ih;
          const cropW = Math.min(iw, ih);
          const cropX = iw - cropW;
          const crop = { x: cropX, y: 0, w: cropW, h: cropH };

          plateMat.uniforms.uTex.value = tex;
          (plateMat.uniforms.uCropOffset.value as THREE.Vector2).set(cropX / iw, 0);
          (plateMat.uniforms.uCropScale.value as THREE.Vector2).set(cropW / iw, cropH / ih);

          const grid = buildParticleGrid(img, cols, rows, crop);
          shardGeo = new THREE.BufferGeometry();
          shardGeo.setAttribute('position', new THREE.BufferAttribute(grid.positions, 3));
          shardGeo.setAttribute('aColor', new THREE.BufferAttribute(grid.colors, 3));
          shardGeo.setAttribute('aParams', new THREE.BufferAttribute(grid.params, 4));
          shardGeo.setAttribute('aMask', new THREE.BufferAttribute(grid.masks, 1));
          shards = new THREE.Points(shardGeo, shardMat as THREE.ShaderMaterial);
          shards.renderOrder = 2;
          shards.frustumCulled = false;
          group.add(shards);

          ready = true;
        },
        undefined,
        () => {
          if (!disposed) setFailed(true);
        },
      );

      let last = performance.now();

      const frame = (now: number) => {
        if (disposed) return;
        rafId = requestAnimationFrame(frame);

        const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
        last = now;
        const time = now / 1000;
        if (!renderer || !camera || !scene || !group || !plateMat || !shardMat) return;

        // easing (disabled for reduced motion)
        const stillNow = stillRef.current;
        const targetReveal = stillNow || activeRef.current ? 1 : 0;
        if (stillNow) {
          reveal = 1;
        } else {
          reveal += (targetReveal - reveal) * (1 - Math.exp(-dt * 4.6));
        }
        const targetScroll = stillNow ? 0 : clamp01(progressRef.current?.get() ?? 0);
        smoothScroll += (targetScroll - smoothScroll) * (1 - Math.exp(-dt * 11));
        const px = stillNow ? 0 : pointer.tx;
        const py = stillNow ? 0 : pointer.ty;
        pointer.x += (px - pointer.x) * (1 - Math.exp(-dt * 4.5));
        pointer.y += (py - pointer.y) * (1 - Math.exp(-dt * 4.5));

        const gate = smoothstep(0.78, 1.0, reveal);
        // Thresholds peak at 0.8 and shards live for 0.44 past that, so 0.8 + 0.44
        // = 1.24 is the last visible pixel. The eased ramp reaches 1.32 at p ≈ 0.93,
        // so the portrait stays whole for the first third of the scroll, tears
        // upward through the middle, and is gone just before the hero leaves.
        const dissolveT = clamp01((smoothScroll - 0.02) / 0.9);
        const dissolve = Math.pow(dissolveT, 1.5) * 1.32 * gate;
        const sp = smoothScroll;

        plateMat.uniforms.uProgress.value = dissolve;
        plateMat.uniforms.uTime.value = time;
        plateMat.uniforms.uReveal.value = reveal;
        plateMat.uniforms.uCols.value = cols;
        plateMat.uniforms.uRows.value = rows;
        (plateMat.uniforms.uRim.value as THREE.Color).copy(rim);

        shardMat.uniforms.uProgress.value = dissolve;
        shardMat.uniforms.uTime.value = time;

        // 3D pose: resting three-quarter tilt that answers to pointer + scroll
        const idle = stillNow ? 0 : 1;
        group.rotation.y =
          -0.25 + pointer.x * 0.26 + sp * 0.52 + Math.sin(time * 0.32) * 0.022 * idle;
        group.rotation.x =
          0.085 - pointer.y * 0.2 - sp * 0.22 + Math.cos(time * 0.27) * 0.014 * idle;
        group.rotation.z = -0.03 - sp * 0.1 + Math.sin(time * 0.22) * 0.008 * idle;
        group.position.y = Math.sin(time * 0.48) * 0.035 * idle + sp * 0.18;
        group.position.x = pointer.x * 0.07 + sp * 0.1;

        if (inView && ready) {
          renderer.render(scene, camera);
        }

        if (firstFrame) {
          firstFrame = false;
          container.dataset.ready = 'true';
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
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
      plateGeo?.dispose();
      plateMat?.dispose();
      shardGeo?.dispose();
      shardMat?.dispose();
      texture?.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // keep rim light in sync with the theme toggle
  useEffect(() => {
    rimColorRef.current?.set(theme === 'white' ? '#1c1f18' : '#efe8d9');
  }, [theme]);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <img
          src={PORTRAIT_SRC}
          alt="Harshal Rokde — Cybersecurity, Cloud and Full-Stack Web Developer"
          className="aspect-square h-auto max-h-full w-auto max-w-full rounded-[24px] border border-[var(--border-hairline)] object-cover shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]"
          style={{ objectPosition: '62% 20%' }}
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Harshal Rokde — interactive 3D portrait plate"
      className="absolute inset-0 h-full w-full"
    />
  );
};

export default HeroPortrait;
