import { ROLE_OPTIONS } from "../utils/constants";

const roleMessages = {
  admin: "You can view all incident fields, parking data, and network data.",
  traffic_officer: "You can view traffic incidents only.",
  parking_manager: "You can view parking incidents and parking occupancy data.",
  network_engineer: "You can view network incidents and network tower data.",
  public: "You can view basic public information. Sensitive fields are removed by the backend API."
};

export default function RoleNotice({ role }) {
  const roleLabel = ROLE_OPTIONS.find((item) => item.value === role)?.label || "Admin";

  return (
    <section className="role-notice">
      <strong>{roleLabel} access:</strong> {roleMessages[role]}
    </section>
  );
}
