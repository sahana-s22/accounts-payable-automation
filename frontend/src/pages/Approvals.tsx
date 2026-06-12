import { Box, Card, CardContent, Typography } from "@mui/material";
import Layout from "../components/Layout";

export default function Approvals() {
  return (
    <Layout>
      <Box className="space-y-6">
        <Typography variant="h4">Approvals</Typography>
        <Card className="border border-slate-200">
          <CardContent>
            <Typography variant="subtitle1">Approval flows and exception queues are ready to integrate.</Typography>
            <Typography color="text.secondary" className="mt-2">
              You can wire this page to `/api/approvals/approve` and `/api/approvals/reject` once authenticated.
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Layout>
  );
}
