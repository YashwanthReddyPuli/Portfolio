import * as THREE from 'three';
import {
  detectMorphBudget,
  MORPH_SETTINGS,
  prefersReducedMotion,
  type MorphShapeId,
} from './config/morphSettings';
import morphFrag from './shaders/morph.frag.glsl?raw';
import morphVert from './shaders/morph.vert.glsl?raw';
import { sampleBrainMesh } from './utils/sampleBrainMesh';
import { sampleMonogram } from './utils/sampleMonogram';
import { createSeededRandom } from './utils/seededRandom';
import type { SampledShape } from './utils/spatialSort';

function hexToSrgbVec3(hex: string): THREE.Vector3 {
  const clean = hex.replace('#', '');
  return new THREE.Vector3(
    parseInt(clean.slice(0, 2), 16) / 255,
    parseInt(clean.slice(2, 4), 16) / 255,
    parseInt(clean.slice(4, 6), 16) / 255
  );
}

export interface MorphSceneCallbacks {
  onReady: (activeShape: MorphShapeId) => void;
  onShapeChange: (activeShape: MorphShapeId) => void;
  onError: () => void;
}

export class MorphScene {
  private readonly container: HTMLElement;
  private readonly callbacks: MorphSceneCallbacks;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera: THREE.PerspectiveCamera;
  private readonly rootGroup = new THREE.Group();

  private geometry: THREE.BufferGeometry | null = null;
  private material: THREE.ShaderMaterial | null = null;
  private points: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial> | null = null;

  private shapes: Partial<Record<MorphShapeId, SampledShape>> = {};
  private currentShape: MorphShapeId = 'brain';
  private targetShape: MorphShapeId = 'brain';
  private isMorphing = false;
  private morphProgress = 0;
  private holdElapsed = 0;

  private isPaused = false;
  private reducedMotion: boolean;
  private isVisible = true;
  private isTabVisible = true;
  private isDisposed = false;

  private rafId = 0;
  private lastTime = 0;
  private elapsedTime = 0;
  private width = 1;
  private height = 1;
  private pixelRatio = 1;
  private isMobile = false;

  private pointerNormX = 0;
  private pointerNormY = 0;
  private smoothPointerX = 0;
  private smoothPointerY = 0;

  private readonly resizeObserver: ResizeObserver;
  private readonly intersectionObserver: IntersectionObserver;
  private reducedMotionQuery: MediaQueryList | null = null;

