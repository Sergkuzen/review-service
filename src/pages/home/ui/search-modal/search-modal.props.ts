import {ProductWithStats} from "@/entities/product";

export interface SearchModalProps {
  onModalClose: () => void;
  defaultSearchResults: ProductWithStats[];
}
