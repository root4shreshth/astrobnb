"use client";

/**
 * AnimatedBackground — Subtle floating orbs + grid lines that drift
 * behind all sections below the hero. Pure CSS animations, no JS runtime cost.
 */
export function AnimatedBackground() {
  return (
    <div
      className="animated-bg pointer-events-none fixed inset-0 z-0 overflow-hidden transition-opacity duration-700"
      aria-hidden="true"
    >
      {/* Slow-moving gradient orbs */}
      <div className="absolute -top-[20%] left-[10%] h-[600px] w-[600px] rounded-full bg-accent-500/[0.03] blur-[130px] animate-float-slow" />
      <div className="absolute top-[30%] -right-[10%] h-[500px] w-[500px] rounded-full bg-accent-400/[0.025] blur-[120px] animate-float-mid" />
      <div className="absolute top-[60%] left-[5%] h-[400px] w-[400px] rounded-full bg-accent-600/[0.02] blur-[100px] animate-float-reverse" />
      <div className="absolute top-[80%] right-[15%] h-[350px] w-[350px] rounded-full bg-gold-500/[0.015] blur-[110px] animate-float-slow" />

      {/* Subtle horizontal moving lines */}
      <svg
        className="absolute top-[25%] left-0 w-[200%] h-20 opacity-[0.03] animate-wave-slow"
        viewBox="0 0 2400 80"
        preserveAspectRatio="none"
      >
        <path
          d="M0,40 C200,70 400,10 600,40 C800,70 1000,10 1200,40 C1400,70 1600,10 1800,40 C2000,70 2200,10 2400,40"
          fill="none"
          stroke="rgba(0,114,181,1)"
          strokeWidth="1"
        />
      </svg>

      <svg
        className="absolute top-[55%] left-0 w-[200%] h-16 opacity-[0.025] animate-wave-mid"
        viewBox="0 0 2400 80"
        preserveAspectRatio="none"
      >
        <path
          d="M0,50 C300,20 500,60 800,30 C1100,0 1300,60 1600,30 C1900,0 2100,60 2400,30"
          fill="none"
          stroke="rgba(0,114,181,1)"
          strokeWidth="1"
        />
      </svg>

      <svg
        className="absolute top-[78%] left-0 w-[200%] h-14 opacity-[0.02] animate-wave-fast"
        viewBox="0 0 2400 80"
        preserveAspectRatio="none"
      >
        <path
          d="M0,30 C150,60 350,10 600,40 C850,70 1050,20 1200,50 C1350,80 1550,30 1800,60 C2050,90 2250,40 2400,70"
          fill="none"
          stroke="rgba(0,114,181,1)"
          strokeWidth="0.8"
        />
      </svg>

      {/* Tiny floating particles */}
      <div className="absolute top-[15%] left-[20%] h-1 w-1 rounded-full bg-accent-400/20 animate-particle-1" />
      <div className="absolute top-[35%] left-[70%] h-1.5 w-1.5 rounded-full bg-accent-400/15 animate-particle-2" />
      <div className="absolute top-[55%] left-[40%] h-1 w-1 rounded-full bg-accent-300/20 animate-particle-3" />
      <div className="absolute top-[75%] left-[85%] h-1 w-1 rounded-full bg-accent-400/10 animate-particle-1" />
      <div className="absolute top-[45%] left-[15%] h-1.5 w-1.5 rounded-full bg-gold-400/10 animate-particle-2" />
      <div className="absolute top-[90%] left-[55%] h-1 w-1 rounded-full bg-accent-300/15 animate-particle-3" />
    </div>
  );
}
