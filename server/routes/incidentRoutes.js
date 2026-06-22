import { Router } from "express";
import incidents from "../data/incidents.json" with { type: "json" };
import { filterIncidentsByRole } from "../utils/access.js";

const router = Router();

router.get("/incidents", (req, res) => {
  const {
    role = "admin",
    type = "all",
    severity = "all",
    status = "all",
    zone = "all"
  } = req.query;

  let result = filterIncidentsByRole(incidents, role);

  if (type !== "all") result = result.filter((incident) => incident.type === type);
  if (severity !== "all") result = result.filter((incident) => incident.severity === severity);
  if (status !== "all") result = result.filter((incident) => incident.status === status);
  if (zone !== "all") result = result.filter((incident) => incident.zone === zone);

  res.json({
    role,
    total: result.length,
    incidents: result
  });
});

export default router;
