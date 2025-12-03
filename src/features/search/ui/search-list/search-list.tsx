import {memo} from "react";
import {SearchListProps} from "./search-list.props";
import {ProductCard, ProductCardSkeleton} from "@/entities/product";
import {useDebounce} from "@/shared/lib/hooks/useDebounce";
import {useSearchResult} from "../../lib/useSearchResult";
import {Paragraph} from "@/shared/ui/typography";

export const SearchList = memo<SearchListProps>(function SearchList({ searchName, typedStatus, defaultList }) {
  const debounceSearchName = useDebounce(searchName || '', 300);
  const {searchResult} = useSearchResult(debounceSearchName)
  const visibleSearchResult = searchResult && typedStatus;
  const isStale = searchName !== debounceSearchName

  return (
    <div className="flex flex-col gap-4">
      {searchName ? (
        <>
          {!visibleSearchResult && Array.from({length: 3}).map((_, i) => (
            <ProductCardSkeleton key={i}/>
          ))}
          {visibleSearchResult && (
            searchResult?.length ? searchResult.map((product) => (
              <ProductCard product={product} key={product.id} inactive={isStale} />
            )) : (
              <Paragraph size="lg" className="text-center text-danger">Ничего не найдено</Paragraph>
            )
          )}
        </>
      ) : (
        <>
          {!defaultList.length && (
            <Paragraph size="lg" className="text-center text-primary">Введите запрос для поиска отзывов</Paragraph>
          )}
          {defaultList.length && defaultList.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </>
      )}
    </div>
  )
})