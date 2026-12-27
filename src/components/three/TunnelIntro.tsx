import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

export interface TunnelIntroProps {
  /** true once the intro begins its exit (camera dive surges + flash) */
  exiting: boolean;
  /** main dive duration in ms */
  duration: number;
  /** exit surge duration in ms */
  exitMs: number;
  /** renders a single static frame for prefers-reduced-motion */
  still?: boolean;
}

const LOOP = 150;
const HALF_W = 4.6;
const HALF_H = 2.7;
const GATE_COUNT = 12;
const GATE_SPACING = LOOP / GATE_COUNT;
const GATE_HALF_W = 4.32;
const GATE_HALF_H = 2.42;
const BAR_T = 0.17;
const BASE_SPEED = 22;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ─────────────────────────── Wall shader ─────────────────────────── */

const WALL_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const WALL_FRAGMENT = /* glsl */ `
  precision highp float;

  uniform float uTravel;
  uniform float uTime;
  uniform float uSeed;
  uniform float uSizeX;
  uniform float uLoop;
  uniform float uMode; // 0 = floor (light strips), 1 = ceiling, 2 = side walls
  uniform vec3 uFog;

  varying vec2 vUv;
  varying vec3 vWorld;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  void main() {
    float across = (vUv.x - 0.5) * uSizeX;
    float z = vWorld.z - uTravel;
    float dist = -vWorld.z;

    vec2 cellSize = vec2(1.15, 1.7);
    vec2 g = vec2(across / cellSize.x, z / cellSize.y);
    vec2 id = floor(g);
    vec2 f = fract(g);

    float r1 = hash21(id + uSeed * 31.7);
    float r2 = hash21(id * 1.73 + uSeed * 13.1 + 7.0);
    float r3 = hash21(id * 2.31 + uSeed * 5.3 + 19.0);

    // near-black extruded blocks with recessed seams and a thin cool rim
    vec2 e = min(f, 1.0 - f);
    float seam = smoothstep(0.0, 0.06, min(e.x, e.y));
    float raise = mix(0.62, 1.0, smoothstep(0.15, 1.0, f.y)) * mix(0.75, 1.0, r1);
    vec3 baseA = vec3(0.005, 0.006, 0.005);
    vec3 baseB = vec3(0.03, 0.034, 0.028);
    vec3 col = mix(baseA, baseB, r1 * 0.9) * raise;
    col *= mix(0.22, 1.0, seam);
    // faint top rim catching ambient light, like the beveled tiles in the reference
    float rim = smoothstep(0.88, 1.0, f.y) * smoothstep(0.0, 0.14, e.x);
    col += vec3(0.034, 0.036, 0.044) * rim * (0.5 + 0.5 * r3);
    col += vec3(0.016, 0.017, 0.02) * smoothstep(0.0, 0.1, e.x) * smoothstep(0.0, 0.1, e.y);

    // sparse glowing circuit windows: hot core, tight halo
    vec3 orange = vec3(1.5, 0.34, 0.06);
    vec3 amber = vec3(1.4, 0.62, 0.14);
    vec3 cool = vec3(0.14, 0.78, 0.52);
    float winOn = step(0.9, r2);
    vec2 wc = vec2(abs(f.x - 0.5), abs(f.y - 0.56));
    float winShape = (1.0 - smoothstep(0.1, 0.14, wc.x)) * (1.0 - smoothstep(0.07, 0.1, wc.y));
    float winCore = (1.0 - smoothstep(0.03, 0.09, wc.x)) * (1.0 - smoothstep(0.02, 0.06, wc.y));
    float winHalo = exp(-dot(wc, wc) * 46.0);
    vec3 winCol = r3 > 0.955 ? cool : (r3 > 0.9 ? amber : orange);
    float flick = 0.86 + 0.14 * sin(uTime * (1.4 + r3 * 3.6) + r1 * 20.0);
    col += winCol * winOn * (winShape * 1.25 + winCore * 1.55 + winHalo * 0.1) * flick;

    // tiny status LEDs on a few blocks
    float ledOn = step(0.84, r3) * step(r3, 0.9);
    float led = (1.0 - smoothstep(0.0, 0.04, abs(f.x - 0.2))) * (1.0 - smoothstep(0.0, 0.018, abs(f.y - 0.74)));
    col += orange * ledOn * led * 1.6;

    if (uMode < 0.5) {
      // floor: twin subdued guide rails + dashed centre line
      float railDist = abs(abs(across) - uSizeX * 0.27);
      float rail = 1.0 - smoothstep(0.0, 0.045, railDist);
      float pulse = 0.55 + 0.45 * sin(z * 0.5 - uTime * 5.5);
      col += orange * rail * 0.62 * pulse;
      float mid = 1.0 - smoothstep(0.0, 0.028, abs(across));
      float dash = step(0.55, fract(z * 0.3));
      col += amber * mid * dash * 0.38;
    } else if (uMode > 1.5) {
      // side walls: one thin continuous light seam
      float rail = 1.0 - smoothstep(0.0, 0.04, abs(across + uSizeX * 0.16));
      float pulse = 0.5 + 0.5 * sin(z * 0.35 - uTime * 4.2);
      col += amber * rail * 0.42 * pulse;
    }

    // distance fog into the ink background
    float fog = 1.0 - smoothstep(uLoop * 0.3, uLoop * 0.94, dist);
    col = mix(uFog, col, fog);

    gl_FragColor = vec4(col, 1.0);
  }
`;

