import {apiClient, API_ENDPOINTS} from "@/shared/api";
import {ReviewApi} from "./types";

export async function getLatestApprovedReviews() {
  const res = await apiClient.get<ReviewApi.LatestApproved>(API_ENDPOINTS.latestApprovedReviews)
  return res.data
}