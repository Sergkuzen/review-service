import {Product} from "@/entities/product/model/types";

export interface ProductViewProps {
  product: Product
}

export type GroupCountRating = Record<1 | 2 | 3 | 4 | 5, number>;

export interface StatValues {
  totalRating: number;
  totalRecommendedPercent: number;
  groupCountRating: Partial<GroupCountRating>;
}
