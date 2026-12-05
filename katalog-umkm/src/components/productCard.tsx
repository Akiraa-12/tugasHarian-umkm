import type { ProductCardProps } from "../types/ProductCard";

const formatRupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);

// interface ProductCardProps {
//   product: Product;
// }

// function ProductCard({ product }: ProductCardProps) {

//   return (
//     <article className="product-card">
//       <h3>{product.name}</h3>
//       {product.status === "draft" && <span className="badge">Draft</span>}

//       <p>{product.description}</p>

//       <p>
//         <strong>{formatRupiah(product.price)}</strong>
//       </p>
//     </article>
//   );
// }

// export default ProductCard;

// // src/components/ProductCard.tsx
// import type { Product } from '../types/product'
// import { formatRupiah } from '../utils/format'

// interface ProductCardProps {
//   product: Product
// }

function ProductCard({ product }: ProductCardProps) {
  const isOutOfStock = product.stock === 0

  return (
    <article className="product-card">
      <h3>{product.name}</h3>
      {product.status === 'draft' && <span className="badge">Draft</span>}

      {/* ← Tampilkan SKU di sini */}
      <p className="product-sku">
        <small>Kode SKU: {product.sku}</small>
      </p>

      <p>{product.description}</p>

      <p>
        <strong>{formatRupiah(product.price)}</strong>
      </p>

      <p className={isOutOfStock ? 'stock-warning' : ''}>
        {isOutOfStock ? 'Stok habis' : `Stok: ${product.stock}`}
      </p>

      <p>
        <small>UMKM: {product.merchant_name}</small>
      </p>
    </article>
  )
}

export default ProductCard