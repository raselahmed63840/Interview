import Badge from "./Badge";
import { formatLabel } from "../utils/helpers";

export default function NetworkPanel({ networkTowers }) {
  if (!networkTowers.length) return null;

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">NETWORK OPERATIONS</p>
          <h2>Network tower status</h2>
        </div>
      </div>

      <div className="tower-list">
        {networkTowers.map((tower) => (
          <article className="tower-row" key={tower.id}>
            <div>
              <p className="tower-id">{tower.id}</p>
              <h3>{tower.zone}</h3>
              <p className="muted">{tower.operator} · Signal: {formatLabel(tower.signalStrength)}</p>
            </div>
            <div className="tower-metrics">
              <Badge value={tower.status} category="tower" />
              <span>{tower.affectedUsers.toLocaleString("en-BD")} affected users</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
