import {API_ENDPOINTS, apiClient} from "@/shared/api";
import {ReviewApi} from "../api/types";

// TODO: вероятно, не нужная функция
export async function getReviewsByProductIds(productIds: number[]) {
  const res = await apiClient.post<ReviewApi.ReviewRatings>(API_ENDPOINTS.reviewsByProductIds, { ids: productIds })
  return res.data
}