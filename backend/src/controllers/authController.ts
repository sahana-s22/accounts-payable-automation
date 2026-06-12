import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../lib/prisma";

const jwtSecret = process.env.JWT_SECRET || "secret-key";

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const token = jwt.sign({ userId: user.id, role: user.role }, jwtSecret, {
    expiresIn: "8h",
  });

  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
}

export async function register(req: Request, res: Response) {
  const { name, email, password, role, department } = req.body;
  const existing = await prisma.user.findUnique({ where: { email } });

  if (existing) {
    return res.status(409).json({ message: "Email already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await prisma.user.create({
    data: { name, email, password: hashedPassword, role, department },
  });

  const token = jwt.sign({ userId: user.id, role: user.role }, jwtSecret, {
    expiresIn: "8h",
  });

  res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
}
