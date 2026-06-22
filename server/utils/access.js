export const VALID_ROLES = [
  "admin",
  "traffic_officer",
  "parking_manager",
  "network_engineer",
  "public"
];

const rolePermissions = {
  admin: { incidentType: null, parking: true, network: true, isPublic: false },
  traffic_officer: { incidentType: "traffic", parking: false, network: false, isPublic: false },
  parking_manager: { incidentType: "parking", parking: true, network: false, isPublic: false },
  network_engineer: { incidentType: "network", parking: false, network: true, isPublic: false },
  public: { incidentType: null, parking: true, network: true, isPublic: true }
};

export function getPermissions(role = "admin") {
  return rolePermissions[role] || rolePermissions.admin;
}

export function sanitizeIncidentForRole(incident, role) {
  if (role !== "public") return incident;

  const { affectedPeople, internalNote, ...publicIncident } = incident;
  return publicIncident;
}

export function filterIncidentsByRole(incidents, role) {
  const permissions = getPermissions(role);

  const allowedIncidents = permissions.incidentType
    ? incidents.filter((incident) => incident.type === permissions.incidentType)
    : incidents;

  return allowedIncidents.map((incident) => sanitizeIncidentForRole(incident, role));
}
