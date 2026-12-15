// import type { Merchant } from '../types/merchant'
// import MerchantCard from './merchantCard'

// interface MerchantListProps {
//   merchants: Merchant[]
// }

// export default function MerchantList({ merchants }: MerchantListProps) {
//   if (merchants.length === 0) {
//     return <p className="empty-state">Belum ada mitra UMKM yang terdaftar.</p>
//   }

//   const total = merchants.length
//   const openCount = merchants.filter((m) => m.is_open).length

//   // Bonus: buka di atas, tutup di bawah (sort salinan array, tidak memutasi props)
//   const sorted = [...merchants].sort((a, b) => Number(b.is_open) - Number(a.is_open))

//   return (
//     <section className="merchant-section">
//       <p className="merchant-summary">
//         Menampilkan {total} mitra ({openCount} sedang buka)
//       </p>

//       <div className="merchant-list">
//         {sorted.map((merchant) => (
//           <MerchantCard key={merchant.id} merchant={merchant} />
//         ))}
//       </div>
//     </section>
//   )
// }

import MerchantCard from './merchantCard'
import type { Merchant } from '../types/merchant'

interface MerchantListProps {
  merchants: Merchant[]
}

function MerchantList({ merchants }: MerchantListProps) {
  const openCount = merchants.filter((merchant) => merchant.is_open).length

  return (
    <section>
      <h2>Direktori Mitra UMKM</h2>
      <p className="merchant-summary">
        Menampilkan {merchants.length} mitra ({openCount} sedang buka)
      </p>

      <div className="merchant-grid">
        {merchants.map((merchant) => (
          <MerchantCard key={merchant.id} merchant={merchant} />
        ))}
      </div>
    </section>
  )
}

export default MerchantList