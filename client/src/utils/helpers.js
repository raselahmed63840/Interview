export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export function formatLabel(value = "") {
  return value
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function formatDateTime(value) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-BD", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}

export function getParkingOccupancy(lot) {
  return Math.round((lot.occupied / lot.capacity) * 100);
}

export function getTypeChartData(incidents) {
  const types = ["traffic", "parking", "network"];
  return types.map((type) => ({
    name: formatLabel(type),
    count: incidents.filter((incident) => incident.type === type).length
  }));
}

export function getSeverityChartData(incidents) {
  const severities = ["critical", "high", "medium", "low"];
  return severities.map((severity) => ({
    name: formatLabel(severity),
    count: incidents.filter((incident) => incident.severity === severity).length
  }));
}
