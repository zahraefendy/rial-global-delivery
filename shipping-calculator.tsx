'use client'

import { useMemo, useState } from 'react'
import {
  ArrowLeftRight,
  ArrowRight,
  Boxes,
  ChevronDown,
  Circle,
  Gauge,
  MapPin,
  Package,
  Plane,
  ShieldCheck,
  Sparkles,
  Weight,
} from 'lucide-react'
import { CheckoutEscrowModal } from '@/components/checkout-escrow-modal'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  CATEGORIES,
  CITIES,
  SERVICES,
  calculateQuote,
  rupiah,
  type CategoryId,
  type ServiceId,
} from '@/lib/shipping'

const WEIGHT_PRESETS = [0.5, 1, 2, 5, 10]

export function ShippingCalculator() {
  const [originCode, setOriginCode] = useState('CGK')
  const [destinationCode, setDestinationCode] = useState('NRT')
  const [weightKg, setWeightKg] = useState(2)
  const [serviceId, setServiceId] = useState<ServiceId>('reguler')
  const [categoryId, setCategoryId] = useState<CategoryId>('elektronik')
  const [insured, setInsured] = useState(true)
  const [declaredValue, setDeclaredValue] = useState(2_500_000)
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  const quote = useMemo(() => {
    const origin = CITIES.find((c) => c.code === originCode) ?? CITIES[0]
    const destination = CITIES.find((c) => c.code === destinationCode) ?? CITIES[1]
    const service = SERVICES.find((s) => s.id === serviceId) ?? SERVICES[1]
    const category = CATEGORIES.find((c) => c.id === categoryId) ?? CATEGORIES[0]

    return calculateQuote({
      origin,
      destination,
      weightKg,
      service,
      categorySurcharge: category.surcharge,
      insured,
      declaredValue,
    })
  }, [originCode, destinationCode, weightKg, serviceId, categoryId, insured, declaredValue])

  const sameRoute = originCode === destinationCode

  function swapRoute() {
    setOriginCode(destinationCode)
    setDestinationCode(originCode)
  }

  return (
    <section id="kirim" className="relative overflow-hidden border-t border-border/70">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-lines opacity-25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 right-0 size-[32rem] rounded-full bg-accent/8 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <header className="flex flex-col gap-4">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-primary">
            <Gauge className="size-3.5" aria-hidden="true" />
            Modul 02 — Rate Engine
          </span>
          <h2 className="text-balance font-sans text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Formulir Kirim Barang &amp;{' '}
            <span className="text-accent">Kalkulator Tarif</span>
          </h2>
          <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            Tentukan rute, berat, dan jenis layanan. Mesin tarif kami menghitung
            estimasi biaya secara langsung dari jarak great-circle rute dan
            kapasitas traveler aktif — tanpa biaya transaksi.
          </p>
        </header>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-8">
          {/* FORM */}
          <div className="rounded-2xl border border-border bg-card/60 p-5 backdrop-blur-sm sm:p-7">
            {/* ROUTE */}
            <FieldGroup
              icon={<MapPin className="size-4 text-primary" aria-hidden="true" />}
              label="Rute Pengiriman"
              hint={`${quote.distance.toLocaleString('id-ID')} km`}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                <CitySelect
                  id="origin"
                  label="Asal"
                  value={originCode}
                  onChange={setOriginCode}
                />
                <button
                  type="button"
                  onClick={swapRoute}
                  aria-label="Tukar kota asal dan tujuan"
                  className="mx-auto flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary sm:mb-0.5"
                >
                  <ArrowLeftRight className="size-4" aria-hidden="true" />
                </button>
                <CitySelect
                  id="destination"
                  label="Tujuan"
                  value={destinationCode}
                  onChange={setDestinationCode}
                />
              </div>
              {sameRoute ? (
                <p role="alert" className="mt-3 font-mono text-[0.7rem] text-destructive">
                  Kota asal dan tujuan tidak boleh sama.
                </p>
              ) : null}
            </FieldGroup>

            {/* WEIGHT */}
            <FieldGroup
              icon={<Weight className="size-4 text-primary" aria-hidden="true" />}
              label="Berat Paket"
              hint={`${weightKg.toLocaleString('id-ID')} kg`}
            >
              <div className="flex flex-wrap gap-2">
                {WEIGHT_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setWeightKg(preset)}
                    aria-pressed={weightKg === preset}
                    className={cn(
                      'rounded-lg border px-4 py-2 font-mono text-xs transition-colors',
                      weightKg === preset
                        ? 'border-primary/60 bg-primary/15 text-primary'
                        : 'border-border bg-secondary/60 text-muted-foreground hover:border-primary/40 hover:text-foreground',
                    )}
                  >
                    {preset.toLocaleString('id-ID')} kg
                  </button>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-4">
                <input
                  type="range"
                  min={0.5}
                  max={30}
                  step={0.5}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  aria-label="Atur berat paket dalam kilogram"
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-secondary accent-primary outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
                />
                <span className="w-20 shrink-0 rounded-lg border border-border bg-secondary/60 py-1.5 text-center font-mono text-xs text-foreground">
                  {weightKg.toLocaleString('id-ID')} kg
                </span>
              </div>
            </FieldGroup>

            {/* SERVICE */}
            <FieldGroup
              icon={<Plane className="size-4 text-primary" aria-hidden="true" />}
              label="Kelas Layanan"
            >
              <div
                role="radiogroup"
                aria-label="Kelas layanan"
                className="grid gap-3 sm:grid-cols-3"
              >
                {SERVICES.map((service) => {
                  const active = serviceId === service.id
                  return (
                    <button
                      key={service.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setServiceId(service.id)}
                      className={cn(
                        'flex flex-col gap-1.5 rounded-xl border p-4 text-left transition-colors',
                        active
                          ? 'border-accent/60 bg-accent/10'
                          : 'border-border bg-secondary/40 hover:border-accent/40',
                      )}
                    >
                      <span className="flex items-center gap-2">
                        <Circle
                          className={cn(
                            'size-3.5',
                            active ? 'fill-accent text-accent' : 'text-muted-foreground',
                          )}
                          aria-hidden="true"
                        />
                        <span className="text-sm font-medium text-foreground">
                          {service.name}
                        </span>
                      </span>
                      <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-accent">
                        {service.eta}
                      </span>
                      <span className="text-xs leading-relaxed text-muted-foreground">
                        {service.note}
                      </span>
                    </button>
                  )
                })}
              </div>
            </FieldGroup>

            {/* CATEGORY */}
            <FieldGroup
              icon={<Boxes className="size-4 text-primary" aria-hidden="true" />}
              label="Kategori Barang"
            >
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((category) => {
                  const active = categoryId === category.id
                  return (
                    <button
                      key={category.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCategoryId(category.id)}
                      className={cn(
                        'rounded-lg border px-3.5 py-2 text-xs transition-colors',
                        active
                          ? 'border-primary/60 bg-primary/15 text-primary'
                          : 'border-border bg-secondary/60 text-muted-foreground hover:border-primary/40 hover:text-foreground',
                      )}
                    >
                      {category.name}
                      {category.surcharge > 0 ? (
                        <span className="ml-2 font-mono text-[0.65rem] opacity-70">
                          +{Math.round(category.surcharge * 100)}%
                        </span>
                      ) : null}
                    </button>
                  )
                })}
              </div>
            </FieldGroup>

            {/* INSURANCE */}
            <div className="flex flex-col gap-4 rounded-xl border border-border bg-secondary/30 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-medium text-foreground">
                    Proteksi Escrow &amp; Asuransi
                  </span>
                  <span className="text-xs leading-relaxed text-muted-foreground">
                    Premi 1,5% dari nilai barang yang dideklarasikan.
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <label htmlFor="declared-value" className="sr-only">
                  Nilai barang dideklarasikan
                </label>
                <input
                  id="declared-value"
                  type="number"
                  min={0}
                  step={100000}
                  value={declaredValue}
                  disabled={!insured}
                  onChange={(e) => setDeclaredValue(Math.max(0, Number(e.target.value)))}
                  className="h-10 w-36 rounded-lg border border-border bg-background px-3 font-mono text-xs text-foreground outline-none transition-colors focus-visible:border-primary/60 focus-visible:ring-2 focus-visible:ring-ring/40 disabled:opacity-40"
                />
                <button
                  type="button"
                  role="switch"
                  aria-checked={insured}
                  aria-label="Aktifkan proteksi asuransi"
                  onClick={() => setInsured((v) => !v)}
                  className={cn(
                    'relative h-6 w-11 shrink-0 rounded-full border transition-colors',
                    insured ? 'border-accent/60 bg-accent/30' : 'border-border bg-secondary',
                  )}
                >
                  <span
                    className={cn(
                      'absolute top-0.5 size-4 rounded-full transition-all',
                      insured ? 'left-[1.5rem] bg-accent' : 'left-0.5 bg-muted-foreground',
                    )}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* SUMMARY */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="glow-neon flex flex-col gap-5 rounded-2xl border border-primary/25 bg-card p-5 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-muted-foreground">
                  Ringkasan Estimasi
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-accent">
                  <span className="size-1.5 animate-pulse rounded-full bg-accent" />
                  Live
                </span>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-border bg-secondary/40 p-3.5 font-mono text-xs">
                <span className="text-primary">{originCode}</span>
                <span className="flex-1 border-t border-dashed border-primary/40" />
                <Plane className="size-3.5 text-accent" aria-hidden="true" />
                <span className="flex-1 border-t border-dashed border-primary/40" />
                <span className="text-primary">{destinationCode}</span>
              </div>

              <div className="flex flex-col gap-3 border-b border-border/70 pb-5 text-sm">
                <SummaryRow label="Tarif dasar rute" value={rupiah(quote.baseFare)} />
                <SummaryRow
                  label={`Biaya berat (${weightKg.toLocaleString('id-ID')} kg)`}
                  value={rupiah(quote.weightFare)}
                />
                <SummaryRow label="Penanganan kategori" value={rupiah(quote.categoryFee)} />
                <SummaryRow
                  label="Asuransi"
                  value={quote.insuranceFee > 0 ? rupiah(quote.insuranceFee) : '—'}
                />
                <SummaryRow label="Fee platform" value="Rp 0" accent />
              </div>

              <div className="flex items-end justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">
                    Total Estimasi
                  </span>
                  <span className="text-glow font-sans text-3xl font-semibold tracking-tight text-primary">
                    {rupiah(quote.total)}
                  </span>
                </div>
                <span className="rounded-lg border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-accent">
                  ETA {quote.etaLabel}
                </span>
              </div>

              <dl className="grid grid-cols-3 gap-3 rounded-xl border border-border bg-secondary/30 p-3.5">
                <MicroStat label="Jarak" value={`${quote.distance.toLocaleString('id-ID')} km`} />
                <MicroStat label="Hemat" value={rupiah(quote.savings)} />
                <MicroStat label="CO₂ ditekan" value={`${quote.co2Saved} kg`} />
              </dl>

              <div className="flex flex-col gap-2.5">
                <Button
                  size="lg"
                  disabled={sameRoute}
                  onClick={() => setCheckoutOpen(true)}
                  className="h-12 w-full bg-primary font-mono text-xs uppercase tracking-[0.16em] text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-[0_0_28px_-4px_var(--primary)]"
                >
                  <Package className="size-4" aria-hidden="true" />
                  Kirim Sekarang
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 w-full border-border bg-transparent font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  <Sparkles className="size-4" aria-hidden="true" />
                  Simpan Penawaran
                </Button>
              </div>

              <p className="text-xs leading-relaxed text-muted-foreground">
                Traveler menerima{' '}
                <span className="font-mono text-accent">{rupiah(quote.travelerPayout)}</span> setelah
                paket dikonfirmasi diterima. Dana ditahan escrow hingga serah terima selesai.
              </p>
            </div>
          </aside>
        </div>
      </div>

      <CheckoutEscrowModal
        open={checkoutOpen}
        onOpenChange={setCheckoutOpen}
        totalIdr={quote.total}
        originCode={originCode}
        destinationCode={destinationCode}
        weightKg={weightKg}
        etaLabel={quote.etaLabel}
        travelerPayout={quote.travelerPayout}
      />
    </section>
  )
}

