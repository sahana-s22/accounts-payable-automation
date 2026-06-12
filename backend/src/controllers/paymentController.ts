import { Request, Response } from "express";
import prisma from "../lib/prisma";

export async function getPayments(req: Request, res: Response) {
  const payments = await prisma.payment.findMany({ include: { invoice: true } });
  res.json(payments);
}

export async function createPayment(req: Request, res: Response) {
  const { invoiceId, utr, amount, bank } = req.body;
  const payment = await prisma.payment.create({
    data: {
      invoiceId,
      utr,
      amount: Number(amount),
      bank,
      status: "PENDING",
    },
  });

  await prisma.invoice.update({ where: { id: invoiceId }, data: { status: "PAID" } });

  res.status(201).json(payment);
}
