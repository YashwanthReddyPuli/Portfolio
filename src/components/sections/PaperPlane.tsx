import { useEffect, useRef } from 'react';
import { createSeededRandom } from '../visualization/utils/seededRandom';

type Point = [number, number];

// Draw once near the viewport. Only the finished artwork moves on interaction.
function drawPlane(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const ctx = context;
  const random = createSeededRandom(404);
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.clearRect(0, 0, 600, 380);
  const tip: Point = [550, 34];
  const wing: Point = [89, 163];
  const fold: Point = [229, 211];
  const tail: Point = [246, 330];
  const spine: Point = [267, 234];
  const right: Point = [404, 305];

  function dot(x: number, y: number, size: number, alpha: number) {
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, 2 * Math.PI);
    ctx.fill();
  }

  function face(a: Point, b: Point, c: Point, color: string, count: number, light: number) {
    ctx.fillStyle = color;
    for (let i = 0; i < count; i++) {
      const u = Math.sqrt(random());
      const v = random();
      const w = u * (1 - v);
      const scatter = random() < .055 ? 15 : 1;
      const x = a[0] * (1-u) + b[0] * w + c[0] * u * v;
      const y = a[1] * (1-u) + b[1] * w + c[1] * u * v;
      dot(x + (random()-.5)*scatter, y + (random()-.5)*scatter,
        .32 + random() * .74, light * (.23 + random() * .7) * (1 - w * .55));
    }
    for (const edge of [b, c]) {
      for (let i = 0; i < 260; i++) {
        const t = random();
        dot(a[0] + (edge[0]-a[0])*t, a[1] + (edge[1]-a[1])*t, .75, .58);
      }
    }
  }

  face(tip, wing, fold, '#fffaf0', 10200, 1);
  face(tip, fold, tail, '#ff5529', 7800, .72);
  face(tail, spine, [326, 255], '#ff7849', 1800, .96);
  face(tip, spine, right, '#ede9e1', 9200, .76);

  // A sparse curved trail behind the fold.
  ctx.fillStyle = '#ff7148';
  for (let i = 0; i < 880; i++) {
    const t = random();
    const spread = 3 + 26 * t;
    dot(222 - 232*t + (random()-.5)*spread,
      273 + 110*t - 54*t*t + (random()-.5)*spread,
      .35 + random(), (1-t)*.74);
  }
}

export function PaperPlane() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      drawPlane(canvas);
    }, { rootMargin: '300px' });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);
  return <canvas className="contact-plane" width="1200" height="760" ref={ref} aria-hidden="true" />;
}
