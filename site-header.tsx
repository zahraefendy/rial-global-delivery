'use client'

import { useState } from 'react'
import { Globe, Menu, Wallet, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

const NAV_ITEMS = [
  { label: 'Jaringan', href: '#jaringan' },
  { label: 'Kirim Barang', href: '#kirim' },
  { label: 'Cara Kerja', href: '#cara-kerja' },
  { label: 'Kurir', href: '#kurir' },
  { label: 'Dokumentasi', href: '#dokumentasi' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 md:h-20 md:px-8">
        <a href="#" className="flex items-center gap-3">
          <span className="relative flex size-9 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 glow-neon">
            <Globe className="size-5 text-primary" aria-hidden="true" />
            <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-accent" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-mono text-sm font-bold tracking-[0.22em] text-foreground">
              RIAL
            </span>
            <span className="font-mono text-[0.65rem] tracking-[0.34em] text-primary">
              DELIVERY
            </span>
          </span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button
            className="hidden bg-primary font-mono text-xs uppercase tracking-[0.14em] text-primary-foreground hover:bg-primary/90 sm:inline-flex"
            size="lg"
          >
            <Wallet className="size-4" aria-hidden="true" />
            Hubungkan Wallet
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="border-border bg-secondary/60 text-foreground lg:hidden"
            aria-expanded={open}
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Navigasi seluler"
          className="border-t border-border/70 bg-background/95 px-4 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground hover:bg-secondary/60 hover:text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Button className="mt-4 w-full bg-primary font-mono text-xs uppercase tracking-[0.14em] text-primary-foreground hover:bg-primary/90 sm:hidden">
            <Wallet className="size-4" aria-hidden="true" />
            Hubungkan Wallet
          </Button>
        </nav>
      )}
    </header>
  )
}
