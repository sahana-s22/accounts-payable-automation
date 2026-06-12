import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <AppBar position="static" color="transparent" elevation={0} className="mb-6">
      <Toolbar className="flex justify-between">
        <Box>
          <Typography variant="h6" component="div" color="primary">
            AP Automation
          </Typography>
        </Box>
        <Button color="primary" variant="outlined" onClick={() => navigate("/login")}>Logout</Button>
      </Toolbar>
    </AppBar>
  );
}
