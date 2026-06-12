import { Box, Card, CardContent, Typography } from "@mui/material";
import Layout from "../components/Layout";

export default function Admin() {
  return (
    <Layout>
      <Box className="space-y-6">
        <Typography variant="h4">Admin</Typography>
        <Card className="border border-slate-200">
          <CardContent>
            <Typography variant="subtitle1">User and role administration is ready for RBAC extension.</Typography>
            <Typography color="text.secondary" className="mt-2">
              Add user management, audit logs, roles and permissions to support Admin, Finance, Manager, Accounts, Vendor, and Auditor personas.
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Layout>
  );
}
