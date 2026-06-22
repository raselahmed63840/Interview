import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import IncidentCharts from "./components/IncidentCharts";
import Filters from "./components/Filters";
import IncidentTable from "./components/IncidentTable";
import ParkingPanel from "./components/ParkingPanel";
import NetworkPanel from "./components/NetworkPanel";
import RoleNotice from "./components/RoleNotice";
import { API_BASE_URL } from "./utils/helpers";

const INITIAL_FILTERS = {
  type: "all",
  severity: "all",
  status: "all",
  zone: "all"
};

const EMPTY_SUMMARY = {
  totalIncidents: 0,
  criticalIncidents: 0,
  parkingAbove90Percent: 0,
  networkIssues: 0
};

export default function App() {
  const [role, setRole] = useState("admin");
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [summary, setSummary] = useState(EMPTY_SUMMARY);
  const [incidents, setIncidents] = useState([]);
  const [parkingLots, setParkingLots] = useState([]);
  const [networkTowers, setNetworkTowers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setFilters(INITIAL_FILTERS);
  }, [role]);

  useEffect(() => {
    async function loadDashboard() {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams({ role, ...filters });
        const [summaryResponse, incidentResponse] = await Promise.all([
          fetch(`${API_BASE_URL}/api/summary?role=${role}`),
          fetch(`${API_BASE_URL}/api/incidents?${params.toString()}`)
        ]);

        if (!summaryResponse.ok || !incidentResponse.ok) {
          throw new Error("Could not load dashboard data. Make sure the backend is running.");
        }

        const summaryData = await summaryResponse.json();
        const incidentData = await incidentResponse.json();

        setSummary(summaryData.summary);
        setParkingLots(summaryData.parkingLots);
        setNetworkTowers(summaryData.networkTowers);
        setIncidents(incidentData.incidents);
      } catch (requestError) {
        setError(requestError.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, [role, filters]);

  const zones = useMemo(
    () => [...new Set(incidents.map((incident) => incident.zone))].sort(),
    [incidents]
  );

  function updateFilter(name, value) {
    setFilters((currentFilters) => ({ ...currentFilters, [name]: value }));
  }

  return (
    <main className="app-shell">
      <Header role={role} onRoleChange={setRole} />
      <RoleNotice role={role} />

      {error ? (
        <section className="error-box">
          <strong>Dashboard unavailable.</strong>
          <span>{error}</span>
        </section>
      ) : (
        <>
          <SummaryCards summary={summary} />

          <section className="content-stack">
            <IncidentCharts incidents={incidents} />

            <Filters
              filters={filters}
              zones={zones}
              onChange={updateFilter}
              onReset={() => setFilters(INITIAL_FILTERS)}
            />

            {loading ? (
              <section className="panel loading-panel">Loading dashboard data…</section>
            ) : (
              <>
                <IncidentTable incidents={incidents} role={role} />
                <ParkingPanel parkingLots={parkingLots} />
                <NetworkPanel networkTowers={networkTowers} />
              </>
            )}
          </section>
        </>
      )}
    </main>
  );
}
