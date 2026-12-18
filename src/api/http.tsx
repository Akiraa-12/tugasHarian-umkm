import { API_URL } from "../assets/config";
import axios from "axios";

export default async function fetchJson<T>(
    path:string,
) :Promise<T> {
    const response = await axios.get<T> (`${API_URL}${path}`, );

    // if (!response.ok) {
    //     throw new Error(`permintaan gagal dengan kode status ${response.status}`)
    // }

    return  response.data as T; 
}