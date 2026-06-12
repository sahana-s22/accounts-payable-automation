import { Box, Button, Card, CardContent, Typography } from "@mui/material";
import Layout from "../components/Layout";

export default function Vendors() {
  return (
    <Layout>
      <Box className="space-y-6">
        <Box className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <Typography variant="h4">Vendors</Typography>
          <Button variant="contained">Add Vendor</Button>
        </Box>
        <Card className="border border-slate-200">
          <CardContent>
            <Typography variant="subtitle1">Vendor management is ready for CRUD operations.</Typography>
            <Typography color="text.secondary" className="mt-2">
              Connect to `/api/vendors` for vendor creation, editing, validation, and document tracking.
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Layout>
  );
}