  constructor(container: HTMLElement, callbacks: MorphSceneCallbacks) {
    this.container = container;
    this.callbacks = callbacks;
    this.reducedMotion = prefersReducedMotion();

    const rect = container.getBoundingClientRect();
    this.width = Math.max(1, rect.width);
    this.height = Math.max(1, rect.height);

    const budget = detectMorphBudget(window.innerWidth);
    this.pixelRatio = budget.maxPixelRatio;
    this.isMobile = budget.isMobile;

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.setPixelRatio(this.pixelRatio);
    this.renderer.setSize(this.width, this.height, false);
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.cursor = 'pointer';
    this.renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(this.renderer.domElement);

    this.camera = new THREE.PerspectiveCamera(
      MORPH_SETTINGS.camera.fov,
      this.width / this.height,
      0.1,
      40
    );
    this.updateCameraDistance();

    // Sculptural 3/4 view angle for the anatomical brain
    this.rootGroup.rotation.set(0.14, 0.92, -0.04);
    this.scene.add(this.rootGroup);

    this.renderer.domElement.addEventListener('webglcontextlost', this.handleContextLost, false);
    this.resizeObserver = new ResizeObserver(this.handleResize);
    this.resizeObserver.observe(container);

    this.intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        this.isVisible = entry ? entry.isIntersecting : true;
        if (this.isVisible && this.isTabVisible && !this.isDisposed) {
          this.lastTime = performance.now();
          this.ensureLoop();
        }
      },
      { threshold: 0.02 }
    );
    this.intersectionObserver.observe(container);

    document.addEventListener('visibilitychange', this.handleVisibilityChange);
    window.addEventListener('pointermove', this.handlePointerMove, { passive: true });
    this.renderer.domElement.addEventListener('click', this.handleClick);

    if (window.matchMedia) {
      this.reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.reducedMotionQuery.addEventListener('change', this.handleReducedMotionChange);
    }

    void this.initAssets(budget.particleCount);
  }

  private async initAssets(particleCount: number): Promise<void> {
    try {
      const [brain, monogram] = await Promise.all([
        sampleBrainMesh(particleCount),
        sampleMonogram(particleCount),
      ]);
      if (this.isDisposed) return;

      this.shapes.brain = brain;
      this.shapes.monogram = monogram;

      const rng = createSeededRandom(MORPH_SETTINGS.seed + 303);
      const randoms = new Float32Array(particleCount);
      for (let i = 0; i < particleCount; i++) randoms[i] = rng();

      this.geometry = new THREE.BufferGeometry();
      this.geometry.setAttribute('position', new THREE.BufferAttribute(brain.positions.slice(), 3));
      this.geometry.setAttribute('aPositionFrom', new THREE.BufferAttribute(brain.positions.slice(), 3));
      this.geometry.setAttribute('aPositionTo', new THREE.BufferAttribute(monogram.positions.slice(), 3));
      this.geometry.setAttribute('aNormalFrom', new THREE.BufferAttribute(brain.normals.slice(), 3));
      this.geometry.setAttribute('aNormalTo', new THREE.BufferAttribute(monogram.normals.slice(), 3));
      this.geometry.setAttribute('aAccentFrom', new THREE.BufferAttribute(brain.accentMask.slice(), 1));
      this.geometry.setAttribute('aAccentTo', new THREE.BufferAttribute(monogram.accentMask.slice(), 1));
      this.geometry.setAttribute('aDelay', new THREE.BufferAttribute(brain.delays.slice(), 1));
      this.geometry.setAttribute('aRandom', new THREE.BufferAttribute(randoms, 1));
      this.geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 3.6);

      const p = MORPH_SETTINGS.palette;
      this.material = new THREE.ShaderMaterial({
        vertexShader: morphVert,
        fragmentShader: morphFrag,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        uniforms: {
          uTime: { value: 0 },
          uProgress: { value: 0 },
          uPixelRatio: { value: this.pixelRatio },
          uRefDistance: { value: this.camera.position.z },
          uMinPx: { value: MORPH_SETTINGS.particle.minPx },
          uMaxPx: { value: MORPH_SETTINGS.particle.maxPx },
          uAccentBoostPx: { value: MORPH_SETTINGS.particle.accentBoostPx },
          uStagger: { value: MORPH_SETTINGS.timing.staggerSpread },
          uPointer: { value: new THREE.Vector2(0, 0) },
          uMotionScale: { value: this.reducedMotion ? 0 : 1 },
          uColorDark: { value: hexToSrgbVec3(p.dark) },
          uColorMid: { value: hexToSrgbVec3(p.mid) },
          uColorPrimary: { value: hexToSrgbVec3(p.primary) },
          uColorBright: { value: hexToSrgbVec3(p.bright) },
          uColorAccent: { value: hexToSrgbVec3(p.accent) },
        },
      });

      this.points = new THREE.Points(this.geometry, this.material);
      this.points.frustumCulled = false;
      this.rootGroup.add(this.points);

      this.callbacks.onReady('brain');
      this.renderFrame(0);
      this.ensureLoop();
    } catch {
      if (!this.isDisposed) {
        this.callbacks.onError();
      }
    }
  }

  public togglePause(): boolean {
    this.isPaused = !this.isPaused;
    if (!this.isPaused && this.isVisible && this.isTabVisible && !this.isDisposed) {
      this.lastTime = performance.now();
      this.ensureLoop();
    }
    return this.isPaused;
  }

  public triggerNextMorph(): void {
    if (this.isDisposed || !this.geometry || !this.material) return;
    if (this.reducedMotion) {
      const next: MorphShapeId = this.currentShape === 'brain' ? 'monogram' : 'brain';
      this.prepareTransition(this.currentShape, next);
      this.currentShape = next;
      this.targetShape = next;
      this.isMorphing = false;
      this.morphProgress = 0;
      this.material.uniforms.uProgress.value = 1;
      this.rootGroup.rotation.y = next === 'brain' ? 0.92 : -0.06;
      this.rootGroup.rotation.x = next === 'brain' ? 0.14 : 0.03;
      this.callbacks.onShapeChange(next);
      this.renderFrame(0);
      return;
    }

    if (this.isMorphing) return;
    const next: MorphShapeId = this.currentShape === 'brain' ? 'monogram' : 'brain';
    this.startMorph(next);
  }

  private prepareTransition(fromId: MorphShapeId, toId: MorphShapeId): void {
    if (!this.geometry) return;
    const from = this.shapes[fromId];
    const to = this.shapes[toId];
    if (!from || !to) return;

    const pFrom = this.geometry.getAttribute('aPositionFrom') as THREE.BufferAttribute;
    const pTo = this.geometry.getAttribute('aPositionTo') as THREE.BufferAttribute;
    const nFrom = this.geometry.getAttribute('aNormalFrom') as THREE.BufferAttribute;
    const nTo = this.geometry.getAttribute('aNormalTo') as THREE.BufferAttribute;
    const aFrom = this.geometry.getAttribute('aAccentFrom') as THREE.BufferAttribute;
    const aTo = this.geometry.getAttribute('aAccentTo') as THREE.BufferAttribute;
    const dAttr = this.geometry.getAttribute('aDelay') as THREE.BufferAttribute;

    pFrom.copyArray(from.positions);
    pTo.copyArray(to.positions);
    nFrom.copyArray(from.normals);
    nTo.copyArray(to.normals);
    aFrom.copyArray(from.accentMask);
    aTo.copyArray(to.accentMask);
    dAttr.copyArray(to.delays);

    pFrom.needsUpdate = true;
    pTo.needsUpdate = true;
    nFrom.needsUpdate = true;
    nTo.needsUpdate = true;
    aFrom.needsUpdate = true;
    aTo.needsUpdate = true;
    dAttr.needsUpdate = true;
  }

  private startMorph(next: MorphShapeId): void {
    this.prepareTransition(this.currentShape, next);
    this.targetShape = next;
    this.isMorphing = true;
    this.morphProgress = 0;
    this.holdElapsed = 0;
    this.ensureLoop();
  }

  private updateCameraDistance(): void {
    const aspect = Math.max(0.5, this.width / this.height);
    const baseZ = this.isMobile
      ? MORPH_SETTINGS.camera.mobileDistance
      : MORPH_SETTINGS.camera.distance;
    const aspectAdjust = aspect < 1.0 ? 1.0 + (1.0 - aspect) * 0.55 : 1.0;
    this.camera.position.set(0, 0.05, baseZ * aspectAdjust);
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    if (this.material) {
      this.material.uniforms.uRefDistance.value = this.camera.position.z;
    }
  }

  private handleContextLost = (e: Event): void => {
    e.preventDefault();
    this.callbacks.onError();
  };

  private handleVisibilityChange = (): void => {
    this.isTabVisible = document.visibilityState === 'visible';
    if (this.isTabVisible && this.isVisible && !this.isDisposed) {
      this.lastTime = performance.now();
      this.ensureLoop();
    }
  };

  private handleReducedMotionChange = (e: MediaQueryListEvent): void => {
    this.reducedMotion = e.matches;
    if (this.material) {
      this.material.uniforms.uMotionScale.value = this.reducedMotion ? 0 : 1;
    }
    this.renderFrame(0);
  };

  private handleResize = (): void => {
    if (this.isDisposed) return;
    const rect = this.container.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;
    this.width = rect.width;
    this.height = rect.height;
    const budget = detectMorphBudget(window.innerWidth);
    this.pixelRatio = budget.maxPixelRatio;
    this.isMobile = budget.isMobile;
    this.renderer.setPixelRatio(this.pixelRatio);
    this.renderer.setSize(this.width, this.height, false);
    if (this.material) {
      this.material.uniforms.uPixelRatio.value = this.pixelRatio;
    }
    this.updateCameraDistance();
    this.renderFrame(0);
  };

  private handlePointerMove = (e: PointerEvent): void => {
    if (this.isDisposed || !this.isVisible) return;
    const rect = this.container.getBoundingClientRect();
    const nx = ((e.clientX - (rect.left + rect.width * 0.5)) / Math.max(window.innerWidth * 0.5, 1));
    const ny = -((e.clientY - (rect.top + rect.height * 0.5)) / Math.max(window.innerHeight * 0.5, 1));
    this.pointerNormX = THREE.MathUtils.clamp(nx, -1, 1);
    this.pointerNormY = THREE.MathUtils.clamp(ny, -1, 1);
  };

  private handleClick = (): void => {
    this.triggerNextMorph();
  };

  private ensureLoop(): void {
    if (this.rafId || this.isDisposed) return;
    this.lastTime = performance.now();
    this.rafId = window.requestAnimationFrame(this.tick);
  }

  private tick = (now: number): void => {
    this.rafId = 0;
    if (this.isDisposed || !this.isVisible || !this.isTabVisible) return;
    const rawDt = (now - this.lastTime) / 1000;
    const dt = Math.min(0.05, Math.max(0.001, rawDt));
    this.lastTime = now;

    this.renderFrame(dt);
    if (!this.reducedMotion) {
      this.rafId = window.requestAnimationFrame(this.tick);
    }
  };

  private renderFrame(dt: number): void {
    if (this.isDisposed || !this.material) return;

    if (!this.isPaused && !this.reducedMotion) {
      this.elapsedTime += dt;

      if (this.isMorphing) {
        this.morphProgress += dt / MORPH_SETTINGS.timing.morphDurationSec;
        if (this.morphProgress >= 1.0) {
          this.morphProgress = 1.0;
          this.isMorphing = false;
          this.currentShape = this.targetShape;
          this.holdElapsed = 0;
          this.callbacks.onShapeChange(this.currentShape);
        }
        this.material.uniforms.uProgress.value = this.morphProgress;
      } else {
        this.holdElapsed += dt;
        if (this.holdElapsed >= MORPH_SETTINGS.timing.holdDurationSec) {
          const next: MorphShapeId = this.currentShape === 'brain' ? 'monogram' : 'brain';
          this.startMorph(next);
        }
      }
    }

    // Restrained sculpture rotation (3/4 anatomical brain ↔ front-angled YR. monogram)
    const activeRotShape = this.isMorphing ? this.targetShape : this.currentShape;
    const targetRotY =
      activeRotShape === 'brain'
        ? 0.92 + Math.sin(this.elapsedTime * 0.24) * 0.22
        : -0.06 + Math.sin(this.elapsedTime * 0.28) * 0.08;
    const targetRotX =
      activeRotShape === 'brain'
        ? 0.14 + Math.cos(this.elapsedTime * 0.19) * 0.06
        : 0.03 + Math.cos(this.elapsedTime * 0.22) * 0.03;

    const rotAlpha = this.reducedMotion || dt === 0 ? 1 : 1 - Math.exp(-dt * 2.1);
    this.rootGroup.rotation.y += (targetRotY - this.rootGroup.rotation.y) * rotAlpha;
    this.rootGroup.rotation.x += (targetRotX - this.rootGroup.rotation.x) * rotAlpha;

    // Smooth camera parallax
    const pAlpha = this.reducedMotion || dt === 0 ? 1 : 1 - Math.exp(-dt * MORPH_SETTINGS.camera.damping);
    this.smoothPointerX += (this.pointerNormX - this.smoothPointerX) * pAlpha;
    this.smoothPointerY += (this.pointerNormY - this.smoothPointerY) * pAlpha;

    this.camera.position.x = this.reducedMotion ? 0 : this.smoothPointerX * MORPH_SETTINGS.camera.parallaxX;
    this.camera.position.y = 0.05 + (this.reducedMotion ? 0 : this.smoothPointerY * MORPH_SETTINGS.camera.parallaxY);
    this.camera.lookAt(0, 0, 0);

    this.material.uniforms.uTime.value = this.elapsedTime;
    this.material.uniforms.uPointer.value.set(this.smoothPointerX, this.smoothPointerY);

    this.renderer.render(this.scene, this.camera);
  }

  public dispose(): void {
    this.isDisposed = true;
    if (this.rafId) window.cancelAnimationFrame(this.rafId);

    this.resizeObserver.disconnect();
    this.intersectionObserver.disconnect();
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    window.removeEventListener('pointermove', this.handlePointerMove);
    this.renderer.domElement.removeEventListener('click', this.handleClick);
    this.renderer.domElement.removeEventListener('webglcontextlost', this.handleContextLost);
    if (this.reducedMotionQuery) {
      this.reducedMotionQuery.removeEventListener('change', this.handleReducedMotionChange);
    }

    this.geometry?.dispose();
    this.material?.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
