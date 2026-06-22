import SummaryCard from "./SummaryCard";

export default function SummaryCards({ summary }) {
  const cards = [
    {
      label: "Total incidents",
      value: summary.totalIncidents,
      detail: "Visible in your current role",
      tone: "neutral"
    },
    {
      label: "Critical incidents",
      value: summary.criticalIncidents,
      detail: "Needs immediate attention",
      tone: "critical"
    },
    {
      label: "Parking above 90%",
      value: summary.parkingAbove90Percent,
      detail: "High occupancy or over capacity",
      tone: "warning"
    },
    {
      label: "Network issues",
      value: summary.networkIssues,
      detail: "Towers down or degraded",
      tone: "network"
    }
  ];

  return (
    <section className="summary-grid" aria-label="Dashboard summary">
      {cards.map((card) => (
        <SummaryCard key={card.label} {...card} />
      ))}
    </section>
  );
}
