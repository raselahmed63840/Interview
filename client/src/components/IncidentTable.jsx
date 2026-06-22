import Badge from "./Badge";
import { formatDateTime, formatLabel } from "../utils/helpers";

export default function IncidentTable({ incidents, role }) {
  const isPublic = role === "public";

  return (
    <section className="panel table-panel">
      <div className="panel-heading table-heading">
        <div>
          <p className="eyebrow">LIVE INCIDENT REGISTER</p>
          <h2>Incident table</h2>
        </div>
        <span className="result-count">{incidents.length} record{incidents.length !== 1 ? "s" : ""}</span>
      </div>

      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Incident ID</th>
              <th>Type</th>
              <th>Zone</th>
              <th>Severity</th>
              <th>Status</th>
              <th>Reported time</th>
              <th>Description</th>
              {!isPublic && <th>Affected people</th>}
              {!isPublic && <th>Internal note</th>}
            </tr>
          </thead>
          <tbody>
            {incidents.length > 0 ? (
              incidents.map((incident) => (
                <tr key={incident.id}>
                  <td className="incident-id">{incident.id}</td>
                  <td>{formatLabel(incident.type)}</td>
                  <td>{incident.zone}</td>
                  <td><Badge value={incident.severity} category="severity" /></td>
                  <td><Badge value={incident.status} category="status" /></td>
                  <td>{formatDateTime(incident.reportedAt)}</td>
                  <td className="description-cell">{incident.description}</td>
                  {!isPublic && <td>{incident.affectedPeople?.toLocaleString("en-BD") ?? "—"}</td>}
                  {!isPublic && <td className="note-cell">{incident.internalNote ?? "—"}</td>}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={isPublic ? 7 : 9} className="empty-state">
                  No incidents match the selected role and filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
