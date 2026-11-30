import { useEffect, useLayoutEffect, useRef } from "react";
import { Box, useMediaQuery } from "@mui/material";
import type { BoxProps } from "@mui/material";

interface Particle {
  x: number;
  y: number;
  normalizedX: number;
  normalizedY: number;
  red: number;
  green: number;
  blue: number;
  alpha: number;
  radius: number;
}

interface FlowParticle extends Particle {
  delay: number;
  curve: number;
}

interface ElementSnapshot {
  rect: DOMRect;
  image: HTMLCanvasElement;
  particles: Particle[];
  sourceElement: HTMLElement;
}

interface FlowCanvas {
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D;
}

interface ParticleFlowGroupProps extends BoxProps {
  transitionKey: boolean;
  direction: -1 | 1;
  maxParticles?: number;
}

type ElementRenderer = typeof import("html2canvas")["default"];

const DISSOLVE_DURATION = 100;
const FLOW_DURATION = 400;
const REASSEMBLE_DURATION = 150;
const PARTICLE_DURATION =
  DISSOLVE_DURATION + FLOW_DURATION + REASSEMBLE_DURATION;
let rendererPromise: Promise<ElementRenderer> | undefined;

function loadElementRenderer() {
  rendererPromise ??= import("html2canvas").then(
    (rendererModule) => rendererModule.default,
  );
  return rendererPromise;
}

function seededValue(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

async function captureElementSnapshot(
  root: HTMLElement,
  maxParticles: number,
): Promise<ElementSnapshot> {
  const marker = `particle-flow-${performance.now()}-${Math.random()}`;
  const html2canvas = await loadElementRenderer();
  const rootRect = root.getBoundingClientRect();
  const sourceElement = root.cloneNode(true) as HTMLElement;

  sourceElement.style.opacity = "1";
  sourceElement.style.visibility = "visible";
  sourceElement.style.transition = "none";
  root.dataset.particleFlowCapture = marker;

  try {
    const renderedElement = await html2canvas(root, {
      backgroundColor: null,
      logging: false,
      scale: 0.75,
      useCORS: true,
      onclone: (clonedDocument) => {
        const clonedRoot = clonedDocument.querySelector<HTMLElement>(
          `[data-particle-flow-capture="${marker}"]`,
        );

        if (clonedRoot) {
          clonedRoot.style.opacity = "1";
          clonedRoot.style.visibility = "visible";
          clonedRoot.style.transition = "none";
        }
      },
    });
    const context = renderedElement.getContext("2d", {
      willReadFrequently: true,
    });
    if (!context) {
      throw new Error("Could not create the particle snapshot canvas context.");
    }
    const width = renderedElement.width;
    const height = renderedElement.height;
    const pixels = context.getImageData(0, 0, width, height).data;
    const scaleX = rootRect.width / Math.max(width, 1);
    const scaleY = rootRect.height / Math.max(height, 1);
    const sampleStep = rootRect.width >= 560 ? 3 : 2;
    const particles: Particle[] = [];

    for (let y = 0; y < height; y += sampleStep) {
      for (let x = 0; x < width; x += sampleStep) {
        const pixelIndex = (y * width + x) * 4;
        const alpha = pixels[pixelIndex + 3];

        if (alpha < 64) continue;

        const localX = x * scaleX;
        const localY = y * scaleY;
        const seed = x * 0.73 + y * 1.37;

        particles.push({
          x: rootRect.left + localX,
          y: rootRect.top + localY,
          normalizedX: localX / Math.max(rootRect.width, 1),
          normalizedY: localY / Math.max(rootRect.height, 1),
          red: pixels[pixelIndex],
          green: pixels[pixelIndex + 1],
          blue: pixels[pixelIndex + 2],
          alpha: alpha / 255,
          radius: 0.72 + seededValue(seed + 5.8) * 0.42,
        });
      }
    }

    const sampledParticles =
      particles.length <= maxParticles
        ? particles
        : Array.from(
            { length: maxParticles },
            (_, index) =>
              particles[Math.floor(index * (particles.length / maxParticles))],
          );

    return {
      rect: rootRect,
      image: renderedElement,
      particles: sampledParticles,
      sourceElement,
    };
  } finally {
    if (root.dataset.particleFlowCapture === marker) {
      delete root.dataset.particleFlowCapture;
    }
  }
}

function createSourceOverlay(snapshot: ElementSnapshot): HTMLElement | null {
  if (!snapshot.sourceElement) return null;

  const overlay = snapshot.sourceElement.cloneNode(true) as HTMLElement;

  overlay.setAttribute("aria-hidden", "true");
  Object.assign(overlay.style, {
    position: "fixed",
    left: `${snapshot.rect.left}px`,
    top: `${snapshot.rect.top}px`,
    width: `${snapshot.rect.width}px`,
    height: `${snapshot.rect.height}px`,
    margin: "0",
    maxWidth: "none",
    transform: "none",
    transition: "none",
    opacity: "1",
    zIndex: "1199",
    pointerEvents: "none",
  });
  document.body.appendChild(overlay);

  return overlay;
}

function createFlowCanvas(): FlowCanvas {
  const canvas = document.createElement("canvas");
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Could not create the particle flow canvas context.");
  }

  canvas.width = Math.ceil(window.innerWidth * pixelRatio);
  canvas.height = Math.ceil(window.innerHeight * pixelRatio);
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: `${window.innerWidth}px`,
    height: `${window.innerHeight}px`,
    zIndex: "1200",
    pointerEvents: "none",
  });

  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  document.body.appendChild(canvas);

  return { canvas, context };
}

