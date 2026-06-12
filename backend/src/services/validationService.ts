export function validateInvoicePayload(payload: any) {
  const errors: string[] = [];
  if (!payload.invoiceNumber) errors.push("Invoice number is required");
  if (!payload.vendorId) errors.push("Vendor ID is required");
  if (!payload.invoiceDate) errors.push("Invoice date is required");
  if (!payload.amount || Number(payload.amount) <= 0) errors.push("Invoice amount must be greater than 0");

  return errors;
}
