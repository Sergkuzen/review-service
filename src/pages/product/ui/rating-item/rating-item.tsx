import {RatingItemProps} from "./rating-item.props";
import {memo, useMemo, useRef} from "react";
import {setNumberFloor} from "@/shared/utils/number";
import {useGSAP} from "@gsap/react";
import gsap from "gsap";
import {PopUp} from "@/shared/ui/pop-up";
import {StarIcon} from "@/shared/assets/icons";

gsap.registerPlugin(useGSAP)

export const RatingItem = memo<RatingItemProps>(function ({ inc, groupRating, totalReviews }) {
  const starsLength = inc + 1 as keyof typeof groupRating;
  const width = useMemo(() => {
    if (!groupRating[starsLength] || totalReviews == 0) return 0;
    const result = groupRating[starsLength] / totalReviews
    return setNumberFloor(result * 100)
  }, [groupRating, totalReviews])

  const progress = useRef(null)
  useGSAP(() => {
    if (!progress.current || width == 0) return;
    gsap.set(progress.current, { width: '0%' })
    gsap.to(progress.current, {
      width: width + '%',
      duration: 1,
      ease: 'power2.out',
      overwrite: 'auto'
    })
  }, [width])

  return (
    <div className="flex gap-3 items-center">
      <div className="flex gap-1 justify-end w-[76px] md:w-[96px]">
        {Array.from({length: starsLength}).map((_, i) => (
          <StarIcon key={i} className="h-3 w-3 md:h-4 md:w-4"/>
        ))}
      </div>
      <PopUp label={(groupRating[starsLength] || 0) + ' отзывов'} classNameWrapper="flex-1">
        <div className="flex-1 relative hover:opacity-50">
          <div className="bg-neutral-500 h-1 rounded-sm"></div>
          <div className="absolute bg-neutral-700 h-1 top-0 rounded-sm" ref={progress}></div>
        </div>
      </PopUp>
    </div>
  )
})
