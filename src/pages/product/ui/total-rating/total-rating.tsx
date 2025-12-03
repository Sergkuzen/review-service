import {TotalRatingProps} from "./total-rating.props";
import {Heading} from "@/shared/ui/typography";
import {useCountUp} from "use-count-up";

export function TotalRating({ rating }: TotalRatingProps) {
  const { value } = useCountUp({
    isCounting: true,
    start: 0,
    end: rating,
    duration: 1,
    easing: "linear",
    decimalPlaces: 1
  });

  return <Heading as="h2">{value}</Heading>
}