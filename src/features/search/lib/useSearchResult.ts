import {useEffect, useState} from "react";
import {ProductWithStats, searchProducts} from "@/entities/product";
import {getListRatingsByProductIds} from "@/entities/review";
import {createProductWithRating} from "@/features/calculate-product-rating";

export function useSearchResult(searchName?: string) {
  const [searchResult, setSearchResult] = useState<ProductWithStats[]>();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!searchName) {
      setSearchResult(undefined);
      return;
    }
    const fn = async () => {
      setIsLoading(true)
      try {
        const resultProducts = await searchProducts({ name: searchName }, 0)
        if (resultProducts.length) {
          const productIds = resultProducts.map((item) => item.id)
          const reviewAllRatingsList = await getListRatingsByProductIds(productIds)
          const productsWithRatings = resultProducts.map((product) => {
            const reviews = reviewAllRatingsList.filter((review) => product.id === review.productId);
            return createProductWithRating(product, reviews)
          });
          setSearchResult(productsWithRatings)
        } else {
          setSearchResult([]);
        }
      } catch (err) {
        console.error(err)
        setSearchResult([]);
      } finally {
        setIsLoading(false);
      }
    }
    fn()
  }, [searchName]);

  return {searchResult, isLoading}
}