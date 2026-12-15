import type { CreateProductInput, Product } from "../types/product.ts";
import request  from "./http.ts";

export  default  async function getProducts(): Promise<Product[]> {
    return await request<Product[]>({
        method: "GET",
        url: "/products",
    });
}

export async function createrProduct(
    input: CreateProductInput,
) : Promise<Product>{
    return await request<Product>({
        method: "POST",
        url: "/products",
        data: {
            ...input,
            created_at: new Date().toISOString(),
            id: Math.floor(Math.random() * 99999),
        },
    });
}