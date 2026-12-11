// // src/components/ProductList.tsx
// import { useEffect, useState } from 'react'
// import type { Product } from '../types/product'
// import ProductCard from './productCard'
// import getProducts from '../api/product';


// function ProductList() {
//   const  [products, setProducts] = useState<Product[]>([]);
//   const [errorMessage, setErrorMessage] = useState("");
//   const [isLoading, setIsLoading] = useState(true)
//   useEffect(() => {

//   let ignore = false

//   async function fetchProducts() {
//     try {
//       const data = await getProducts();

//       if (!ignore) {
//         setProducts(data);
//       }
//     } catch (error) {
//       if (!ignore) {
//         setErrorMessage("gagal memuat data");
//       }
//     } finally {
//       if (!ignore) {
//         setIsLoading(false);
//       }
//     }
//   }

//   fetchProducts();

//   async function loadData() {
//     try {
//       const response = await fetch('http://localhost:3001/products')
//       const data = await response.json()

//       if (!ignore) {
//         setProducts(data)
//       }
//     } catch (error) {
//       if (!ignore) {
//         setErrorMessage('Gagal memuat data dari server')
//       }
//     } finally {
//       if (!ignore) {
//         setIsLoading(false)
//       }
//     }
//   }

//   loadData()

//   return () => {
//     ignore = true
//   }
// }, []) 

//    if (isLoading) {
//     return <p>Loading...</p>;
//   }

//   if (products.length === 0) {
//   return (
//       <p className="empty-message">
//         {errorMessage ? errorMessage : "Belum ada produk untuk ditampilkan"}
//       </p>
//     );
//   }

//   return (
//     <div className="product-list">
//       {products.map((product) => (
         
//         <ProductCard key={product.id} product={product} />
//       ))}
//     </div>
//   );
// }

// export default ProductList 

// src/components/ProductList.tsx
import type { Product } from "../types/product";
import ProductCard from "./productCard";

function ProductList({ products }: { products: Product[] }) {
  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;