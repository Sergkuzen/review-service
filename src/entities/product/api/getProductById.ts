import {API_ENDPOINTS, apiClient} from "@/shared/api";
import {ProductApi} from "../api/types";

export async function getProductById(id: string | number) {
  const res = await apiClient.get<ProductApi.Product>(API_ENDPOINTS.productById(String(id)))
  return res.data
}