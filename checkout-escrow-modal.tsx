'use client'

import { useEffect, useMemo, useState } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import {
  Check,
  CircleCheck,
  Fuel,
  Loader2,
  Lock,
  Plane,
  ShieldCheck,
  TriangleAlert,
  Wallet,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { rupiah } from '@/lib/shipping'
import { TOKENS, convert, formatToken, type TokenId } from '@/lib/tokens'

type Status = 'idle' | 'locking' | 'locked'

export function CheckoutEscrowModal({
  open,
  onOpenChange,
  totalIdr,
  originCode,
  destinationCode,
  weightKg,
  etaLabel,
  travelerPayout,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  totalIdr: number
  originCode: string
  destinationCode: string
  weightKg: number
  etaLabel: string
  travelerPayout: number
}) {
  const [selectedId, setSelectedId] = useState<TokenId>('RUSDT')
  const [status, setStatus] = useState<Status>('idle')

  const conversions = useMemo(
    () => TOKENS.map((token) => convert(totalIdr, token)),
    [totalIdr],
  )
  const active =
    conversions.find((c) => c.token.id === selectedId) ?? conversions[0]

  // Reset ke kondisi awal setiap kali modal dibuka kembali.
  useEffect(() => {
    if (open) setStatus('idle')
  }, [open])

  function lockFunds() {
    if (!active.sufficient || status !== 'idle') return
    setStatus('locking')
    window.setTimeout(() => setStatus('locked'), 1600)
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-background/85 backdrop-blur-sm transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup className="fixed inset-0 z-50 m-auto flex h-fit max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-lg flex-col overflow-hidden rounded-2xl border border-primary/25 bg-card p-0 shadow-2xl outline-none glow-neon transition-all duration-200 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0">
          {/* HEADER */}
          <header className="relative flex items-start gap-3 border-b border-border/70 px-5 py-4 sm:px-6">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-primary/60"
            />
            <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 text-primary">
              <Lock className="size-4" aria-hidden="true" />
            </span>
            <div className="flex min-w-0 flex-col gap-1 pr-8">
              <Dialog.Title className="text-pretty font-sans text-base font-semibold leading-snug tracking-tight text-foreground sm:text-lg">
                Pilih Token Pembayaran &amp; Kunci Escrow
              </Dialog.Title>
              <Dialog.Description className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">
                Escrow v2 · Non-custodial
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label="Tutup dialog pembayaran"
              className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-lg border border-border bg-secondary/60 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <X className="size-4" aria-hidden="true" />
            </Dialog.Close>
          </header>

          <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
            {status === 'locked' ? (
              <LockedState
                conversionLabel={`${formatToken(active.totalAmount, active.token.decimals)} ${active.token.id}`}
                originCode={originCode}
                destinationCode={destinationCode}
                travelerPayout={travelerPayout}
              />
            ) : (
              <div className="flex flex-col gap-5">
                {/* RECAP */}
                <div className="flex flex-col gap-3 rounded-xl border border-border bg-secondary/40 p-3.5">
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span className="text-primary">{originCode}</span>
                    <span className="flex-1 border-t border-dashed border-primary/40" />
                    <Plane className="size-3.5 text-accent" aria-hidden="true" />
                    <span className="flex-1 border-t border-dashed border-primary/40" />
                    <span className="text-primary">{destinationCode}</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">
                      {weightKg.toLocaleString('id-ID')} kg · ETA {etaLabel}
                    </span>
                    <span className="font-mono text-sm text-foreground">
                      {rupiah(totalIdr)}
                    </span>
                  </div>
                </div>

                {/* TOKENS */}
                <div className="flex flex-col gap-3">
                  <span className="flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-foreground">
                    <Wallet className="size-3.5 text-primary" aria-hidden="true" />
                    Token Pembayaran
                  </span>
                  <div
                    role="radiogroup"
                    aria-label="Token pembayaran"
                    className="grid gap-2.5 sm:grid-cols-3"
                  >
                    {conversions.map((c) => {
                      const isActive = c.token.id === selectedId
                      return (
                        <button
                          key={c.token.id}
                          type="button"
                          role="radio"
                          aria-checked={isActive}
                          onClick={() => setSelectedId(c.token.id)}
                          className={cn(
                            'group relative flex flex-row items-center gap-3 rounded-xl border p-3 text-left transition-colors sm:flex-col sm:items-stretch sm:gap-2',
                            isActive
                              ? 'border-primary/60 bg-primary/10'
                              : 'border-border bg-secondary/40 hover:border-primary/40',
                            !c.sufficient && 'opacity-60',
                          )}
                        >
                          <span className="flex shrink-0 items-center justify-between gap-2 sm:w-full">
                            <span
                              className={cn(
                                'flex size-7 items-center justify-center rounded-full border font-mono text-[0.6rem] font-medium',
                                isActive
                                  ? 'border-primary/60 bg-primary/20 text-primary'
                                  : 'border-border bg-background text-muted-foreground',
                              )}
                            >
                              {c.token.id.replace('R', '')}
                            </span>
                            {isActive ? (
                              <Check
                                className="absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-primary sm:static sm:translate-y-0"
                                aria-hidden="true"
                              />
                            ) : null}
                          </span>
                          <span className="flex flex-col gap-0.5">
                            <span className="font-mono text-xs font-medium text-foreground">
                              {c.token.id}
                            </span>
                            <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted-foreground">
                              Saldo {formatToken(c.token.balance, c.token.decimals)}
                            </span>
                          </span>
                        </button>
                      )
                    })}
                  </div>
                  <p className="font-mono text-[0.65rem] leading-relaxed text-muted-foreground">
                    {active.token.name} — {active.token.note}
                  </p>
                </div>

                {/* CONVERSION */}
                <div className="flex flex-col gap-3 rounded-xl border border-border bg-secondary/30 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-foreground">
                      Rincian Konversi
                    </span>
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted-foreground">
                      {active.token.network}
                    </span>
                  </div>
                  <Row
                    label="Kurs oracle"
                    value={`1 ${active.token.id} = ${rupiah(active.token.rateIdr)}`}
                  />
                  <Row
                    label="Nilai pengiriman"
                    value={`${formatToken(active.amount, active.token.decimals)} ${active.token.id}`}
                  />
                  <Row
                    label="Gas relay"
                    value={`${formatToken(active.gas, active.token.decimals)} ${active.token.id}`}
                    icon={<Fuel className="size-3 text-muted-foreground" aria-hidden="true" />}
                  />
                  <Row label="Fee platform" value="0,00" accent />
                  <div className="flex items-end justify-between gap-4 border-t border-border/70 pt-3">
                    <span className="flex flex-col gap-0.5">
                      <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground">
                        Total dikunci
                      </span>
                      <span className="text-glow font-mono text-xl font-semibold text-primary">
                        {formatToken(active.totalAmount, active.token.decimals)}{' '}
                        <span className="text-sm">{active.token.id}</span>
                      </span>
                    </span>
                    <span className="text-right font-mono text-[0.65rem] text-muted-foreground">
                      ≈ {rupiah(Math.round(active.totalIdr))}
                    </span>
                  </div>
                  <p
                    className={cn(
                      'flex items-center gap-1.5 font-mono text-[0.65rem]',
                      active.sufficient ? 'text-muted-foreground' : 'text-destructive',
                    )}
                  >
                    {active.sufficient ? (
                      <>
                        <CircleCheck className="size-3 text-accent" aria-hidden="true" />
                        Sisa saldo {formatToken(active.remaining, active.token.decimals)}{' '}
                        {active.token.id}
                      </>
                    ) : (
                      <>
                        <TriangleAlert className="size-3" aria-hidden="true" />
                        Saldo {active.token.id} tidak cukup untuk transaksi ini.
                      </>
                    )}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* FOOTER */}
          <footer className="flex flex-col gap-3 border-t border-border/70 bg-secondary/20 px-5 py-4 sm:px-6">
            {status === 'locked' ? (
              <Button
                size="lg"
                onClick={() => onOpenChange(false)}
                className="h-12 w-full bg-accent font-mono text-xs uppercase tracking-[0.16em] text-accent-foreground transition-shadow hover:bg-accent/90"
              >
                <ShieldCheck className="size-4" aria-hidden="true" />
                Selesai
              </Button>
            ) : (
              <Button
                size="lg"
                onClick={lockFunds}
                disabled={!active.sufficient || status === 'locking'}
                className="h-12 w-full bg-primary font-mono text-xs uppercase tracking-[0.16em] text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-[0_0_28px_-4px_var(--primary)] disabled:opacity-50 disabled:shadow-none"
              >
                {status === 'locking' ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    Menandatangani transaksi...
                  </>
                ) : (
                  <>
                    <Lock className="size-4" aria-hidden="true" />
                    Kunci Dana (Lock in Escrow)
                  </>
                )}
              </Button>
            )}
            <p className="text-center font-mono text-[0.6rem] leading-relaxed text-muted-foreground">
              Dana ditahan smart contract dan hanya dilepas setelah paket
              dikonfirmasi diterima.
            </p>
          </footer>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function Row({
  label,
  value,
  accent,
  icon,
}: {
  label: string
  value: string
  accent?: boolean
  icon?: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
        {icon}
        {label}
      </span>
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

function LockedState({
  conversionLabel,
  originCode,
  destinationCode,
  travelerPayout,
}: {
  conversionLabel: string
  originCode: string
  destinationCode: string
  travelerPayout: number
}) {
  return (
    <div className="flex flex-col items-center gap-4 py-4 text-center">
      <span className="relative flex size-16 items-center justify-center rounded-full border border-accent/50 bg-accent/10 text-accent">
        <ShieldCheck className="size-7" aria-hidden="true" />
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-accent/40"
          style={{ animation: 'pulse-ring 2.2s ease-out infinite' }}
        />
      </span>
      <div className="flex flex-col gap-1.5">
        <h3 className="font-sans text-lg font-semibold tracking-tight text-foreground">
          Dana Terkunci di Escrow
        </h3>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          <span className="font-mono text-accent">{conversionLabel}</span> telah
          dikunci untuk rute {originCode} → {destinationCode}. Kami sedang
          mencocokkan traveler yang terbang searah.
        </p>
      </div>
      <dl className="grid w-full grid-cols-2 gap-2.5">
        <Metric label="Status kontrak" value="Locked" accent />
        <Metric label="Payout traveler" value={rupiah(travelerPayout)} />
      </dl>
    </div>
  )
}

function Metric({
  label,
  value,
  accent,
}: {
  label: string
  value: string
  accent?: boolean
}) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-border bg-secondary/40 p-3 text-left">
      <dt className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </dt>
      <dd
        className={cn(
          'font-mono text-xs',
          accent ? 'text-accent' : 'text-foreground',
        )}
      >
        {value}
      </dd>
    </div>
  )
}
