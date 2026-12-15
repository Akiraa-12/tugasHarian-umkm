import { API_URL } from "../assets/config";
import axios, { type AxiosRequestConfig } from "axios";

export default async function fetchJson<T>(
    config: AxiosRequestConfig,
) :Promise<T> {
    const apiClient = axios.create ( {
        baseURL: API_URL,
        timeout: 10000,
        headers: {
            "Content-Type" : "application/json",
            Accept: "application/json",
        }
    })

    const response = await apiClient.request<T>(config);
    return  response.data as T; 
    // if (!response.ok) {
    //     throw new Error(`permintaan gagal dengan kode status ${response.status}`)
    // }
}