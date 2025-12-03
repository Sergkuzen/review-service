'use client'

import {useEffect, useState} from 'react'
import {SearchIcon, WaveIcon} from "@/shared/assets/icons";
import {Container} from "@/shared/ui/container";
import {getListRatingsByProductIds, ReviewCard} from "@/entities/review";
import {HomeViewProps} from "@/pages/home/model/types";
import {ScanBarcode} from "@/features/scan-barcode";
import {SearchModal} from "@/pages/home/ui/search-modal/search-modal";
import {SearchBar} from "@/entities/search";
import {createProductWithRating} from "@/features/calculate-product-rating";
import {getProductsByIds, ProductWithStats} from "@/entities/product";
import {Heading, Paragraph, Span} from '@/shared/ui/typography';

export function HomeView({ lastProductReviewsList }: HomeViewProps) {
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [defaultSearchResults, setDefaultSearchResults] = useState<ProductWithStats[]>([]);

  useEffect(() => {
    const fn = async () => {
      const productIds = lastProductReviewsList.map((item) => item.productId)
      try {
        const reviewAllRatingsList = await getListRatingsByProductIds(productIds)
        const resultProducts = await getProductsByIds(productIds)
        const productsWithRatings = resultProducts.map((product) => {
          const review = reviewAllRatingsList.filter((review) => product.id === review.productId);
          return createProductWithRating(product, review)
        });
        setDefaultSearchResults(productsWithRatings)
      } catch (err) {
        console.error(err)
      }
    }
    fn()
  }, []);

  return (
    <Container>
      <div className="flex flex-col items-center gap-3 mb-10">
        <div
          className="inline-flex items-center p-1 rounded-full border border-neutral-300 bg-neutral-100">
          <Span size="sm" className="px-2 font-semibold font-figtree text-neutral-800 leading-none text-center">
            Нужны отзывы?
          </Span>
          <div className="bg-primary-100 inline-flex items-center py-1 px-2 rounded-full gap-1">
            <SearchIcon className="w-5 h-5 md:w-6 md:h-6"/>
            <Span size="sm" className="text-primary font-semibold leading-none text-center">Вперед искать</Span>
          </div>
        </div>
        <div className="max-w-screen-sm flex flex-col gap-3">
          <Heading as="h1" size="4xl" className="font-normal text-center">
            Добро пожаловать в Trusty Rate!
          </Heading>
          <div className="flex justify-center">
            <WaveIcon className="w-[92px] md:w-[122px] h-auto"/>
          </div>
          <Paragraph className="font-normal text-center">
            Хотите узнать мнение людей? Просто введите название товара, услуги или чего угодно.
            Мы покажем вам реальные отзывы и оценки, чтобы вы могли сделать лучший выбор.
          </Paragraph>
        </div>
        <SearchBar onFocus={() => setSearchModalOpen(true)} />
        {searchModalOpen && (
          <SearchModal
            defaultSearchResults={defaultSearchResults}
            onModalClose={() => setSearchModalOpen(false)}
          />
        )}
        <ScanBarcode />
      </div>
      <div className="flex flex-col items-center gap-3">
        <div className="max-w-screen-sm text-center">
          <Heading as="h2" size="3xl" className="font-normal mb-2">Последние отзывы</Heading>
          <Paragraph>
            Реальные мнения. Честные оценки. Умные решения начинаются здесь.
          </Paragraph>
        </div>
        <div className="columns-2 sm:columns-3 gap-3 *:mb-3 relative">
          {lastProductReviewsList && lastProductReviewsList.map((review, index) => (
            <ReviewCard review={review} key={review.id} />
          ))}
        </div>
      </div>
    </Container>
  )
}