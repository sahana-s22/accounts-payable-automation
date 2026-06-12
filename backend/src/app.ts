import express from "express";
import cors from "cors";
import "express-async-errors";
import authRoutes from "./routes/auth";
import invoiceRoutes from "./routes/invoices";
import vendorRoutes from "./routes/vendors";
import approvalRoutes from "./routes/approvals";
import paymentRoutes from "./routes/payments";
import reportRoutes from "./routes/reports";
import ocrRoutes from "./routes/ocr";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/vendors", vendorRoutes);
app.use("/api/approvals", approvalRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/ocr", ocrRoutes);

app.use(errorHandler);

export default app;
