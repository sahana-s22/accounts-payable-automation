import { Request, Response } from "express";
import prisma from "../lib/prisma";

export async function approveInvoice(req: Request, res: Response) {
  const { invoiceId, comments } = req.body;
  const approval = await prisma.approval.create({
    data: {
      invoiceId,
      approverId: req.user.userId,
      status: "APPROVED",
      comments,
      approvedAt: new Date(),
    },
  });

  await prisma.invoice.update({ where: { id: invoiceId }, data: { status: "APPROVED" } });

  res.status(201).json(approval);
}

export async function rejectInvoice(req: Request, res: Response) {
  const { invoiceId, comments } = req.body;
  const approval = await prisma.approval.create({
    data: {
      invoiceId,
      approverId: req.user.userId,
      status: "REJECTED",
      comments,
      approvedAt: new Date(),
    },
  });

  await prisma.invoice.update({ where: { id: invoiceId }, data: { status: "REJECTED" } });

  res.status(201).json(approval);
}
