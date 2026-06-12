import { Box, Card, CardContent, Typography } from "@mui/material";
import Layout from "../components/Layout";

export default function Reports() {
  return (
    <Layout>
      <Box className="space-y-6">
        <Typography variant="h4">Reports</Typography>
        <Card className="border border-slate-200">
          <CardContent>
            <Typography variant="subtitle1">Report dashboards are ready for GST, audit, and invoice analytics.</Typography>
            <Typography color="text.secondary" className="mt-2">
              A connected backend will power exports and filters for audit logs, GST summaries, and invoice aging.
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Layout>
  );
}
