import {ProductWithStats} from "@/entities/product";

export interface SearchViewProps {
  name?: string;
  defaultList: ProductWithStats[];
}