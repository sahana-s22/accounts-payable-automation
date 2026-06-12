import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { InvoiceRecord } from "../types";

interface InvoiceState {
  invoices: InvoiceRecord[];
}

const initialState: InvoiceState = {
  invoices: [],
};

const invoiceSlice = createSlice({
  name: "invoices",
  initialState,
  reducers: {
    setInvoices(state, action: PayloadAction<InvoiceRecord[]>) {
      state.invoices = action.payload;
    },
    addInvoice(state, action: PayloadAction<InvoiceRecord>) {
      state.invoices.push(action.payload);
    },
  },
});

export const { setInvoices, addInvoice } = invoiceSlice.actions;
export default invoiceSlice.reducer;
