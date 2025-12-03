import {User} from "@/entities/user/model/types";
import {StatusVariable} from "@/shared/types/status";

export enum BarcodeFormat {
  Code39 = "code_39",
  Code_93 = "code_93",
  Code_128 = "code_128",
  Itf = "itf",
  Codabar = "codabar",
  Ean8 = "ean_8",
  Ean13 = "ean_13",
  UpcA = "upc_a",
  UpcE = "upc_e",
}

export type StatusProductModeration = StatusVariable.Pending | StatusVariable.Approved | StatusVariable.Rejected | StatusVariable.Deleted

export interface Product {
  id: number
  name: string
  barcodeFormat: BarcodeFormat | null
  barcodeValue: string | null
  manufacturerId: number | null
  categoryId: number | null
  imageUrl: string | null
  createdAt: string
  updatedAt: string
}
export interface ProductWithStats extends Product {
  totalReviews?: number
  rating?: number
  totalRecommendedPercent?: number
}

export interface ProductModeration {
  id: number
  userId: number
  name: string
  barcodeFormat: BarcodeFormat | null
  barcodeValue: string | null
  imageUrl: string | null
  barcodeImageUrl: string | null
  status: StatusProductModeration
  rejectionReason: string | null
  createdAt: string
  updatedAt: string
  user?: Partial<User>
}