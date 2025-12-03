import {ReviewApi} from "@/entities/review";
import {GroupRatingProduct} from "../model/types";

export function createGroupRatingProduct(reviewRatings: ReviewApi.ReviewRatings): Partial<GroupRatingProduct> {
  return reviewRatings.reduce((groupRatingProduct: any, review) => {
    if (!groupRatingProduct[review.rating]) {
      groupRatingProduct[review.rating] = 0
    }
    groupRatingProduct[review.rating] += 1;
    return groupRatingProduct;
  }, {})
}