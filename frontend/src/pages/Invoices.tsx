import { Box, Button, Card, CardContent, Typography } from "@mui/material";
import Layout from "../components/Layout";

export default function Invoices() {
  return (
    <Layout>
      <Box className="space-y-6">
        <Box className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <Typography variant="h4">Invoices</Typography>
          <Button variant="contained">Upload Invoice</Button>
        </Box>
        <Card className="border border-slate-200">
          <CardContent>
            <Typography variant="subtitle1">Invoice list is ready for integration.</Typography>
            <Typography color="text.secondary" className="mt-2">
              Use the backend /api/invoices endpoints to populate invoice records, upload documents, and display OCR status.
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Layout>
  );
}
