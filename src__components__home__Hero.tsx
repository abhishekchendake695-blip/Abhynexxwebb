"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";


export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduce = useReducedMotion();

  /* ---- oscilloscope field ---- */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduce) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      // faint instrument grid
      ctx.strokeStyle = "rgba(127,166,255,0.055)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 56) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 56) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // dual waveform: carrier + envelope
      const drawWave = (amp: number, freq: number, phase: number, color: string, width: number) => {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 3) {
          const n =
            Math.sin(x * freq + phase) * amp +
            Math.sin(x * freq * 2.7 + phase * 1.7) * amp * 0.35 +
            Math.sin(x * 0.004 + phase * 0.4) * amp * 0.6;
          const y = h * 0.62 + n;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.stroke();
      };

      drawWave(16, 0.014, t, "rgba(184, 149, 79,0.55)", 1.4);
      drawWave(26, 0.006, -t * 0.7, "rgba(139,92,246,0.32)", 1);

      // sweeping scan marker
      const scanX = ((t * 40) % (w + 200)) - 100;
      const grad = ctx.createLinearGradient(scanX - 90, 0, scanX + 90, 0);
      grad.addColorStop(0, "rgba(184, 149, 79,0)");
      grad.addColorStop(0.5, "rgba(127,166,255,0.16)");
      grad.addColorStop(1, "rgba(184, 149, 79,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(scanX - 90, 0, 180, h);

      t += 0.016;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [reduce]);

  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      {/* photographic plate */}
      <div className="absolute inset-0 -z-20">
        <img
          src="images/hero.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-right"
          fetchPriority="high"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, var(--c-void) 6%, color-mix(in srgb, var(--c-void) 88%, transparent) 42%, color-mix(in srgb, var(--c-void) 45%, transparent) 78%, color-mix(in srgb, var(--c-void) 80%, transparent) 100%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 scrim-b" />
      </div>

      <canvas ref={canvasRef} className="absolute inset-0 -z-10 h-full w-full opacity-70" aria-hidden />

      <div className="mx-auto grid max-w-[1560px] gap-12 px-5 pb-16 pt-16 sm:px-8 md:pt-24 lg:grid-cols-[1.55fr_0.85fr] lg:gap-16 lg:px-12 lg:pb-24 lg:pt-32">
        <div>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="legend legend-live">00 / ABHYNEXX TECH</span>
            <span className="legend">Global technology company · Est. 2026</span>
          </motion.div>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="h-display mt-7 max-w-[16ch] text-[2.65rem] leading-[0.97] text-ink sm:text-[3.6rem] md:text-[4.6rem] lg:text-[5.1rem]"
          >
            Innovating Business.
            <span className="block bg-gradient-to-r from-blue-soft via-blue to-violet bg-clip-text text-transparent">
              Empowering the Future.
            </span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-xl text-[1rem] leading-relaxed text-mute sm:text-[1.08rem]"
          >
            We design and engineer the systems businesses run on — enterprise software, AI
            products, autonomous agents, intelligent automation and scalable SaaS, delivered by an
            architect-led team.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link href="/contact" className="key key-primary">
              Request a quote <ArrowRight size={14} />
            </Link>
            <Link href="/products" className="key">
              <Play size={13} /> Explore the platform
            </Link>
            <Link
              href="/case-studies"
              className="group inline-flex items-center gap-1.5 px-2 py-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-mute transition-colors hover:text-blue-soft"
            >
              Case studies
              <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>

          <motion.dl
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 grid max-w-2xl grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4"
          >
            {[
              ["28", "Service lines"],
              ["9", "SaaS products"],
              ["12", "Specialist agents"],
              ["5", "Platform portals"],
            ].map(([n, l]) => (
              <div key={l} className="bg-void/70 px-4 py-4 backdrop-blur-sm">
                <dt className="font-display text-2xl font-bold text-ink">{n}</dt>
                <dd className="legend mt-1">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

      </div>
    </section>
  );
}
