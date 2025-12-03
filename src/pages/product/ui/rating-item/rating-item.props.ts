import {GroupCountRating} from "../../model/types";

export interface RatingItemProps {
  inc: number;
  groupRating: Partial<GroupCountRating>;
  totalReviews: number;
}