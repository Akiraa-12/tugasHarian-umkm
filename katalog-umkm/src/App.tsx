// src/App.tsx
import "./App.css";
import ProductList from './components/productList';
import { products } from './Data/products';
import MerchantList from './components/merchantList';
import { merchants } from './Data/merchant'
import ProductCounter from './components/ProductCounter';

function App() {
  return (
    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 16px' }}>
      <header>
        <h1>Mini Katalog UMKM</h1>
        <p>Menampilkan {products.length} produk pilihan lokal</p>
      </header>

      {/* TODO: Render komponen ProductList dan kirimkan data products lewat props */}
      <ProductList products={products} />

      <h2>Direktori Mitra UMKM</h2>

      <MerchantList merchants={merchants} />

      <ProductCounter initialQuantity={1} />
    </main>
  )
}
            
export default App
