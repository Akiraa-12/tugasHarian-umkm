import type { Merchant } from '../types/merchant'

export const merchants: Merchant[] = [
  {
    id: 1,
    name: 'Kopi Nusantara',
    city: 'Bandung',
    tier: 'verified',
    rating: 4.8,
    is_open: true,
    min_order: 25000,
    promo_text: 'Diskon 10% min. belanja 50rb',
    sku: ''
  },
  {
    id: 2,
    name: 'Batik Sriwijaya',
    city: 'Palembang',
    tier: 'unggulan',
    rating: 4.5,
    is_open: true,
    min_order: 0,
    sku: ''
  },
  {
    id: 3,
    name: 'Warung Bu Tini',
    city: 'Yogyakarta',
    tier: 'reguler',
    rating: 3.7,
    is_open: false,
    min_order: 15000,
    promo_text: 'Gratis ongkir area kota',
    sku: ''
  },
  {
    id: 4,
    name: 'Toko Roti Amanah',
    city: 'Surabaya',
    tier: 'reguler',
    rating: 4.2,
    is_open: true,
    min_order: 30000,
    sku: ''
  },
  {
    id: 5,
    name: 'Keripik Singkong Mak Nyus',
    city: 'Malang',
    tier: 'unggulan',
    rating: 3.9,
    is_open: false,
    min_order: 0,
    promo_text: 'Beli 2 gratis 1',
    sku: ''
  },
  {
    id: 6,
    name: 'Herbal Care Store',
    city: 'Jakarta',
    tier: 'verified',
    rating: 4.9,
    is_open: true,
    min_order: 50000,
    sku: ''
  },
]