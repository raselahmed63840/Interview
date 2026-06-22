import { getParkingOccupancy } from "../utils/helpers";

export default function ParkingPanel({ parkingLots }) {
  if (!parkingLots.length) return null;

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">PARKING OPERATIONS</p>
          <h2>Parking occupancy by zone</h2>
        </div>
      </div>

      <div className="operational-grid">
        {parkingLots.map((lot) => {
          const occupancy = getParkingOccupancy(lot);
          const isOverLimit = occupancy > 90;

          return (
            <article className="operation-card" key={lot.id}>
              <div className="operation-header">
                <div>
                  <h3>{lot.name}</h3>
                  <p>{lot.zone}</p>
                </div>
                <span className={isOverLimit ? "occupancy danger" : "occupancy"}>{occupancy}%</span>
              </div>
              <div className="progress-track" aria-label={`${occupancy}% occupied`}>
                <div
                  className={isOverLimit ? "progress-fill danger" : "progress-fill"}
                  style={{ width: `${Math.min(occupancy, 100)}%` }}
                />
              </div>
              <p className="muted">
                {lot.occupied} occupied of {lot.capacity} capacity
                {occupancy > 100 ? " — over capacity" : ""}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
