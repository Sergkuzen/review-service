'use client'

import {useEffect, useMemo, useState} from "react";
import {
  ReviewCard,
  ReviewCardSkeleton,
  getListRatingsByProductIds,
  getReviewsByProductId,
  ReviewApi
} from "@/entities/review";
import {RecommendRate} from "@/shared/ui/recommend-rate";
import {Container} from "@/shared/ui/container";
import {ImagePlusIcon, StarIcon} from "@/shared/assets/icons";
import {useAsync} from "@/shared/lib/hooks/useAsync";

import { ProductViewProps} from "../model/types";
import {TotalRating} from "./total-rating/total-rating";
import {ReviewsCountText} from "./reviews-count-text/reviews-count-text";
import {RatingItem} from "./rating-item/rating-item";
import {Button} from "@/shared/ui/button";
import {createProductWithRating} from "@/features/calculate-product-rating";
import {createGroupRatingProduct} from "@/features/calculate-product-rating/lib/createGroupRatingProduct";
import {Heading, Paragraph} from "@/shared/ui/typography";

export function ProductView({ product }: ProductViewProps) {
  const { isLoading: isLoadingReviewsList, data: reviewsList } = useAsync(() => getReviewsByProductId(product.id, { page: 1 }) as Promise<ReviewApi.ReviewsWithPagination>)
  const { isLoading: isLoadingListRatings, data: reviewAllRatingsList } = useAsync(() => getListRatingsByProductIds([product.id]))

  const productWithRating = useMemo(() => {
    if (!reviewAllRatingsList || !reviewAllRatingsList.length) {
      return createProductWithRating(product, []);
    }
    return createProductWithRating(product, reviewAllRatingsList)
  }, [reviewAllRatingsList, product])
  const groupCountRating = useMemo(() => {
    return createGroupRatingProduct(reviewAllRatingsList || [])
  }, [reviewAllRatingsList])

  const canRecommendedProduct = !!(reviewAllRatingsList && reviewAllRatingsList.length > 0);

  return (
    <Container>
      <Heading as="h1" className="mb-2">{product.name} - отзывы</Heading>
      <RecommendRate
        size="lg"
        animated={true}
        percent={productWithRating.totalRecommendedPercent}
        canRecommended={canRecommendedProduct}
        fallback={isLoadingListRatings}
        className="mb-3"
      />
      <div className="flex flex-col gap-8">
        <div className="flex gap-3">
          <div className="w-full sm:w-8/12 md:w-6/12 bg-neutral-100 rounded-2xl sm:rounded-3xl overflow-hidden p-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="w-full sm:w-4/12 h-26 sm:h-auto bg-neutral-500 flex justify-center items-center rounded-lg">
                <ImagePlusIcon size={52} />
              </div>
              <div className="w-full sm:w-8/12 flex flex-col gap-3">
                <div className="flex gap-3 items-center">
                  <StarIcon className="h-6 w-6 md:h-7 md:w-7 text-yellow-500"/>
                  <TotalRating rating={productWithRating.rating}/>
                  <ReviewsCountText countReviews={reviewAllRatingsList?.length || 0}/>
                </div>
                <div className="flex flex-col-reverse gap-1">
                  {Array.from({length: 5}).map((_, i) => (
                    <RatingItem
                      inc={i}
                      groupRating={groupCountRating}
                      totalReviews={reviewAllRatingsList?.length || 0}
                      key={i}
                    />
                  ))}
                </div>
                <Button responsive="sm-md">Написать отзыв</Button>
              </div>
            </div>
          </div>
        </div>
        <div className="">
          <Heading as="h2" className="mb-3">Отзывы ({reviewsList?.data.length || 0})</Heading>
          {!isLoadingReviewsList && !reviewsList?.data.length && (
            <Paragraph className="text-secondary" size="lg">Отзывы пока не найдены. Будьте первым, кто поделится своим мнением!</Paragraph>
          )}
          <div className="columns-2 sm:columns-3 gap-3 *:mb-3 relative">
            {isLoadingReviewsList ? Array.from({ length: 6 }).map((_, i) => (
              <ReviewCardSkeleton key={i} />
            )) : !!reviewsList?.data.length && reviewsList.data.map((review, index) => (
              <ReviewCard
                review={review}
                showProductName={false}
                key={review.id}
              />
            ))}
          </div>
        </div>
      </div>
    </Container>
  )
}