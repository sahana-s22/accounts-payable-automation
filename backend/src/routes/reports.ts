import { Router } from "express";
import { authenticate } from "../middleware/auth";
import { getAuditReport, getGstReport, getInvoiceReport } from "../controllers/reportController";

const router = Router();

router.get("/invoice", authenticate, getInvoiceReport);
router.get("/gst", authenticate, getGstReport);
router.get("/audit", authenticate, getAuditReport);

export default router;