/* ─────────────────────────── Portal glow texture ─────────────────────────── */

function makeGlowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(255, 236, 205, 1)');
    g.addColorStop(0.12, 'rgba(255, 168, 90, 0.9)');
    g.addColorStop(0.36, 'rgba(228, 98, 44, 0.4)');
    g.addColorStop(0.7, 'rgba(120, 50, 20, 0.08)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const GATE_TILTS = [-0.16, 0.11, -0.05, 0.19, -0.12, 0.06, 0.14, -0.09, 0.04, -0.18, 0.1, -0.03];

/**
 * WebGL dive through a neon-lit data tunnel: dark circuit blocks, glowing
 * portal gates, drifting LED tiles and a bright vanishing point ahead. Speed,
 * FOV and bloom surge while `exiting` is true so the intro bursts into the hero.
 */
export const TunnelIntro: React.FC<TunnelIntroProps> = ({ exiting, duration, exitMs, still = false }) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const exitingRef = useRef(exiting);
  exitingRef.current = exiting;
  const stillRef = useRef(still);
  stillRef.current = still;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const compactScreen = window.innerWidth < 768;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }
    if (!renderer.getContext()) return;

    const dpr = Math.min(window.devicePixelRatio || 1, compactScreen ? 1.25 : 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(new THREE.Color('#080a07'), 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.dataset.testid = 'intro-tunnel';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#080a07');

    const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 240);
    camera.position.set(0, 0, 0);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T) => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T) => {
      materials.push(m);
      return m;
    };

    /* ── Walls (floor, ceiling, left, right) ───────────────────────── */
    const fogColor = new THREE.Color(0.0022, 0.0027, 0.0019);
    const wallGeo = trackGeo(new THREE.PlaneGeometry(1, 1));
    const makeWall = (sizeX: number, seed: number, mode: number) => {
      const mat = trackMat(
        new THREE.ShaderMaterial({
          vertexShader: WALL_VERTEX,
          fragmentShader: WALL_FRAGMENT,
          side: THREE.DoubleSide,
          uniforms: {
            uTravel: { value: 0 },
            uTime: { value: 0 },
            uSeed: { value: seed },
            uSizeX: { value: sizeX },
            uLoop: { value: LOOP },
            uMode: { value: mode },
            uFog: { value: fogColor },
          },
        }),
      );
      const mesh = new THREE.Mesh(wallGeo, mat);
      scene.add(mesh);
      return { mesh, mat };
    };

    const floor = makeWall(HALF_W * 2, 1.3, 0);
    floor.mesh.scale.set(HALF_W * 2, LOOP, 1);
    floor.mesh.rotation.x = -Math.PI / 2;
    floor.mesh.position.set(0, -HALF_H, -LOOP / 2);

    const ceiling = makeWall(HALF_W * 2, 4.7, 1);
    ceiling.mesh.scale.set(HALF_W * 2, LOOP, 1);
    ceiling.mesh.rotation.x = Math.PI / 2;
    ceiling.mesh.position.set(0, HALF_H, -LOOP / 2);

    const leftWall = makeWall(HALF_H * 2, 8.1, 2);
    leftWall.mesh.scale.set(HALF_H * 2, LOOP, 1);
    leftWall.mesh.rotation.y = Math.PI / 2;
    leftWall.mesh.position.set(-HALF_W, 0, -LOOP / 2);

    const rightWall = makeWall(HALF_H * 2, 12.9, 2);
    rightWall.mesh.scale.set(HALF_H * 2, LOOP, 1);
    rightWall.mesh.rotation.y = -Math.PI / 2;
    rightWall.mesh.position.set(HALF_W, 0, -LOOP / 2);

    const wallMats = [floor.mat, ceiling.mat, leftWall.mat, rightWall.mat];

    /* ── Portal gates ──────────────────────────────────────────────── */
    const gateGeo = trackGeo(new THREE.BoxGeometry(1, 1, 1));
    const gateMats = [
      trackMat(new THREE.MeshBasicMaterial({ color: new THREE.Color(1.45, 0.3, 0.045) })),
      trackMat(new THREE.MeshBasicMaterial({ color: new THREE.Color(1.35, 0.58, 0.11) })),
      trackMat(new THREE.MeshBasicMaterial({ color: new THREE.Color(0.14, 0.72, 0.48) })),
    ];
    const hotMat = trackMat(new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 1.0, 0.42) }));

    const gates: { group: THREE.Group; baseZ: number; tilt: number }[] = [];
    for (let i = 0; i < GATE_COUNT; i++) {
      const group = new THREE.Group();
      const mat =
        i % 6 === 4 ? gateMats[2] : i % 6 === 2 || i % 6 === 5 ? gateMats[1] : gateMats[0];

      const top = new THREE.Mesh(gateGeo, mat);
      top.scale.set(GATE_HALF_W * 2 + BAR_T, BAR_T, BAR_T);
      top.position.y = GATE_HALF_H;
      group.add(top);

      const bottom = new THREE.Mesh(gateGeo, mat);
      bottom.scale.set(GATE_HALF_W * 2 + BAR_T, BAR_T, BAR_T);
      bottom.position.y = -GATE_HALF_H;
      group.add(bottom);

      const sideH = GATE_HALF_H * 2 - BAR_T;
      const left = new THREE.Mesh(gateGeo, mat);
      left.scale.set(BAR_T, sideH, BAR_T);
      left.position.x = -GATE_HALF_W;
      group.add(left);

      const right = new THREE.Mesh(gateGeo, mat);
      right.scale.set(BAR_T, sideH, BAR_T);
      right.position.x = GATE_HALF_W;
      group.add(right);

      // hot corner nodes
      for (const [sx, sy] of [
        [-1, 1],
        [1, 1],
        [-1, -1],
        [1, -1],
      ] as const) {
        const node = new THREE.Mesh(gateGeo, hotMat);
        node.scale.set(BAR_T * 1.9, BAR_T * 1.9, BAR_T * 1.5);
        node.position.set(sx * GATE_HALF_W, sy * GATE_HALF_H, 0);
        group.add(node);
      }

      scene.add(group);
      gates.push({ group, baseZ: i * GATE_SPACING, tilt: GATE_TILTS[i % GATE_TILTS.length] });
    }

    /* ── Vanishing-point portal light ──────────────────────────────── */
    const glowTex = makeGlowTexture();
    textures.push(glowTex);
    const glowMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: glowTex,
        color: new THREE.Color(1.25, 0.5, 0.16),
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthTest: false,
        depthWrite: false,
        opacity: 0.55,
      }),
    );
    const glowPlane = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(1, 1)), glowMat);
    glowPlane.position.set(0, 0, -132);
    glowPlane.scale.setScalar(22);
    glowPlane.renderOrder = 5;
    scene.add(glowPlane);

    const coreMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: glowTex,
        color: new THREE.Color(1.95, 1.0, 0.42),
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthTest: false,
        depthWrite: false,
        opacity: 1,
      }),
    );
    const corePlane = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(1, 1)), coreMat);
    corePlane.position.set(0, 0, -128);
    corePlane.scale.setScalar(5);
    corePlane.renderOrder = 6;
    scene.add(corePlane);

    /* ── Floating monolith blocks along the side walls ─────────────── */
    const blockRand = mulberry32(20261227);
    const blockCount = compactScreen ? 44 : 68;
    const blockGeo = trackGeo(new THREE.BoxGeometry(1, 1, 1));
    const blockMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xffffff }));
    const blocks = new THREE.InstancedMesh(blockGeo, blockMat, blockCount);
    blocks.frustumCulled = false;
    scene.add(blocks);

    interface BlockSpec {
      x: number;
      y: number;
      baseZ: number;
      sx: number;
      sy: number;
      sz: number;
      rx: number;
      ry: number;
    }
    const blockSpecs: BlockSpec[] = [];
    for (let i = 0; i < blockCount; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const sx = 0.35 + blockRand() * 0.45;
      const sy = 0.7 + blockRand() * 1.8;
      const sz = 0.6 + blockRand() * 1.8;
      blockSpecs.push({
        x: side * (HALF_W - 0.12 - sx / 2 - blockRand() * 0.12),
        y: (blockRand() * 2 - 1) * (HALF_H - 0.65),
        baseZ: blockRand() * LOOP,
        sx,
        sy,
        sz,
        rx: (blockRand() - 0.5) * 0.35,
        ry: (blockRand() - 0.5) * 0.4,
      });
      const tone = 0.02 + blockRand() * 0.032;
      blocks.setColorAt(i, new THREE.Color(tone * 0.9, tone * 1.03, tone * 0.8));
    }
    if (blocks.instanceColor) blocks.instanceColor.needsUpdate = true;

    /* ── LED tiles mounted on the walls ────────────────────────────── */
    const ledRand = mulberry32(77123);
    const ledCount = compactScreen ? 52 : 84;
    const ledGeo = trackGeo(new THREE.PlaneGeometry(1, 1));
    const ledMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }));
    const leds = new THREE.InstancedMesh(ledGeo, ledMat, ledCount);
    leds.frustumCulled = false;
    scene.add(leds);

    const ledPalette = [
      new THREE.Color(1.65, 0.4, 0.07),
      new THREE.Color(1.45, 0.6, 0.14),
      new THREE.Color(1.3, 0.3, 0.055),
      new THREE.Color(0.16, 0.86, 0.56),
      new THREE.Color(1.75, 0.95, 0.48),
    ];
    const qFloor = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
    const qCeil = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0));
    const qLeft = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI / 2, 0));
    const qRight = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -Math.PI / 2, 0));

    interface LedSpec {
      x: number;
      y: number;
      baseZ: number;
      size: number;
      quat: THREE.Quaternion;
    }
    const ledSpecs: LedSpec[] = [];
    for (let i = 0; i < ledCount; i++) {
      const wall = Math.floor(ledRand() * 4);
      const size = 0.14 + ledRand() * 0.36;
      let x = 0;
      let y = 0;
      let quat = qFloor;
      if (wall === 0) {
        x = (ledRand() * 2 - 1) * HALF_W * 0.88;
        y = -HALF_H + 0.035;
        quat = qFloor;
      } else if (wall === 1) {
        x = (ledRand() * 2 - 1) * HALF_W * 0.88;
        y = HALF_H - 0.035;
        quat = qCeil;
      } else if (wall === 2) {
        x = -HALF_W + 0.035;
        y = (ledRand() * 2 - 1) * HALF_H * 0.82;
        quat = qLeft;
      } else {
        x = HALF_W - 0.035;
        y = (ledRand() * 2 - 1) * HALF_H * 0.82;
        quat = qRight;
      }
      ledSpecs.push({ x, y, baseZ: ledRand() * LOOP, size, quat });
      const pick = ledRand();
      const color = ledPalette[pick > 0.82 ? 3 : pick > 0.62 ? 1 : pick > 0.38 ? 2 : pick > 0.14 ? 0 : 4];
      leds.setColorAt(i, color.clone().multiplyScalar(0.55 + ledRand() * 0.65));
    }
    if (leds.instanceColor) leds.instanceColor.needsUpdate = true;

    /* ── Post-processing ───────────────────────────────────────────── */
    const composer = new EffectComposer(renderer);
    composer.setPixelRatio(dpr);
    composer.addPass(new RenderPass(scene, camera));
    const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.5, 0.5, 0.42);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());

    const resize = () => {
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      if (w < 2 || h < 2) return;
      renderer.setSize(w, h, false);
      composer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    /* ── Animation loop ────────────────────────────────────────────── */
    const dummy = new THREE.Object3D();
    const startedAt = performance.now();
    let last = startedAt;
    let rafId = 0;
    let travel = 0;
    let exitStart: number | null = null;
    let disposed = false;

    const renderFrame = (now: number) => {
      const mainDur = Math.max(0.5, duration / 1000);
      const exitDur = Math.max(0.2, exitMs / 1000);
      const stillNow = stillRef.current;

      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      const elapsed = stillNow ? 1.55 : (now - startedAt) / 1000;
      const exitingNow = exitingRef.current && !stillNow;
      if (exitingNow && exitStart === null) exitStart = now;
      const exitT = exitStart === null ? 0 : clamp01((now - exitStart) / 1000 / exitDur);
      const exitEase = exitT * exitT * (3 - 2 * exitT);

      const u = clamp01(elapsed / mainDur);
      const rampIn = smoothstep(0, 0.28, u);
      const dive = smoothstep(0.45, 1, u);
      const speedMul = 0.55 + 0.6 * rampIn + 1.55 * dive + (exitingNow ? 2.4 + 5.6 * exitEase : 0);

      if (stillNow) {
        travel = 31;
      } else {
        travel += BASE_SPEED * speedMul * dt;
      }

      const fadeIn = smoothstep(0, 0.3, elapsed);
      renderer.toneMappingExposure = (0.96 + 0.16 * dive + 0.42 * exitEase) * (0.3 + 0.7 * fadeIn);
      bloom.strength = 0.52 + 0.22 * dive + 0.6 * exitEase;
      bloom.radius = 0.48 + 0.1 * exitEase;

      const nextFov = 58 + 8 * dive + 24 * exitEase;
      if (Math.abs(nextFov - camera.fov) > 0.02) {
        camera.fov = nextFov;
        camera.updateProjectionMatrix();
      }

      const sway = stillNow ? 0.6 : 1 - exitEase * 0.45;
      camera.position.set(
        Math.sin(elapsed * 0.48) * 0.42 * sway,
        Math.cos(elapsed * 0.41) * 0.24 * sway,
        0,
      );
      camera.rotation.set(
        Math.cos(elapsed * 0.53) * 0.022 * sway,
        Math.sin(elapsed * 0.46) * 0.034 * sway,
        (Math.sin(elapsed * 0.37) * 0.05 + Math.sin(elapsed * 0.9) * 0.014) * sway,
      );

      for (const mat of wallMats) {
        mat.uniforms.uTravel.value = travel;
        mat.uniforms.uTime.value = elapsed;
      }

      // gates stream toward the camera and wrap far beyond the fog
      for (const gate of gates) {
        const z = ((gate.baseZ + travel) % LOOP + LOOP) % LOOP - LOOP;
        gate.group.position.z = z;
        gate.group.rotation.z = gate.tilt + Math.sin(elapsed * 0.4 + gate.baseZ) * 0.035;
        gate.group.rotation.y = Math.sin(elapsed * 0.33 + gate.baseZ * 0.7) * 0.05;
      }

      // portal light grows as the dive accelerates
      const surge = exitEase * exitEase;
      glowPlane.scale.setScalar(22 + 12 * dive + 120 * surge);
      glowPlane.position.x = Math.sin(elapsed * 0.3) * 0.4;
      corePlane.scale.setScalar(5 + 3 * dive + 38 * surge);
      corePlane.position.x = Math.sin(elapsed * 0.3) * 0.4;
      glowMat.opacity = 0.5 + 0.35 * exitEase;
      coreMat.opacity = 0.85 + 0.15 * exitEase;

      for (let i = 0; i < blockSpecs.length; i++) {
        const b = blockSpecs[i];
        const z = ((b.baseZ + travel) % LOOP + LOOP) % LOOP - LOOP + 4;
        dummy.position.set(b.x, b.y, z);
        dummy.rotation.set(b.rx, b.ry, 0);
        dummy.scale.set(b.sx, b.sy, b.sz);
        dummy.updateMatrix();
        blocks.setMatrixAt(i, dummy.matrix);
      }
      blocks.instanceMatrix.needsUpdate = true;

      for (let i = 0; i < ledSpecs.length; i++) {
        const l = ledSpecs[i];
        const z = ((l.baseZ + travel) % LOOP + LOOP) % LOOP - LOOP + 4;
        dummy.position.set(l.x, l.y, z);
        dummy.quaternion.copy(l.quat);
        dummy.scale.set(l.size, l.size, 1);
        dummy.updateMatrix();
        leds.setMatrixAt(i, dummy.matrix);
      }
      leds.instanceMatrix.needsUpdate = true;

      composer.render();
    };

    const loop = (now: number) => {
      if (disposed) return;
      rafId = requestAnimationFrame(loop);
      renderFrame(now);
    };

    if (still) {
      renderFrame(startedAt);
    } else {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      for (const geo of geometries) geo.dispose();
      for (const mat of materials) mat.dispose();
      for (const tex of textures) tex.dispose();
      composer.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [duration, exitMs]);

  return <div ref={hostRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
};

export default TunnelIntro;
