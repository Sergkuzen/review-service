import {ProductWithStats} from "@/entities/product";

export interface SearchListProps {
  searchName: string | undefined;
  typedStatus: boolean;
  defaultList: ProductWithStats[];
}