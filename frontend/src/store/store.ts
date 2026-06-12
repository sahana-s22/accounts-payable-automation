import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import invoiceReducer from "./invoiceSlice";
import vendorReducer from "./vendorSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    invoices: invoiceReducer,
    vendors: vendorReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
