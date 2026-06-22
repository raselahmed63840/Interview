import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { getSeverityChartData, getTypeChartData } from "../utils/helpers";

const SEVERITY_COLORS = ["#dc2626", "#f97316", "#eab308", "#22c55e"];

export default function IncidentCharts({ incidents }) {
  const typeData = getTypeChartData(incidents);
  const severityData = getSeverityChartData(incidents);

  return (
    <section className="charts-grid">
      <article className="panel chart-panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h2>Incidents by type</h2>
          </div>
        </div>
        <div className="chart-box">
          <ResponsiveContainer width="100%" height={290}>
            <BarChart data={typeData} margin={{ top: 12, right: 14, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tickLine={false} axisLine={false} />
              <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#2563eb" radius={[7, 7, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </article>

      <article className="panel chart-panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">PRIORITY</p>
            <h2>Incidents by severity</h2>
          </div>
        </div>
        <div className="chart-box">
          <ResponsiveContainer width="100%" height={290}>
            <PieChart>
              <Pie
                data={severityData}
                dataKey="count"
                nameKey="name"
                innerRadius={56}
                outerRadius={96}
                paddingAngle={3}
              >
                {severityData.map((entry, index) => (
                  <Cell key={entry.name} fill={SEVERITY_COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </article>
    </section>
  );
}
