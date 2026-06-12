import { Request, Response } from "express";
import { extractInvoiceData } from "../services/ocrService";

export async function extractOcr(req: Request, res: Response) {
  if (!req.file) {
    return res.status(400).json({ message: "Invoice file is required" });
  }

  const result = await extractInvoiceData(req.file.path);
  res.json(result);
}
