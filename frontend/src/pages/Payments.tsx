import { Box, Card, CardContent, Typography } from "@mui/material";
import Layout from "../components/Layout";

export default function Payments() {
  return (
    <Layout>
      <Box className="space-y-6">
        <Typography variant="h4">Payments</Typography>
        <Card className="border border-slate-200">
          <CardContent>
            <Typography variant="subtitle1">Payment requests and UTR tracking are prepared.</Typography>
            <Typography color="text.secondary" className="mt-2">
              When connected, this page will show payment status, bank details, and success/failure reconciliation.
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Layout>
  );
}
