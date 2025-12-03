import { useState, useRef, useEffect } from "react";
import {SearchBar} from "@/entities/search";
import {SearchList} from "@/features/search";
import {SearchModalProps} from "./search-modal.props";
import gsap from "gsap";
import {useGSAP} from '@gsap/react';
import styles from './search-modal.module.css'
import {CloseIcon} from "@/shared/assets/icons";
import {useLockBodyScroll} from "@/shared/lib/hooks/useLockBodyScroll";
import {Heading} from "@/shared/ui/typography";

gsap.registerPlugin(useGSAP)

export function SearchModal({ onModalClose, defaultSearchResults }: SearchModalProps) {
  const [searchName, setSearchName] = useState<string | undefined>("");
  const wrapperModal = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useLockBodyScroll()

  useGSAP(() => {
    gsap.to([wrapperModal.current], {
      opacity: 1,
      duration: 0.2,
    })
  })

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(e.target as Node)
      ) {
        onModalClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={styles['modal-wrapper']} ref={wrapperModal}>
      <div
        ref={modalRef}
        className={styles['modal']}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className={styles.header}>
          <Heading as="h2" size="3xl" className="font-normal text-center mb-2">
            Поиск по запросу
          </Heading>
          <div className={styles['close-action-wrapper']} onClick={() => onModalClose()}>
            <CloseIcon className={styles['close-icon']} />
          </div>
        </div>
        <div className="mb-3">
          <div className="max-w-md mx-auto">
            <SearchBar
              name={searchName}
              onChange={(e) => setSearchName(e.currentTarget.value)}
              autoFocus
              fullWidth
            />
          </div>
        </div>
        <div className="w-full">
          <SearchList
            defaultList={defaultSearchResults}
            searchName={searchName}
            typedStatus={true}
          />
        </div>
      </div>
    </div>
  );
}