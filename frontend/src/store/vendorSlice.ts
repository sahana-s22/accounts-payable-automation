import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Vendor {
  id: string;
  name: string;
  gstin?: string;
  status?: string;
}

interface VendorState {
  vendors: Vendor[];
}

const initialState: VendorState = {
  vendors: [],
};

const vendorSlice = createSlice({
  name: "vendors",
  initialState,
  reducers: {
    setVendors(state, action: PayloadAction<Vendor[]>) {
      state.vendors = action.payload;
    },
    addVendor(state, action: PayloadAction<Vendor>) {
      state.vendors.push(action.payload);
    },
  },
});

export const { setVendors, addVendor } = vendorSlice.actions;
export default vendorSlice.reducer;
