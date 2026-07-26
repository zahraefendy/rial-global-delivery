export type TokenId = 'RUSDT' | 'RBTC' | 'RETH'

export type Token = {
  id: TokenId
  name: string
  network: string
  /** Nilai 1 token dalam rupiah (mock oracle rate). */
  rateIdr: number
  /** Saldo tiruan di wallet pengguna. */
  balance: number
  /** Estimasi gas relay dalam satuan token. */
  gas: number
  /** Jumlah desimal yang ditampilkan. */
  decimals: number
  accent: 'primary' | 'accent'
  note: string
}

export const TOKENS: Token[] = [
  {
    id: 'RUSDT',
    name: 'Rial USD Tether',
    network: 'Rial Chain · ERC-20',
    rateIdr: 16_285,
    balance: 1_240.5,
    gas: 0.42,
    decimals: 2,
    accent: 'accent',
    note: 'Stabil 1:1 terhadap USD — direkomendasikan',
  },
  {
    id: 'RBTC',
    name: 'Rial Wrapped BTC',
    network: 'Rial Chain · Bridged',
    rateIdr: 1_742_500_000,
    balance: 0.03418,
    gas: 0.000012,
    decimals: 6,
    accent: 'primary',
    note: 'Likuiditas tertinggi untuk nilai besar',
  },
  {
    id: 'RETH',
    name: 'Rial Wrapped ETH',
    network: 'Rial Chain · Bridged',
    rateIdr: 63_180_000,
    balance: 0.8642,
    gas: 0.00031,
    decimals: 5,
    accent: 'primary',
    note: 'Settlement cepat via rollup escrow',
  },
]

export function formatToken(amount: number, decimals: number) {
  return amount.toLocaleString('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

export type Conversion = {
  token: Token
  /** Nilai kiriman dalam token. */
  amount: number
  /** Gas dalam token. */
  gas: number
  /** Total yang dikunci di escrow (amount + gas). */
  totalAmount: number
  /** Total dalam rupiah termasuk gas. */
  totalIdr: number
  /** Saldo tersisa setelah dikunci. */
  remaining: number
  sufficient: boolean
}

export function convert(totalIdr: number, token: Token): Conversion {
  const amount = totalIdr / token.rateIdr
  const totalAmount = amount + token.gas
  return {
    token,
    amount,
    gas: token.gas,
    totalAmount,
    totalIdr: totalAmount * token.rateIdr,
    remaining: token.balance - totalAmount,
    sufficient: token.balance >= totalAmount,
  }
}
