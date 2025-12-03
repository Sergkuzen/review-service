import {ProductCardProps} from "./product-card.props";
import {LinkButton} from "@/shared/ui/button";
import {getProductReviewsPath} from "@/shared/router";
import {memo} from "react";
import {Badge} from "@/shared/ui/badge";
import {MessageFilledIcon, StarIcon} from "@/shared/assets/icons";
import {RecommendRate} from "@/shared/ui/recommend-rate";
import clsx from "clsx";
import {Heading, Span} from "@/shared/ui/typography";

export const ProductCard = memo<ProductCardProps>(function ProductCard({ product, inactive = false }) {
  const canRecommended = !!(product.totalReviews && product.totalReviews > 0);
  return (
    <div className={clsx(
      'rounded-2xl sm:rounded-3xl bg-neutral-100 overflow-hidden w-full',
      {["pointer-events-none opacity-50"]: inactive}
    )}>
      <div className="p-4 md:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-3 justify-between">
        <div className="flex flex-col gap-1 sm:gap-2 lg:gap-3 grow">
          <div className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3">
            <Heading as="h3">{product.name}</Heading>
            <div className="flex flex-row items-center gap-2">
              <Badge>
                <MessageFilledIcon className="w-4 h-4 md:w-5 md:h-5 text-neutral-700" />
                <Span className="px-2">{product.totalReviews || 0}</Span>
              </Badge>
              <Badge>
                <StarIcon size={20} className="w-4 h-4 md:w-5 md:h-5 text-yellow-500" />
                <Span className="px-2">{product.rating || 0}</Span>
              </Badge>
            </div>
          </div>
          <RecommendRate percent={product.totalRecommendedPercent || 0} canRecommended={canRecommended} />
        </div>
        <div className="shrink-0">
          <LinkButton href={getProductReviewsPath(product.id)} variant="outline">Перейти</LinkButton>
        </div>
      </div>
    </div>
  )
})
