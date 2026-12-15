import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import MerchantCard from './MerchantCard'
import type {
  Merchant,
  MerchantFormValues,
  MerchantTier,
} from '../types/merchant'

interface MerchantFormProps {
  onSubmitMerchant: (merchant: Omit<Merchant, 'id'>) => void
}

type FormErrors = Partial<Record<keyof MerchantFormValues, string>>

const initialValues: MerchantFormValues = {
  name: '',
  city: '',
  tier: 'reguler',
  min_order: '',
  promo_text: '',
  agree: false,
}

const tierOptions: { value: MerchantTier; label: string }[] = [
  { value: 'reguler', label: 'Reguler' },
  { value: 'unggulan', label: 'Unggulan' },
  { value: 'verified', label: 'Verified' },
]

// Mengubah string dari <input> menjadi angka >= 0.
// Mengembalikan null jika kosong / bukan angka / negatif.
const parseMinOrder = (raw: string): number | null => {
  if (raw.trim() === '') return null
  const parsed = Number(raw)
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null
}

const validate = (values: MerchantFormValues): FormErrors => {
  const errors: FormErrors = {}

  if (values.name.trim() === '') {
    errors.name = 'Nama toko wajib diisi.'
  }
  if (values.city.trim() === '') {
    errors.city = 'Kota wajib diisi.'
  }
  if (parseMinOrder(values.min_order) === null) {
    errors.min_order = 'Minimal order harus berupa angka 0 atau lebih.'
  }
  if (!values.agree) {
    errors.agree = 'Anda harus menyetujui syarat kemitraan.'
  }

  return errors
}

function MerchantForm({ onSubmitMerchant }: MerchantFormProps) {
  const [values, setValues] = useState<MerchantFormValues>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})

  // Satu handler untuk semua field: [name]: value
  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const target = event.target
    const { name } = target

    // Checkbox memakai `checked`, field lain memakai `value`
    const nextValue =
      target instanceof HTMLInputElement && target.type === 'checkbox'
        ? target.checked
        : target.value

    setValues((prev) => ({ ...prev, [name]: nextValue }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validationErrors = validate(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    const promo = values.promo_text.trim()
    const newMerchant: Omit<Merchant, 'id'> = {
      name: values.name.trim(),
      city: values.city.trim(),
      tier: values.tier,
      min_order: Number(values.min_order),
      rating: 0,
      is_open: true,
      // Properti promo_text hanya disertakan jika terisi
      ...(promo !== '' ? { promo_text: promo } : {}),
    }

    onSubmitMerchant(newMerchant)
    setValues(initialValues)
    setErrors({})
  }

  // Pratinjau: data turunan dari `values`, tidak perlu state tambahan
  const previewPromo = values.promo_text.trim()
  const previewMerchant: Merchant = {
    id: 0,
    name: values.name.trim() === '' ? '(belum diisi)' : values.name,
    city: values.city,
    tier: values.tier,
    min_order: parseMinOrder(values.min_order) ?? 0,
    rating: 0,
    is_open: true,
    ...(previewPromo !== '' ? { promo_text: previewPromo } : {}),
  }

  const controlClass = (field: keyof MerchantFormValues) =>
    errors[field] ? 'form-control input-invalid' : 'form-control'

  return (
    <div className="merchant-form-layout">
      <form className="merchant-form" onSubmit={handleSubmit} noValidate>
        <h2>Daftar Jadi Mitra</h2>

        <div className="form-field">
          <label htmlFor="merchant-name">Nama toko</label>
          <input
            id="merchant-name"
            type="text"
            name="name"
            value={values.name}
            onChange={handleChange}
            className={controlClass('name')}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'merchant-name-error' : undefined}
          />
          {errors.name && (
            <p id="merchant-name-error" className="form-error">
              {errors.name}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="merchant-city">Kota</label>
          <input
            id="merchant-city"
            type="text"
            name="city"
            value={values.city}
            onChange={handleChange}
            className={controlClass('city')}
            aria-invalid={errors.city ? true : undefined}
            aria-describedby={errors.city ? 'merchant-city-error' : undefined}
          />
          {errors.city && (
            <p id="merchant-city-error" className="form-error">
              {errors.city}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="merchant-tier">Tier</label>
          <select
            id="merchant-tier"
            name="tier"
            value={values.tier}
            onChange={handleChange}
            className="form-control"
          >
            {tierOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="merchant-min-order">Minimal order (Rp)</label>
          <input
            id="merchant-min-order"
            type="number"
            name="min_order"
            min="0"
            value={values.min_order}
            onChange={handleChange}
            className={controlClass('min_order')}
            aria-invalid={errors.min_order ? true : undefined}
            aria-describedby={errors.min_order ? 'merchant-min-order-error' : undefined}
          />
          {errors.min_order && (
            <p id="merchant-min-order-error" className="form-error">
              {errors.min_order}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="merchant-promo">Teks promo (opsional)</label>
          <textarea
            id="merchant-promo"
            name="promo_text"
            rows={3}
            value={values.promo_text}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <div className="form-field">
          <div className="checkbox-row">
            <input
              id="merchant-agree"
              type="checkbox"
              name="agree"
              checked={values.agree}
              onChange={handleChange}
              className={errors.agree ? 'input-invalid' : undefined}
              aria-invalid={errors.agree ? true : undefined}
              aria-describedby={errors.agree ? 'merchant-agree-error' : undefined}
            />
            <label htmlFor="merchant-agree">Saya menyetujui syarat kemitraan</label>
          </div>
          {errors.agree && (
            <p id="merchant-agree-error" className="form-error">
              {errors.agree}
            </p>
          )}
        </div>

        <button type="submit" className="btn-primary">
          Daftarkan Mitra
        </button>
      </form>

      <aside className="merchant-preview">
        <h2>Pratinjau Kartu</h2>
        <MerchantCard merchant={previewMerchant} />
      </aside>
    </div>
  )
}

export default MerchantForm