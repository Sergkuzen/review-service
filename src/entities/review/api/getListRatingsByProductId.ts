import {API_ENDPOINTS, apiClient} from "@/shared/api";
import {ReviewApi} from "./types";

export async function getListRatingsByProductIds(productIds: number[]) {
  const res = await apiClient.post<ReviewApi.ReviewRatings>(API_ENDPOINTS.reviewRatingsByProductIds, { ids: productIds });
  return res.data;
}