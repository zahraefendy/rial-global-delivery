import { Radio } from 'lucide-react'

const NODES = [
  { left: '18%', top: '32%', delay: '0s' },
  { left: '42%', top: '58%', delay: '0.8s' },
  { left: '66%', top: '26%', delay: '1.6s' },
  { left: '81%', top: '62%', delay: '2.4s' },
]

export function NetworkMapPlaceholder() {
  return (
    <div className="relative" id="jaringan">
      {/* ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 rounded-[2rem] bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 right-6 size-40 rounded-full bg-accent/10 blur-3xl"
      />

      <div
        role="img"
        aria-label="Peta jaringan global interaktif sedang dimuat"
        className="glow-neon relative aspect-4/3 w-full overflow-hidden rounded-2xl border border-primary/25 bg-card lg:aspect-3/2"
      >
        {/* grid */}
        <div aria-hidden="true" className="absolute inset-0 grid-lines opacity-70" />

        {/* radial fade */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,_transparent_0%,_var(--card)_78%)]"
        />

        {/* hemisphere arc */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 300"
          className="absolute inset-0 size-full"
        >
          <circle
            cx="200"
            cy="160"
            r="120"
            fill="none"
            stroke="var(--neon)"
            strokeOpacity="0.22"
          />
          <circle
            cx="200"
            cy="160"
            r="80"
            fill="none"
            stroke="var(--neon)"
            strokeOpacity="0.14"
          />
          <ellipse
            cx="200"
            cy="160"
            rx="120"
            ry="44"
            fill="none"
            stroke="var(--signal)"
            strokeOpacity="0.18"
          />
          <ellipse
            cx="200"
            cy="160"
            rx="52"
            ry="120"
            fill="none"
            stroke="var(--neon)"
            strokeOpacity="0.12"
          />
          <path
            d="M70 190 C 140 90, 260 90, 330 150"
            fill="none"
            stroke="var(--neon)"
            strokeOpacity="0.55"
            strokeWidth="1.5"
            strokeDasharray="6 10"
            style={{ animation: 'dash-flow 4s linear infinite' }}
          />
          <path
            d="M110 110 C 190 210, 250 210, 340 120"
            fill="none"
            stroke="var(--signal)"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="4 12"
            style={{ animation: 'dash-flow 6s linear infinite' }}
          />
        </svg>

        {/* pulsing nodes */}
        {NODES.map((node) => (
          <span
            key={node.left + node.top}
            aria-hidden="true"
            className="absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
            style={{ left: node.left, top: node.top }}
          >
            <span
              className="absolute inset-0 rounded-full bg-primary/60"
              style={{
                animation: `pulse-ring 2.8s ease-out ${node.delay} infinite`,
              }}
            />
          </span>
        ))}

        {/* scan line */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary to-transparent"
          style={{ animation: 'scan-line 5s linear infinite' }}
        />

        {/* corner brackets */}
        <span
          aria-hidden="true"
          className="absolute left-4 top-4 size-6 border-l border-t border-primary/50"
        />
        <span
          aria-hidden="true"
          className="absolute right-4 top-4 size-6 border-r border-t border-primary/50"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-4 left-4 size-6 border-b border-l border-primary/50"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-4 right-4 size-6 border-b border-r border-primary/50"
        />

        {/* status label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-8 text-center">
          <span className="flex items-center gap-2 rounded-full border border-primary/30 bg-background/70 px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.24em] text-primary backdrop-blur-sm">
            <Radio className="size-3 animate-pulse" aria-hidden="true" />
            Live Feed
          </span>
          <p className="font-mono text-sm text-muted-foreground md:text-base">
            Interactive Global Network Map Loading
            <span className="text-primary">...</span>
          </p>
          <div className="h-1 w-40 overflow-hidden rounded-full bg-secondary">
            <div className="h-full w-2/3 rounded-full bg-linear-to-r from-primary to-accent" />
          </div>
        </div>

        {/* telemetry footer */}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 border-t border-border/60 bg-background/60 px-4 py-2.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground backdrop-blur-sm">
          <span>LAT -6.20 / LON 106.81</span>
          <span className="text-accent">NODE SYNC 98.4%</span>
          <span className="hidden sm:inline">PING 24MS</span>
        </div>
      </div>
    </div>
  )
}
