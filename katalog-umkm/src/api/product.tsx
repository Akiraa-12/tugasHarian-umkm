import type { Product } from "../types/product";
import fetchJson from "./http.tsx";

export  default function getProducts(): Promise<Product[]> {
    return fetchJson<Product[]>("/products");
}