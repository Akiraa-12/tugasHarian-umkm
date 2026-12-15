// ===== Dari tugas kemarin (bentuk ini adalah asumsi; sesuaikan dengan milikmu) =====
export type MerchantTier = 'reguler' | 'unggulan' | 'verified'

export interface Merchant {
  id: number
  name: string
  city: string
  tier: MerchantTier
  min_order: number
  rating: number
  is_open: boolean
  promo_text?: string
}

// ===== Tambahan tugas hari ini =====
export interface MerchantFormValues {
  name: string
  city: string
  tier: MerchantTier
  min_order: string // string karena nilai asli dari <input>
  promo_text: string
  agree: boolean
}