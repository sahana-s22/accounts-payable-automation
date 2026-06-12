export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface InvoiceLineItem {
  id?: string;
  product: string;
  description?: string;
  hsn?: string;
  quantity: number;
  rate: number;
  amount: number;
}

export interface InvoiceRecord {
  id?: string;
  invoiceNumber: string;
  vendorId: string;
  invoiceDate: string;
  amount: number;
  gst?: number;
  cgst?: number;
  sgst?: number;
  igst?: number;
  status?: string;
  lineItems?: InvoiceLineItem[];
}
