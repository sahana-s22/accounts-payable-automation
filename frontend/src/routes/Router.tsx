import { Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import Invoices from "../pages/Invoices";
import Vendors from "../pages/Vendors";
import Payments from "../pages/Payments";
import Reports from "../pages/Reports";
import Approvals from "../pages/Approvals";
import Admin from "../pages/Admin";
import Login from "../pages/Login";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/invoices" element={<Invoices />} />
      <Route path="/vendors" element={<Vendors />} />
      <Route path="/payments" element={<Payments />} />
      <Route path="/approvals" element={<Approvals />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
