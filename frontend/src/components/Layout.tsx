import { Box, Grid } from "@mui/material";
import type { ReactNode } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <Box>
      <Navbar />
      <Grid container spacing={3}>
        <Grid item xs={12} xl={3}>
          <Sidebar />
        </Grid>
        <Grid item xs={12} xl={9}>
          {children}
        </Grid>
      </Grid>
    </Box>
  );
}
