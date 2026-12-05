export  type productStatus = "active" | "draft"

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  status: productStatus
  merchant_name: string;
  created_at: string;
  created_id: number;
}

//product baru