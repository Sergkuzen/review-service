import {Product} from "@/entities/product";
import {setNumberDecimal} from "@/shared/utils/number";
import {ReviewApi} from "@/entities/review";
import {GroupRatingProduct} from "../model/types";

type RatingData = {
  totalReviews: number;
  ratingsSum: number;
  groupRatingProduct: Partial<GroupRatingProduct>;
}
export function createProductWithRating(product: Product, reviewRatings: ReviewApi.ReviewRatings) {
  const ratingData: RatingData = reviewRatings.reduce((acc: any, review) => {
    acc.totalReviews += 1;
    acc.ratingsSum += review.rating;
    if (!acc.groupRatingProduct[review.rating]) {
      acc.groupRatingProduct[review.rating] = 0
    }
    acc.groupRatingProduct[review.rating] += 1;
    return acc;
  }, { totalReviews: 0, ratingsSum: 0, groupRatingProduct: {} });

  const rating = ratingData.totalReviews > 0
    ? setNumberDecimal(ratingData.ratingsSum / ratingData.totalReviews, 1)
    : 0;

  const recommendedCountRating = (ratingData.groupRatingProduct?.['5'] || 0) + (ratingData.groupRatingProduct?.['4'] || 0)
  const totalRecommendedPercent = recommendedCountRating > 0
    ? setNumberDecimal((recommendedCountRating / ratingData.totalReviews) * 100, 1)
    : 0
  return {
    ...product,
    totalReviews: ratingData.totalReviews,
    rating: rating,
    totalRecommendedPercent
  };
}