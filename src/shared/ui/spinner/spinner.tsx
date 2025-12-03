'use client'

import {useGSAP} from "@gsap/react";
import gsap from 'gsap';
import {useRef} from "react";
import { CgSpinner } from "react-icons/cg";
import {SpinnerProps} from "@/shared/ui/spinner/spinner.props";

gsap.registerPlugin(useGSAP);

export function Spinner({ size = 'md' }: SpinnerProps) {
    const el = useRef(null);
    useGSAP(() => {
        gsap.to(el.current, { rotation: 360, repeat: -1, ease: 'linear', duration: 1 })
    })

    const sizeVariants: Record<NonNullable<SpinnerProps['size']>, number> = {
        sm: 22,
        md: 26,
        lg: 30
    }

    return (
        <div ref={el}>
            <CgSpinner size={sizeVariants[size]}/>
        </div>
    )
}