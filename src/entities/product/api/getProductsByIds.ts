import {API_ENDPOINTS, apiClient} from "@/shared/api";
import {ProductApi} from "../api/types";

export async function getProductsByIds(ids: number[]) {
  const res = await apiClient.post<ProductApi.Products>(API_ENDPOINTS.productsByIds, { ids })
  return res.data
}