function FieldGroup({
  icon,
  label,
  hint,
  children,
}: {
  icon: React.ReactNode
  label: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <fieldset className="mb-7 border-b border-border/60 pb-7 last-of-type:mb-6">
      <legend className="mb-4 flex w-full items-center justify-between gap-3">
        <span className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-foreground">
          {icon}
          {label}
        </span>
        {hint ? (
          <span className="font-mono text-[0.7rem] text-muted-foreground">{hint}</span>
        ) : null}
      </legend>
      {children}
    </fieldset>
  )
}

function CitySelect({
  id,
  label,
  value,
  onChange,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="flex w-full flex-col gap-1.5">
      <label
        htmlFor={id}
        className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-11 w-full appearance-none rounded-lg border border-border bg-background pl-3.5 pr-10 text-sm text-foreground outline-none transition-colors hover:border-primary/40 focus-visible:border-primary/60 focus-visible:ring-2 focus-visible:ring-ring/40"
        >
          {CITIES.map((city) => (
            <option key={city.code} value={city.code}>
              {city.city} ({city.code}) — {city.country}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
      </div>
    </div>
  )
}

function SummaryRow({
  label,
  value,
  accent,
}: {
  label: string
  value: string
  accent?: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-muted-foreground">{label}</span>
      <span
        className={cn(
          'font-mono text-xs',
          accent ? 'text-accent' : 'text-foreground',
        )}
      >
        {value}
      </span>
    </div>
  )
}

function MicroStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </dt>
      <dd className="font-mono text-xs text-foreground">{value}</dd>
    </div>
  )
}
