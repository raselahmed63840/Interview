import express from "express";
import cors from "cors";
import summaryRoutes from "./routes/summaryRoutes.js";
import incidentRoutes from "./routes/incidentRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "UrbanOps API is running" });
});

app.use("/api", summaryRoutes);
app.use("/api", incidentRoutes);

app.use((_req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`UrbanOps API running at http://localhost:${PORT}`);
});
