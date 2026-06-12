import { Router } from "express";
import { authenticate } from "../middleware/auth";
import { approveInvoice, rejectInvoice } from "../controllers/approvalController";

const router = Router();

router.post("/approve", authenticate, approveInvoice);
router.post("/reject", authenticate, rejectInvoice);

export default router;
