'use client'

import {Container} from "@/shared/ui/container";
import styles from './header.module.css'
import {Button} from "@/shared/ui/button";
import {FaTelegramPlane} from "react-icons/fa";
import {MdRateReview} from "react-icons/md";
import {Navigation} from "@/features/navigation/ui/navigation";

import gsap from "gsap";
import {useGSAP} from '@gsap/react';
import {useRef} from "react";
import Link from "next/link";
import {routes} from "@/shared/router";
import {Heading} from "@/shared/ui/typography";

gsap.registerPlugin(useGSAP)

export function Header() {
  const headerEl = useRef<HTMLDivElement | null>(null);

  useGSAP((context, contextSafe) => {
    if (!contextSafe) return;
    const onScrollWindow = contextSafe((e: Event) => {
      const scrollY = window.scrollY
      if (scrollY >= 10) {
        gsap.to(headerEl.current, {
          boxShadow: '0px 2px 8px 0px rgba(0, 0, 0, 0.2)',
          duration: 0.3 // можно добавить плавность
        });
      } else {
        gsap.to(headerEl.current, {
          boxShadow: 'none',
          duration: 0.3
        });
      }
    });
    window.addEventListener('scroll', onScrollWindow);
    return () => window.removeEventListener('scroll', onScrollWindow)
  })

  return (
    <header className={styles.header} ref={headerEl}>
      <Container className={styles.container}>
        <Link href={routes.guest.home} className={styles['logo-wrapper']}>
          <MdRateReview className="text-primary w-10 h-10 md:w-12 md:h-12" />
          <Heading as="h4">Проект</Heading>
        </Link>
        <div className={styles['nav-wrapper']}>
          <Navigation />
        </div>
        <div className={styles['button-wrapper']}>
          <Button variant="outline" responsive="sm-md" size="md" className="!px-4 !hidden sm:!inline-flex">
            <FaTelegramPlane className="w-4 h-4 md:w-5 md:h-5" />
          </Button>
          <Button color="primary" responsive="sm-md" size="md" className="!py-2">Вход</Button>
        </div>
      </Container>
    </header>
  )
}