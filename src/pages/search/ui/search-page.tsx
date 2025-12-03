import {DynamicPageProps} from "@/shared/types/app";
import type {Metadata} from "next";
import {SearchView} from "./search-view";
import {getLatestApprovedReviews, getListRatingsByProductIds} from "@/entities/review";
import {getProductsByIds, ProductWithStats} from "@/entities/product";
import {createProductWithRating} from "@/features/calculate-product-rating";

export async function generateMetadata({ searchParams }: DynamicPageProps<never, never, { name?: string }>): Promise<Metadata> {
  const { name = '' } = await searchParams;
  const nameLowerCase = name.toLowerCase();
  const keywords = nameLowerCase.split(" ").join(", ")
  return {
    title: `Отзывы и цены на ${nameLowerCase}`,
    description: `Результаты поиска и честные отзывы на "${nameLowerCase}"`,
    keywords: `товары, отзывы, ${keywords}`,
  };
}

export async function SearchPage({ searchParams }: DynamicPageProps<never, never, { name?: string }>) {
  const { name } = await searchParams;

  let productsWithRatings: ProductWithStats[] = []
  try {
    const lastProductReviewsList = await getLatestApprovedReviews()
    const productIds = lastProductReviewsList.map((item) => item.productId)
    const reviewAllRatingsList = await getListRatingsByProductIds(productIds)
    const resultProducts = await getProductsByIds(productIds)
    productsWithRatings = resultProducts.map((product) => {
      const reviews = reviewAllRatingsList.filter((review) => product.id === review.productId);
      return createProductWithRating(product, reviews)
    });
  } catch (err) {
    console.error(err)
  }

  return <SearchView defaultList={productsWithRatings} name={name} />
}