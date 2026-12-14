// import { useEffect, useState } from "react";
// import { Product } from "../types/product";
// import getProducts from "../api/product";

// export default function ProductPage() {
//     const [product, setProduct] = useState<Product[]>([])
//     const [isLoading, setIsLoading] = useState<boolean[]>([])
//     const [errorMessage, setErrorMessage] = useState<string | null>(null)

//     useEffect(() => {
//         let ignore = false
    
//         async fumction loadData() {
//             try {
//                 const data = await getProducts()
//                 if (!ignore) {
//                     setProduct(data)
//                 }
//             } catch (error){
//                 if (!ignore) {
//                     setErrorMessage(error instanceof Error ? error.message : 'terjadi kesalahan jaringan')
//                 }
//             } finally {
//                 if (!ignore) {
//                     setIsLoading (false) 
//                 }
//             }
//         }
//     }
// )
// }


// src/pages/ProductsPage.tsx
import { useEffect, useState } from "react";
import type { Product } from "../types/product";
import getProducts from "../api/product";
import ProductList from "../components/productList";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadData() {
      try {
        const data = await getProducts();

        if (!ignore) {
          setProducts(data);
        }
      } catch (error) {
        if (!ignore) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Terjadi kesalahan jaringan",
          );
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    loadData();

    return () => {
      ignore = true;
    };
  }, []);

  if (isLoading)
    return <p className="loading-state">Sedang memuat data katalog UMKM...</p>;

  if (errorMessage !== null)
    return (
      <p role="alert" className="error-state">
        Gagal memuat produk: {errorMessage}
      </p>
    );

  return (
    <section>
      <p>Menampilkan {products.length} produk dari server</p>
      <ProductList products={products} />
    </section>
  );
}