import { Router } from "express";
import multer from "multer";
import { authenticate } from "../middleware/auth";
import { extractOcr } from "../controllers/ocrController";

const router = Router();
const upload = multer({ dest: "uploads/" });

router.post("/extract", authenticate, upload.single("invoice"), extractOcr);

export default router;
