export default function SummaryCard({ label, value, detail, tone }) {
  return (
    <article className={`summary-card ${tone || ""}`}>
      <p className="summary-label">{label}</p>
      <strong className="summary-value">{value}</strong>
      <p className="summary-detail">{detail}</p>
    </article>
  );
}
