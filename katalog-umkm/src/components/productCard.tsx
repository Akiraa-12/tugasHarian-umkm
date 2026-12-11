import type { Product } from "../types/product";

const formatRupiah = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {

  return (
    <article className="product-card">
      <h3>{product.name}</h3>
      {product.status === "draft" && <span className="badge">Draft</span>}

      <p>{product.description}</p>

      <p>
        <strong>{formatRupiah(product.price)}</strong>
      </p>

    <p>
      <small>code sku :</small>
    </p>
    </article>
  );
}

export default ProductCard;