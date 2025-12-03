import {User} from "@/entities/user/model/types";
import {Product} from "@/entities/product/model/types";
import {StatusVariable} from "@/shared/types/status";

export interface GetReviewsParams {
  page?: number;
  perPage?: number;
  orderByColumn?: 'asc' | 'desc';
  orderByDirection?: string;
  limit?: string | number;
}

export type StatusReview = StatusVariable

export interface Review {
  id: number;
  productId: number;
  // userId: number;
  rating: number;
  text: string | null;
  // price: string | null;
  likes: number;
  // status: StatusReview;
  // rejectionReason: string | null;
  // bonusCredited: boolean | null;
  createdAt: string;
  // updatedAt: string;
  // productMissingFields: Record<string, any> | null;
  user: Pick<User, 'name'>;
  product: Pick<Product, 'id' | 'name'>;
}

export interface ReviewsResponse {
  data: Review[];
  total: number;
}