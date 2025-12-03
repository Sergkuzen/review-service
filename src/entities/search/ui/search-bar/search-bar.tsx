import {SearchBarProps} from "./search-bar.props";
import {SearchIcon} from "@/shared/assets/icons";
import {Input} from "@/shared/ui/input";
import {useEffect, useRef} from "react";
import Typed from "typed.js";
import {shuffleArray} from "@/shared/utils/array";
import {SUGGESTIONS_LIST} from "../../constants/suggestions";

export function SearchBar(props: SearchBarProps) {
  const {
    name,
    changeTypedStatus,
    onFocus,
    onChange,
    autoFocus,
    fullWidth
  } = props

  const searchInput = useRef<HTMLInputElement>(null);
  useEffect(() => {
    let typed: Typed;
    if (name && changeTypedStatus) {
      typed = new Typed(searchInput.current, {
        strings: [name],
        typeSpeed: 50,
        onComplete: () => changeTypedStatus(true),
      });
    } else {
      const el = searchInput.current!
      el.placeholder = ''
      const suggestions = [...SUGGESTIONS_LIST];
      typed = new Typed(searchInput.current, {
        strings: shuffleArray(suggestions),
        typeSpeed: 50,
        loop: true,
        attr: 'placeholder',
        showCursor: false,
      });
    }
    return () => typed.destroy();
  }, [name]);

  return (
    <Input
      icon={<SearchIcon className="ml-3 w-6 h-6 md:w-7 md:h-7" />}
      placeholder="Введите название товара"
      name="search_name"
      size="md"
      autoComplete="off"
      responsive="sm-md"
      ref={searchInput}
      onChange={onChange}
      onFocus={onFocus}
      autoFocus={autoFocus}
      fullWidth={fullWidth}
    />
  )
}