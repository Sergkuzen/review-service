import {MouseEvent, useState} from 'react'

import {ScanBarcodeProps} from "./scan-barcode.props";
import {useDeviceCheck} from "../lib/useDeviceCheck";
import {useRef} from "react";
import {useGSAP} from "@gsap/react";
import gsap from "gsap";
import {Button} from "@/shared/ui/button";
import {BarcodeIcon} from "@/shared/assets/icons";
import {createPortal} from "react-dom";

import {Camera} from "./camera";
import {Heading, Span} from '@/shared/ui/typography';

gsap.registerPlugin(useGSAP)

export function ScanBarcode({}: ScanBarcodeProps) {
  const isMobile = useDeviceCheck()
  const [toggleCameraOpen, setToggleCameraOpen] = useState(false);

  const wrapper = useRef<HTMLDivElement | null>(null);
  useGSAP(() => {
    if (isMobile && !toggleCameraOpen && wrapper.current) {
      const el = wrapper.current
      gsap.fromTo(
        el,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out"
        }
      )
    }
  }, [isMobile, toggleCameraOpen])

  const handleClickToBarcode = (e: MouseEvent<HTMLDivElement>) => {
    setToggleCameraOpen(true)
  }

  if (!isMobile) return null;

  if (toggleCameraOpen) {
    return createPortal(
      <Camera
        onCloseCamera={() => setToggleCameraOpen(false)}
      />,
      document.body
    )
  }

  return (
    <div className="opacity-0" ref={wrapper}>
      <Heading as="h5" className="font-normal text-center mb-3">или</Heading>
      <div className="flex flex-col gap-1 items-center">
        <Button as="div" responsive="sm-md" size="md" variant="outline" onClick={handleClickToBarcode}>
          <BarcodeIcon className="text-primary-600 w-8 h-8 md:w-10 md:h-10"/>
        </Button>
        <Span size="sm" className="text-center leading-none">отсканировать<br/>штрих-код</Span>
      </div>
    </div>
  )
}