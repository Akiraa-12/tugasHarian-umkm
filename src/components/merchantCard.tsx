import type { Merchant } from '../types/merchant'
import { formatMinOrder } from '../utils/merchantFormat'
import StatusBadge from './statusBadge'

interface MerchantCardProps {
  merchant: Merchant
}

function getTierVariant(tier: Merchant['tier']): 'success' | 'warning' | 'neutral' {
  if (tier === 'verified') return 'success'
  if (tier === 'unggulan') return 'warning'
  return 'neutral'
}

function getTierLabel(tier: Merchant['tier']): string {
  if (tier === 'verified') return 'Verified'
  if (tier === 'unggulan') return 'Unggulan'
  return 'Reguler'
}

export default function MerchantCard({ merchant }: MerchantCardProps) {
  const cardClass = merchant.is_open
    ? 'merchant-card'
    : 'merchant-card merchant-closed'

  return (
    <article className={cardClass}>
      <header className="merchant-header">
        <h3 className="merchant-name">{merchant.name}</h3>
        <div className="merchant-badges">
          <StatusBadge
            label={merchant.is_open ? 'Buka' : 'Tutup'}
            variant={merchant.is_open ? 'success' : 'danger'}
          />
          <StatusBadge
            label={getTierLabel(merchant.tier)}
            variant={getTierVariant(merchant.tier)}
          />
        </div>
      </header>

      <p className="merchant-city">{merchant.city}</p>
      <p className="merchant-rating">⭐ {merchant.rating.toFixed(1)}</p>
      <p className="merchant-min-order">{formatMinOrder(merchant.min_order)}</p>

      {merchant.promo_text && (
        <div className="promo-box">🎉 {merchant.promo_text}</div>
      )}
    </article>
  )
}