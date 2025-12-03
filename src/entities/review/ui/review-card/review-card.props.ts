import {Review} from "@/entities/review/model/types";

export interface ReviewCardProps {
  review: Review;
  showProductName?: boolean;
}