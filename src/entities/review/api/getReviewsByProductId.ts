import {apiClient, API_ENDPOINTS} from "@/shared/api";
import {ReviewApi} from "./types";
import {HttpGetParams} from "@/shared/types/api";

export async function getReviewsByProductId(id: number | string, params: HttpGetParams = {}) {
  const res = await apiClient.get<ReviewApi.ReviewsWithPagination | ReviewApi.Reviews>(API_ENDPOINTS.reviewsByProductId(String(id)), { params })
  return res.data
}