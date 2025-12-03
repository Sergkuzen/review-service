import {Review} from "@/entities/review/model/types";
import {PaginatedResponse} from "@/shared/types/api";

export namespace ReviewApi {
  export type LatestApproved = Review[]
  export type ReviewsWithPagination = PaginatedResponse<Review[]>
  export type Reviews = Review[]
  export type ReviewRatings = Pick<Review, 'productId' | 'rating'>[]
}