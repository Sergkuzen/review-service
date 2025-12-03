import {ProductWithStats} from "../../model/types";

export interface ProductCardProps {
  product: ProductWithStats;
  inactive?: boolean;
}