import React, {useEffect, useState} from 'react';
import styles from './camera.module.css'
import {useLockBodyScroll} from "@/shared/lib/hooks/useLockBodyScroll";
import {CloseIcon} from "@/shared/assets/icons";
import {CameraProps} from "@/features/scan-barcode/ui/camera/camera.props";
import {useZxing} from "react-zxing";
import {BARCODE_FORMATS} from "../../constants/barcode-formats";
import {MEDIA_CONSTRAINTS} from "../../constants/media-constraints";
import {Heading, Paragraph} from '@/shared/ui/typography';

export function Camera({ onCloseCamera }: CameraProps) {
  const [scanResult, setScanResult] = useState("");

  const { ref } = useZxing({
    constraints: MEDIA_CONSTRAINTS,
    timeBetweenDecodingAttempts: 500,
    onDecodeResult(result) {
      setScanResult(result.getText() + ' ' + BARCODE_FORMATS[result.getBarcodeFormat()]);
    },
  });

  useLockBodyScroll()

  useEffect(() => {
    console.log(scanResult)
  }, [scanResult]);

  return (
    <div className={styles.fixed}>
      <div className={styles.wrapper}>
        <div className={styles.header}>
          <Heading as="h3" className="text-center leading-tight">Сканирование штрих-кода</Heading>
          <div className={styles['close-action-wrapper']} onClick={onCloseCamera}>
            <CloseIcon className={styles['close-icon']} />
          </div>
        </div>
        <div className={styles.main}>
          <video ref={ref} className={styles.camera}></video>
          <div className={styles['scan-overlay']}>
            <div className={styles['scan-frame']}></div>
            <Paragraph className={styles['scan-hint']}>Наведите камеру на штрих-код</Paragraph>
          </div>
        </div>
      </div>
    </div>
  );
}
