import Tesseract from "tesseract.js";

export async function extractInvoiceData(filePath: string) {
  const result = await Tesseract.recognize(filePath, "eng", { logger: () => null });
  const text = result.data.text;

  return {
    vendor: "Unknown Vendor",
    invoiceNumber: "UNKNOWN",
    date: new Date().toISOString().slice(0, 10),
    total: 0,
    gst: 0,
    text,
    raw: result.data,
  };
}
