import { useEffect, useRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

const HERO_IMAGES = [
  '/images/image_1.png',
  '/images/image_2.png',
  '/images/image_3.png',
  '/images/image_4.png',
  '/images/image_5.png',
  '/images/image_6.png',
];

const ROW_1 = [...HERO_IMAGES, ...HERO_IMAGES];
const ROW_2 = [
  HERO_IMAGES[2],
  HERO_IMAGES[3],
  HERO_IMAGES[4],
  HERO_IMAGES[5],
  HERO_IMAGES[0],
  HERO_IMAGES[1],
  HERO_IMAGES[2],
  HERO_IMAGES[3],
  HERO_IMAGES[4],
  HERO_IMAGES[5],
  HERO_IMAGES[0],
  HERO_IMAGES[1],
];
const ROW_3 = [
  HERO_IMAGES[4],
  HERO_IMAGES[5],
  HERO_IMAGES[0],
  HERO_IMAGES[1],
  HERO_IMAGES[2],
  HERO_IMAGES[3],
  HERO_IMAGES[4],
  HERO_IMAGES[5],
  HERO_IMAGES[0],
  HERO_IMAGES[1],
  HERO_IMAGES[2],
  HERO_IMAGES[3],
];

interface EdgeBlurMarqueeHeroProps {
  ariaLabel: string;
  heightClass?: string;
  compactImages?: boolean;
  animationDelay?: string;
  cardStyle?: React.CSSProperties;
  cardPaddingClass?: string;
  children: ReactNode;
}

export function EdgeBlurMarqueeHero({
  ariaLabel,
  heightClass = 'h-[260px]',
  compactImages = true,
  animationDelay = '0.08s',
  cardStyle = { background: 'rgba(10, 31, 18, 0.82)' },
  cardPaddingClass = 'py-gutter-md gap-gutter-xs',
  children,
}: EdgeBlurMarqueeHeroProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const flatRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const flat = flatRef.current;
    if (!root || !canvas || !flat) return;

    const onEnter = () => root.classList.add('marquee-paused');
    const onLeave = () => root.classList.remove('marquee-paused');
    root.addEventListener('mouseenter', onEnter);
    root.addEventListener('mouseleave', onLeave);

    let dragging = false;
    let startX = 0;
    let dragOffset = 0;
    let dragTimer: number | undefined;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      startX = e.clientX;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      dragOffset = Math.max(-120, Math.min(120, e.clientX - startX));
      flat.style.transform = `translateX(${dragOffset * 0.4}px)`;
    };
    const onPointerUp = () => {
      if (!dragging) return;
      dragging = false;
      flat.style.transition = 'transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)';
      flat.style.transform = 'translateX(0px)';
      dragTimer = window.setTimeout(() => {
        flat.style.transition = '';
      }, 460);
    };

    root.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    let rafId = 0;
    let cancelled = false;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true });

    if (gl) {
      let loaded = 0;
      const imgs = HERO_IMAGES.map((src) => {
        const im = new Image();
        im.onload = () => {
          if (++loaded === HERO_IMAGES.length && !cancelled) {
            startWebGL();
          }
        };
        im.src = src;
        return im;
      });

      function startWebGL() {
        if (!gl || !root || !canvas || !flat) return;
        try {
          const atlas = document.createElement('canvas');
          atlas.width = 1024;
          atlas.height = 512;
          const ctx = atlas.getContext('2d');
          if (!ctx) return;
          imgs.forEach((im, i) => {
            ctx.drawImage(im, (i % 3) * 341, Math.floor(i / 3) * 256, 341, 256);
          });

          const tex = gl.createTexture();
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

          const vs = gl.createShader(gl.VERTEX_SHADER);
          const fs = gl.createShader(gl.FRAGMENT_SHADER);
          if (!vs || !fs) return;
          gl.shaderSource(
            vs,
            'attribute vec2 aPos;varying vec2 vUv;void main(){vUv=aPos*0.5+0.5;gl_Position=vec4(aPos,0.0,1.0);}'
          );
          gl.compileShader(vs);
          gl.shaderSource(
            fs,
            'precision mediump float;varying vec2 vUv;uniform sampler2D uTex;uniform float uTime;void main(){vec2 uv=vUv;float dx=uv.x-0.5;float edge=smoothstep(0.18,0.5,abs(dx));uv.y=(uv.y-0.5)/(1.0+edge*0.45)+0.5;float row=floor(uv.y*3.0);float dir=mod(row,2.0)<0.5?1.0:-1.0;float sx=fract(uv.x*2.0+uTime*0.04*dir+row*0.33);float sy=fract(uv.y*3.0);vec2 cell=vec2((mod(floor(uv.x*2.0+row),3.0)+sx)/3.0,(mod(row,2.0)+sy)/2.0);float r=texture2D(uTex,cell+vec2(edge*0.015,0.0)).r;float g=texture2D(uTex,cell).g;float b=texture2D(uTex,cell-vec2(edge*0.015,0.0)).b;gl_FragColor=vec4(r,g,b,1.0-edge*0.55);}'
          );
          gl.compileShader(fs);

          const prog = gl.createProgram();
          if (!prog) return;
          gl.attachShader(prog, vs);
          gl.attachShader(prog, fs);
          gl.linkProgram(prog);
          gl.useProgram(prog);

          const buf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
            gl.STATIC_DRAW
          );
          const loc = gl.getAttribLocation(prog, 'aPos');
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
          const tLoc = gl.getUniformLocation(prog, 'uTime');

          flat.style.opacity = '0';

          const frame = (t: number) => {
            if (cancelled) return;
            canvas.width = root.clientWidth;
            canvas.height = root.clientHeight;
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.uniform1f(tLoc, t * 0.001);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
            rafId = window.requestAnimationFrame(frame);
          };
          rafId = window.requestAnimationFrame(frame);
        } catch {
          /* Falls back cleanly to CSS EdgeBlurMarquee */
        }
      }
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      if (dragTimer) window.clearTimeout(dragTimer);
      root.removeEventListener('mouseenter', onEnter);
      root.removeEventListener('mouseleave', onLeave);
      root.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const imgClass = compactImages
    ? 'w-44 h-20 object-cover rounded-xl shrink-0 border border-white/15'
    : 'w-52 h-28 object-cover rounded-xl shrink-0 border border-white/15';
  const rowGapClass = compactImages ? 'gap-2.5' : 'gap-3';
  const itemGapClass = compactImages ? 'gap-3.5' : 'gap-4';

  return (
    <section
      id="hero-section"
      aria-label={ariaLabel}
      className={cn(
        'relative w-full overflow-hidden border-b border-white/15 reveal-stagger select-none',
        heightClass
      )}
      style={{ animationDelay }}
    >
      <div
        id="edge-marquee-root"
        ref={rootRef}
        className="relative w-full h-full overflow-hidden edge-marquee-tunnel"
        style={{ background: 'linear-gradient(160deg, #0a1f12 0%, #143222 50%, #1a3a2a 100%)' }}
      >
        <canvas
          id="edge-marquee-canvas"
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 w-full h-full z-[2]"
          aria-hidden="true"
        />
        <div
          id="edge-marquee-flat"
          ref={flatRef}
          className={cn(
            'pointer-events-none absolute inset-0 flex flex-col justify-center overflow-hidden opacity-90 z-[1]',
            rowGapClass
          )}
          aria-hidden="true"
        >
          <div className={cn('marquee-track-ltr flex w-max', itemGapClass)}>
            {ROW_1.map((src, idx) => (
              <img key={`r1-${idx}`} src={src} alt="" className={imgClass} />
            ))}
          </div>
          <div className={cn('marquee-track-rtl flex w-max', itemGapClass)}>
            {ROW_2.map((src, idx) => (
              <img key={`r2-${idx}`} src={src} alt="" className={imgClass} />
            ))}
          </div>
          <div
            className={cn('marquee-track-ltr flex w-max', itemGapClass)}
            style={{ animationDuration: '48s' }}
          >
            {ROW_3.map((src, idx) => (
              <img key={`r3-${idx}`} src={src} alt="" className={imgClass} />
            ))}
          </div>
        </div>

        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-32 md:w-48 z-[3] edge-blur-left"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-32 md:w-48 z-[3] edge-blur-right"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-28 md:w-40 z-[4] edge-rainbow-left"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-28 md:w-40 z-[4] edge-rainbow-right"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 z-[5] edge-tunnel-vignette"
          aria-hidden="true"
        />

        <div className="relative z-10 h-full flex items-center justify-center px-gutter-lg pointer-events-none">
          <div
            className={cn(
              'glass-panel rounded-lg px-gutter-xl max-w-xl text-center flex flex-col items-center pointer-events-auto',
              cardPaddingClass
            )}
            style={cardStyle}
          >
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
