import {API_ENDPOINTS, apiClient} from "@/shared/api";
import {ProductApi} from "../api/types";
import {HttpGetParams} from "@/shared/types/api";

type Payload = {
  name: string;
  barcodeFormat?: never;
  barcodeValue?: never;
} | {
  name?: never;
  barcodeFormat?: string;
  barcodeValue: string;
}
type Params = HttpGetParams & Payload;

export async function searchProducts(params: Params, cacheTTL?: number) {
  const result = await apiClient.get<ProductApi.Products>(API_ENDPOINTS.searchProducts, {
    params,
    cache: {
      ...(cacheTTL !== undefined ? { ttl: cacheTTL } : undefined)
    }
  });
  return result.data;
}