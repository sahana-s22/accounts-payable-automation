import { Request, Response } from "express";
import prisma from "../lib/prisma";

export async function getInvoiceReport(req: Request, res: Response) {
  const invoices = await prisma.invoice.findMany({ include: { vendor: true, payments: true } });
  res.json({ total: invoices.length, invoices });
}

export async function getGstReport(req: Request, res: Response) {
  const invoices = await prisma.invoice.findMany({ where: { status: { not: "DRAFT" } } });
  const gstSummary = invoices.reduce(
    (acc, invoice) => {
      acc.total += invoice.amount;
      acc.gst += invoice.gst ?? 0;
      acc.cgst += invoice.cgst ?? 0;
      acc.sgst += invoice.sgst ?? 0;
      acc.igst += invoice.igst ?? 0;
      return acc;
    },
    { total: 0, gst: 0, cgst: 0, sgst: 0, igst: 0 }
  );

  res.json(gstSummary);
}

export async function getAuditReport(req: Request, res: Response) {
  const logs = await prisma.auditLog.findMany({ orderBy: { createdAt: "desc" } });
  res.json({ logs });
}
