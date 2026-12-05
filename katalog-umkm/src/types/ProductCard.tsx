import type { Product } from "./product";                                           

export interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
    const isOutOfStock = product.stock === 0;

    return ( 
        <article className="product-card">
            <h3>{product.name}</h3>

        {product.status === "draft" && <span className="badge">Draft</span>}

        <p>{product.description}</p>

        <p>
            <strong>Rp. {product.price.toLocaleString("id-ID")}</strong>
        </p>

        <p className="product-sku">
    <small>Kode SKU: {product.sku}</small>
    </p>
     
     <p> {isOutOfStock ? "Stok Habis" : `Stok: ${product.stock}`} </p>

     <p>
        <small>UMKM: {product.merchant_name}</small>
     </p>

     <p className="product-sku">
  <small>Kode SKU: {product.sku}</small>
</p>

    </article>
    );
}

export default ProductCard;

