export  type productStatus = "active" | "draft"

export interface Product {
  id: number;
  sku: string 
  name: string;
  description: string;
  price: number;
  stock: number;
  status: productStatus
  merchant_name: string;
  created_at: string;
  created_id: number;
}

export type CreateProductInput = Omit<Product, "id" | "created_at">;
//product baru

// export interface UpdateProductInput {
//   name: string;
//   description: string;
//   price: number;
//   stock: number;
//   status: productStatus;
//   category_id: number;
//   merchant_name: string;
// }