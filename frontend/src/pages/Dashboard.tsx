import { Box, Card, CardContent, Grid, Typography } from "@mui/material";
import Layout from "../components/Layout";

const stats = [
  { title: "Total Invoices", value: "152" },
  { title: "Pending", value: "24" },
  { title: "Approved", value: "98" },
  { title: "Paid", value: "83" },
];

export default function Dashboard() {
  return (
    <Layout>
      <Box className="space-y-6">
        <Typography variant="h4" className="mb-4">
          Dashboard
        </Typography>
        <Grid container spacing={3}>
          {stats.map((item) => (
            <Grid item xs={12} md={6} lg={3} key={item.title}>
              <Card className="border border-slate-200">
                <CardContent>
                  <Typography variant="subtitle2" color="text.secondary">
                    {item.title}
                  </Typography>
                  <Typography variant="h5" className="mt-2">
                    {item.value}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Layout>
  );
}
