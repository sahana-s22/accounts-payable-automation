import { Request, Response } from "express";
import prisma from "../lib/prisma";

export async function getVendors(req: Request, res: Response) {
  const vendors = await prisma.vendor.findMany();
  res.json(vendors);
}

export async function getVendor(req: Request, res: Response) {
  const { id } = req.params;
  const vendor = await prisma.vendor.findUnique({ where: { id } });

  if (!vendor) {
    return res.status(404).json({ message: "Vendor not found" });
  }

  res.json(vendor);
}

export async function createVendor(req: Request, res: Response) {
  const { name, gstin, pan, bankAccount, ifsc, address, status } = req.body;

  const vendor = await prisma.vendor.create({
    data: { name, gstin, pan, bankAccount, ifsc, address, status: status || "ACTIVE" },
  });

  res.status(201).json(vendor);
}

export async function updateVendor(req: Request, res: Response) {
  const { id } = req.params;
  const { name, gstin, pan, bankAccount, ifsc, address, status } = req.body;

  const vendor = await prisma.vendor.update({
    where: { id },
    data: { name, gstin, pan, bankAccount, ifsc, address, status },
  });

  res.json(vendor);
}

export async function deleteVendor(req: Request, res: Response) {
  const { id } = req.params;
  await prisma.vendor.delete({ where: { id } });
  res.status(204).send();
}
