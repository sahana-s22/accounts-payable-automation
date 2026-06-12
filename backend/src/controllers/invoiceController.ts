import { Request, Response } from "express";
import prisma from "../lib/prisma";

export async function getInvoices(req: Request, res: Response) {
  const invoices = await prisma.invoice.findMany({ include: { vendor: true, lineItems: true } });
  res.json(invoices);
}

export async function getInvoice(req: Request, res: Response) {
  const { id } = req.params;
  const invoice = await prisma.invoice.findUnique({
    where: { id },
    include: { vendor: true, lineItems: true, approvals: true, payments: true },
  });

  if (!invoice) {
    return res.status(404).json({ message: "Invoice not found" });
  }

  res.json(invoice);
}

export async function createInvoice(req: Request, res: Response) {
  const { invoiceNumber, vendorId, invoiceDate, amount, gst, cgst, sgst, igst, lineItems } = req.body;
  const fileUrl = req.file ? `/uploads/${req.file.filename}` : undefined;

  const existing = await prisma.invoice.findUnique({ where: { invoiceNumber } });
  if (existing) {
    return res.status(409).json({ message: "Invoice already exists" });
  }

  const invoice = await prisma.invoice.create({
    data: {
      invoiceNumber,
      vendorId,
      invoiceDate: new Date(invoiceDate),
      amount: Number(amount),
      gst: gst ? Number(gst) : undefined,
      cgst: cgst ? Number(cgst) : undefined,
      sgst: sgst ? Number(sgst) : undefined,
      igst: igst ? Number(igst) : undefined,
      status: "PENDING",
      fileUrl,
      createdById: req.user?.userId,
      lineItems: {
        create: (lineItems || []).map((item: any) => ({
          product: item.product,
          description: item.description,
          hsn: item.hsn,
          quantity: Number(item.quantity),
          rate: Number(item.rate),
          amount: Number(item.amount),
        })),
      },
    },
  });

  res.status(201).json(invoice);
}

export async function deleteInvoice(req: Request, res: Response) {
  const { id } = req.params;
  await prisma.invoice.delete({ where: { id } });
  res.status(204).send();
}
