import { List, ListItemButton, ListItemText, Paper, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const navigation = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Invoices", path: "/invoices" },
  { label: "Vendors", path: "/vendors" },
  { label: "Approvals", path: "/approvals" },
  { label: "Payments", path: "/payments" },
  { label: "Reports", path: "/reports" },
  { label: "Admin", path: "/admin" },
];

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <Paper className="w-full xl:w-72 p-4 bg-white/90 shadow-sm">
      <Typography variant="subtitle1" gutterBottom>
        Navigation
      </Typography>
      <List>
        {navigation.map((item) => (
          <ListItemButton key={item.path} onClick={() => navigate(item.path)}>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </Paper>
  );
}
