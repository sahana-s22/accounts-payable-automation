import { Router } from "express";
import { authenticate } from "../middleware/auth";
import { createPayment, getPayments } from "../controllers/paymentController";

const router = Router();

router.get("/", authenticate, getPayments);
router.post("/", authenticate, createPayment);

export default router;
