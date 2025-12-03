import {ReviewsCountTextProps} from "./reviews-count-text.props";
import {Span} from "@/shared/ui/typography";
import {useCountUp} from "use-count-up";

export function ReviewsCountText({ countReviews }: ReviewsCountTextProps) {
  const { value } = useCountUp({
    isCounting: true,
    start: 0,
    end: countReviews,
    duration: 1,
    easing: "linear"
  });

  return <Span size="sm"
               className="self-end text-secondary leading-relaxed md:leading-normal">Отзывов:&nbsp;{value}</Span>
}