import { Container } from "@mui/material";
import { MotionConfig, motion } from "framer-motion";
import AppRouter from "./routes/Router";

function App() {
  return (
    <MotionConfig transition={{ duration: 0.35 }}>
      <Container maxWidth="xl" className="min-h-screen py-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <AppRouter />
        </motion.div>
      </Container>
    </MotionConfig>
  );
}

export default App;
