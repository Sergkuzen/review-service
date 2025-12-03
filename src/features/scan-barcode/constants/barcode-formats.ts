import {BarcodeFormat} from "@zxing/library";

export const BARCODE_FORMATS = {
  [BarcodeFormat.CODABAR]: "codabar",
  [BarcodeFormat.CODE_128]: "code_128",
  [BarcodeFormat.CODE_39]: "code_39",
  [BarcodeFormat.CODE_93]: "code_93",
  [BarcodeFormat.DATA_MATRIX]: "data_matrix",
  [BarcodeFormat.EAN_13]: "ean_13",
  [BarcodeFormat.EAN_8]: "ean_8",
  [BarcodeFormat.ITF]: "itf",
  [BarcodeFormat.MAXICODE]: "maxicode",
  [BarcodeFormat.PDF_417]: "pdf_417",
  [BarcodeFormat.QR_CODE]: "qr_code",
  [BarcodeFormat.RSS_14]: "rss_14",
  [BarcodeFormat.RSS_EXPANDED]: "rss_expanded",
  [BarcodeFormat.UPC_A]: "upc_a",
  [BarcodeFormat.UPC_E]: "upc_e",
  [BarcodeFormat.UPC_EAN_EXTENSION]: "upc_ean_extension",
  [BarcodeFormat.AZTEC]: "aztec",
} as const;