function easeInOutCubic(progress: number) {
  return progress < 0.5
    ? 4 * progress ** 3
    : 1 - (-2 * progress + 2) ** 3 / 2;
}

function ParticleFlowGroup({
  children,
  transitionKey,
  direction,
  maxParticles = 2400,
  sx,
  ...boxProps
}: ParticleFlowGroupProps) {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const isDesktop = useMediaQuery("(min-width:900px)", { noSsr: true });
  const rootRef = useRef<HTMLDivElement | null>(null);
  const snapshotsRef = useRef(new Map<boolean, ElementSnapshot>());
  const previousKeyRef = useRef(transitionKey);
  const captureKeyRef = useRef(transitionKey);

  // Capture the initial hero after the browser has painted it. The screenshot
  // library is expensive and the desktop hero is hidden on smaller screens.
  useEffect(() => {
    if (!isDesktop || reduceMotion) return;
    const root = rootRef.current;
    if (!root) return;

    let active = true;
    let idleHandle: number | undefined;
    const isNewLayout = captureKeyRef.current !== transitionKey;
    captureKeyRef.current = transitionKey;
    const capture = () => {
      if (!active || !root.isConnected || root.getBoundingClientRect().width === 0) return;
      captureElementSnapshot(root, maxParticles)
        .then((snapshot) => {
          // Keep the capture keyed to the layout it started from. A panel
          // change can clean up this effect while html2canvas is still
          // rendering; discarding that result makes the next transition miss
          // its source snapshot intermittently.
          if (root.isConnected) snapshotsRef.current.set(transitionKey, snapshot);
        })
        .catch(() => { /* The layout remains usable if canvas capture fails. */ });
    };
    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    // Capture the settled layout while idle. Never start a screenshot during
    // the particle animation or while the card is sliding into place.
    const timer = window.setTimeout(() => {
      // Idle callbacks can be postponed indefinitely on a busy page. That
      // leaves the initial snapshot unavailable when the first panel change
      // arrives, so cap the wait and capture even under sustained activity.
      idleHandle = idleWindow.requestIdleCallback?.(capture, { timeout: 700 });
      if (idleHandle === undefined) capture();
    }, isNewLayout ? PARTICLE_DURATION + 200 : 0);

    return () => {
      active = false;
      if (idleHandle !== undefined) idleWindow.cancelIdleCallback?.(idleHandle);
      window.clearTimeout(timer);
    };
  }, [isDesktop, maxParticles, reduceMotion, transitionKey]);

  useLayoutEffect(() => {
    if (!rootRef.current || !isDesktop) return undefined;
    const root = rootRef.current;

    let active = true;
    let animationFrame: number | undefined;
    let sourceOverlay: HTMLElement | null;
    const sourceKey = previousKeyRef.current;
    const sourceSnapshot = snapshotsRef.current.get(sourceKey);

    if (
      sourceKey === transitionKey ||
      reduceMotion ||
      !sourceSnapshot?.particles.length
    ) {
      previousKeyRef.current = transitionKey;

      return () => {
        active = false;
      };
    }

    previousKeyRef.current = transitionKey;

    const previousSnapshot = sourceSnapshot;
    const particles: FlowParticle[] = previousSnapshot.particles.map((particle, index) => {
      const seed = particle.x * 0.37 + particle.y * 0.61 + index * 0.19;

      return {
        ...particle,
        delay: seededValue(seed + 3.1) * 125,
        curve: (seededValue(seed + 7.7) - 0.5) * 68,
      };
    });
    sourceOverlay = createSourceOverlay(previousSnapshot);
    const { canvas, context } = createFlowCanvas();
    const startTime = performance.now();
    const originalTransitionProperty = root.style.transitionProperty;
    const flowCanvas = canvas;
    const layoutContainer = root.parentElement;
    const originalLayoutTransitionProperty =
      layoutContainer?.style.transitionProperty ?? "";
    root.style.transitionProperty = "none";
    if (layoutContainer) {
      layoutContainer.style.transitionProperty = "none";
    }
    root.style.opacity = "0";
    root.getBoundingClientRect();

    function drawFrame(now: number) {
      const elapsed = Math.max(0, now - startTime);

      const progress = Math.min(elapsed / PARTICLE_DURATION, 1);
      const dissolveProgress = Math.min(elapsed / DISSOLVE_DURATION, 1);
      const flowElapsed = Math.max(0, elapsed - DISSOLVE_DURATION);
      const flowProgress = Math.min(flowElapsed / FLOW_DURATION, 1);
      const reassembleElapsed = Math.max(
        0,
        elapsed - DISSOLVE_DURATION - FLOW_DURATION,
      );
      const reassembleProgress = Math.min(
        reassembleElapsed / REASSEMBLE_DURATION,
        1,
      );
      const particleFormationProgress =
        easeInOutCubic(
          Math.min(1, dissolveProgress / 0.58),
        );
      const sourceFadeProgress = easeInOutCubic(
        Math.min(
          1,
          Math.max(0, (dissolveProgress - 0.58) / 0.42),
        ),
      );
      const contentRevealProgress = Math.min(
        1,
        Math.max(0, (reassembleProgress - 0.22) / 0.78),
      );
      const easedContentReveal =
        1 - (1 - contentRevealProgress) ** 2;
      const particleOpacity =
        flowProgress < 1
          ? particleFormationProgress
          : 1 - easedContentReveal;
      const liveRect = root.getBoundingClientRect();

      context.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (sourceOverlay) {
        sourceOverlay.style.opacity = String(1 - sourceFadeProgress);

        if (dissolveProgress >= 1) {
          sourceOverlay.remove();
          sourceOverlay = null;
        }
      } else if (dissolveProgress < 1 && previousSnapshot.image) {
        context.save();
        context.globalAlpha = 1 - sourceFadeProgress;
        context.drawImage(
          previousSnapshot.image,
          previousSnapshot.rect.left,
          previousSnapshot.rect.top,
          previousSnapshot.rect.width,
          previousSnapshot.rect.height,
        );
        context.restore();
      }

      particles.forEach((particle) => {
        const targetX = liveRect.left + particle.normalizedX * liveRect.width;
        const targetY = liveRect.top + particle.normalizedY * liveRect.height;
        const localProgress = Math.min(
          1,
          Math.max(
            0,
            (flowElapsed - particle.delay) /
              (FLOW_DURATION - particle.delay),
          ),
        );
        const travelProgress = easeInOutCubic(localProgress);
        const deltaX = targetX - particle.x;
        const deltaY = targetY - particle.y;
        const distance = Math.max(1, Math.hypot(deltaX, deltaY));
        const curveProgress = Math.sin(travelProgress * Math.PI);
        const directionBias = direction * 12 * curveProgress;
        const x =
          particle.x +
          deltaX * travelProgress -
          (deltaY / distance) * particle.curve * curveProgress +
          directionBias;
        const y =
          particle.y +
          deltaY * travelProgress +
          (deltaX / distance) * particle.curve * curveProgress;

        context.fillStyle = `rgba(${particle.red}, ${particle.green}, ${particle.blue}, ${particle.alpha * particleOpacity})`;
        const size = particle.radius * 2 * (1 + curveProgress * 0.22);
        context.fillRect(x - size / 2, y - size / 2, size, size);
      });

      root.style.opacity = String(easedContentReveal);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(drawFrame);
      } else {
        root.style.opacity = "1";
        flowCanvas.remove();

        animationFrame = requestAnimationFrame(() => {
          if (!active) return;
          root.style.opacity = "";
          root.style.transitionProperty = originalTransitionProperty;
          if (layoutContainer) {
            layoutContainer.style.transitionProperty =
              originalLayoutTransitionProperty;
          }
        });

      }
    }

    animationFrame = requestAnimationFrame(drawFrame);

    return () => {
      active = false;
      if (animationFrame !== undefined) {
        cancelAnimationFrame(animationFrame);
      }
      root.style.opacity = "";
      root.style.transitionProperty = originalTransitionProperty;
      if (layoutContainer) {
        layoutContainer.style.transitionProperty =
          originalLayoutTransitionProperty;
      }
      sourceOverlay?.remove();
      flowCanvas?.remove();
    };
  }, [direction, isDesktop, maxParticles, reduceMotion, transitionKey]);

  return (
    <Box ref={rootRef} {...boxProps} sx={sx}>
      {children}
    </Box>
  );
}

export default ParticleFlowGroup;
