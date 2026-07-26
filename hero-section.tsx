import { ArrowUpRight, PackageSearch, ShieldCheck, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { NetworkMapPlaceholder } from '@/components/network-map-placeholder'
import { StatsBar } from '@/components/stats-bar'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-lines opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 size-[38rem] -translate-x-1/2 rounded-full bg-primary/8 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 pt-14 md:px-8 md:pt-20 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
          {/* LEFT */}
          <div className="flex flex-col gap-7">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-accent">
              <span className="size-1.5 animate-pulse rounded-full bg-accent" />
              Protokol v2.4 aktif di 42 negara
            </span>

            <h1 className="text-balance font-sans text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Jaringan Pengiriman{' '}
              <span className="text-primary text-glow">Global Termurah</span>
            </h1>

            <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground md:text-lg">
              RIAL DELIVERY menghubungkan pengirim dengan traveler terverifikasi
              di seluruh dunia. Kapasitas bagasi yang terbuang berubah menjadi
              rute pengiriman real-time — tanpa perantara, tanpa biaya
              tersembunyi.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                className="h-12 bg-primary px-6 font-mono text-xs uppercase tracking-[0.16em] text-primary-foreground hover:bg-primary/90"
              >
                <PackageSearch className="size-4" aria-hidden="true" />
                Lacak Paket
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 border-accent/40 bg-transparent px-6 font-mono text-xs uppercase tracking-[0.16em] text-accent hover:bg-accent/10 hover:text-accent"
              >
                Jadi Kurir
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Button>
            </div>

            <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border/70 pt-6 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
              <li className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
                Escrow On-Chain
              </li>
              <li className="flex items-center gap-2">
                <Zap className="size-4 text-accent" aria-hidden="true" />
                Matching &lt; 30 Detik
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-primary" />
                Uptime 99.98%
              </li>
            </ul>
          </div>

          {/* RIGHT — MAP AREA */}
          <NetworkMapPlaceholder />
        </div>

        <StatsBar />
      </div>
    </section>
  )
}
