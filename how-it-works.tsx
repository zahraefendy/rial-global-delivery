import {
  ArrowRight,
  BriefcaseBusiness,
  Lock,
  Plane,
  Route,
  Sparkles,
  Workflow,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type Step = {
  index: string
  title: string
  description: string
  icon: LucideIcon
  meta: string[]
  tone: 'primary' | 'accent'
}

const STEPS: Step[] = [
  {
    index: '01',
    title: '1. Masukkan Detail & Cek Tarif',
    description:
      'Pilih rute asal–tujuan, tentukan berat serta kategori barang. Mesin tarif langsung menampilkan estimasi biaya, ETA, dan penghematan dibanding kurir konvensional.',
    icon: BriefcaseBusiness,
    meta: ['Estimasi instan', 'Great-circle route', '15 kota hub'],
    tone: 'primary',
  },
  {
    index: '02',
    title: '2. Cocokkan dengan Traveler',
    description:
      'Sistem memindai traveler terverifikasi yang terbang searah dan masih punya sisa kuota bagasi. Kapasitas kosong berubah jadi kapasitas logistik yang jauh lebih murah.',
    icon: Plane,
    meta: ['10.000+ traveler', 'KYC terverifikasi', 'Auto-matching'],
    tone: 'primary',
  },
  {
    index: '03',
    title: '3. Dana Aman via Escrow',
    description:
      'Pembayaran dikunci di smart contract escrow on-chain. Dana baru dilepas ke traveler setelah kode serah terima dikonfirmasi penerima di tujuan.',
    icon: Lock,
    meta: ['Smart contract', 'Rilis by proof', 'Refund otomatis'],
    tone: 'accent',
  },
]

export function HowItWorks() {
  return (
    <section
      id="cara-kerja"
      className="relative overflow-hidden border-t border-border/70"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-lines opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 size-[34rem] -translate-x-1/2 rounded-full bg-primary/8 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <header className="flex flex-col items-center gap-4 text-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-primary">
            <Workflow className="size-3.5" aria-hidden="true" />
            Modul 03 — Protocol Flow
          </span>
          <h2 className="text-balance font-sans text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Cara Kerja <span className="text-primary text-glow">RIAL DELIVERY</span>
          </h2>
          <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            Pengiriman global peer-to-peer yang transparan, aman, dan super murah
            dalam 3 langkah mudah.
          </p>
        </header>

        <div className="relative mt-12 lg:mt-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-16 top-[4.5rem] hidden h-px bg-linear-to-r from-transparent via-primary/35 to-transparent lg:block"
          />
          <ol className="relative grid gap-5 lg:grid-cols-3 lg:gap-6">
            {STEPS.map((step) => (
              <StepCard key={step.index} step={step} />
            ))}
          </ol>
        </div>

        <CtaCard />
      </div>
    </section>
  )
}

function StepCard({ step }: { step: Step }) {
  const Icon = step.icon
  const accented = step.tone === 'accent'

  return (
    <li
      className={cn(
        'group relative flex flex-col gap-5 overflow-hidden rounded-2xl border border-border/80 bg-card/50 p-6 backdrop-blur-md transition-colors sm:p-7',
        accented ? 'hover:border-accent/50' : 'hover:border-primary/50',
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -right-16 -top-16 size-40 rounded-full blur-2xl transition-opacity duration-500',
          accented
            ? 'bg-accent/12 group-hover:bg-accent/20'
            : 'bg-primary/12 group-hover:bg-primary/20',
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent to-transparent',
          accented ? 'via-accent/60' : 'via-primary/60',
        )}
      />

      <div className="relative flex items-center justify-between gap-4">
        <span
          className={cn(
            'flex size-12 items-center justify-center rounded-xl border',
            accented
              ? 'border-accent/40 bg-accent/10 text-accent'
              : 'border-primary/40 bg-primary/10 text-primary',
          )}
        >
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <span className="font-mono text-3xl font-semibold tracking-tight text-muted-foreground/35">
          {step.index}
        </span>
      </div>

      <div className="relative flex flex-col gap-2.5">
        <h3 className="text-pretty font-sans text-lg font-semibold tracking-tight text-foreground">
          {step.title}
        </h3>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          {step.description}
        </p>
      </div>

      <ul className="relative mt-auto flex flex-wrap gap-2">
        {step.meta.map((item) => (
          <li
            key={item}
            className={cn(
              'rounded-md border px-2 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em]',
              accented
                ? 'border-accent/25 bg-accent/8 text-accent'
                : 'border-border bg-secondary/60 text-muted-foreground',
            )}
          >
            {item}
          </li>
        ))}
      </ul>
    </li>
  )
}

function CtaCard() {
  return (
    <div className="relative mt-12 overflow-hidden rounded-2xl border border-primary/25 bg-card/60 p-6 backdrop-blur-md sm:p-8 lg:mt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 size-64 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/70 to-transparent"
      />

      <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="hidden size-11 shrink-0 items-center justify-center rounded-xl border border-primary/40 bg-primary/10 text-primary sm:flex">
            <Route className="size-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-1.5">
            <h3 className="text-balance font-sans text-xl font-semibold tracking-tight text-foreground">
              Siap Mengirim Barang Lebih Hemat?
            </h3>
            <p className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted-foreground">
              <Sparkles className="size-3.5 text-accent" aria-hidden="true" />
              Rp 0 fee transaksi — hitung tarif dalam 10 detik
            </p>
          </div>
        </div>

        <Button
          size="lg"
          render={<a href="#kirim" />}
          className="glow-neon h-11 w-full shrink-0 gap-2 bg-primary px-5 font-medium text-primary-foreground hover:bg-primary/90 sm:w-auto"
        >
          Coba Kalkulator Sekarang
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  )
}
