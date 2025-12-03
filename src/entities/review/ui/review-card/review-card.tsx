import {ReviewCardProps} from "./review-card.props";
import {memo} from "react";
import Link from "next/link";
import {getProductReviewsPath} from "@/shared/router";
import {formatDate} from "@/shared/utils/date";
import {StarIcon, StarFilledIcon} from "@/shared/assets/icons";
import {Heading, Paragraph, Span} from "@/shared/ui/typography";
import {Card} from "@/shared/ui/card";

export const ReviewCard = memo<ReviewCardProps>(function ReviewCard({ review, showProductName = true }) {
  const rating = Array.from({ length: 5 }).map((_, i) => {
    if (i < review.rating) {
      return <StarIcon className="w-4 md:w-5 text-yellow-500" key={i} />;
    }
    return <StarFilledIcon className="w-4 md:w-5" key={i} />;
  })

  return (
    <Card>
      <div className="flex flex-col h-full justify-between gap-6">
        {showProductName && (
          <Link
            href={getProductReviewsPath(review.product.id)}
            className="font-medium text-sm md:text-base"
          >{review.product.name}</Link>
        )}
        <div className="flex gap-2 flex-col justify-center">
          <div className="flex flex-row gap-1 leading-none">
            {rating}
          </div>
          {!!review.text && <Paragraph className="text-dark">{review.text}</Paragraph>}
        </div>
        <div className="flex flex-wrap justify-between gap-1 items-center">
          <Heading as="h6">{review.user.name}</Heading>
          <Span className="text-neutral-700" size="sm">{formatDate(review.createdAt)}</Span>
        </div>
      </div>
    </Card>
  )
})