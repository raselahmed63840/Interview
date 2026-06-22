import { Router } from "express";
import incidents from "../data/incidents.json" with { type: "json" };
import parkingLots from "../data/parking_lots.json" with { type: "json" };
import networkTowers from "../data/network_towers.json" with { type: "json" };
import { getPermissions, filterIncidentsByRole } from "../utils/access.js";

const router = Router();

router.get("/summary", (req, res) => {
  const role = req.query.role || "admin";
  const permissions = getPermissions(role);
  const visibleIncidents = filterIncidentsByRole(incidents, role);

  const visibleParkingLots = permissions.parking ? parkingLots : [];
  const visibleNetworkTowers = permissions.network ? networkTowers : [];

  const parkingAbove90Percent = visibleParkingLots.filter(
    (lot) => (lot.occupied / lot.capacity) * 100 > 90
  ).length;

  const networkIssues = visibleNetworkTowers.filter(
    (tower) => ["down", "degraded"].includes(tower.status)
  ).length;

  res.json({
    role,
    summary: {
      totalIncidents: visibleIncidents.length,
      criticalIncidents: visibleIncidents.filter(
        (incident) => incident.severity === "critical"
      ).length,
      parkingAbove90Percent,
      networkIssues
    },
    parkingLots: visibleParkingLots,
    networkTowers: visibleNetworkTowers
  });
});

export default router;
