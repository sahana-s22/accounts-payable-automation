import { Router } from "express";
import multer from "multer";
import { createInvoice, deleteInvoice, getInvoice, getInvoices } from "../controllers/invoiceController";
import { authenticate } from "../middleware/auth";

const router = Router();
const upload = multer({ dest: "uploads/" });

router.get("/", authenticate, getInvoices);
router.get("/:id", authenticate, getInvoice);
router.post("/upload", authenticate, upload.single("invoice"), createInvoice);
router.delete("/:id", authenticate, deleteInvoice);

export default router;
