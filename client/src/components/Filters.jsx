import { SEVERITY_OPTIONS, STATUS_OPTIONS, TYPE_OPTIONS } from "../utils/constants";
import { formatLabel } from "../utils/helpers";

function FilterSelect({ label, value, options, onChange }) {
  return (
    <label className="filter-control">
      <span>{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option value={option} key={option}>
            {option === "all" ? `All ${label}s` : formatLabel(option)}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function Filters({ filters, zones, onChange, onReset }) {
  return (
    <section className="filter-bar">
      <div className="filter-title">
        <p className="eyebrow">FILTER INCIDENTS</p>
        <p className="muted">Use one or more filters to narrow the incident table.</p>
      </div>

      <div className="filter-fields">
        <FilterSelect
          label="Type"
          value={filters.type}
          options={TYPE_OPTIONS}
          onChange={(value) => onChange("type", value)}
        />
        <FilterSelect
          label="Severity"
          value={filters.severity}
          options={SEVERITY_OPTIONS}
          onChange={(value) => onChange("severity", value)}
        />
        <FilterSelect
          label="Status"
          value={filters.status}
          options={STATUS_OPTIONS}
          onChange={(value) => onChange("status", value)}
        />
        <FilterSelect
          label="Zone"
          value={filters.zone}
          options={["all", ...zones]}
          onChange={(value) => onChange("zone", value)}
        />
        <button type="button" className="secondary-button" onClick={onReset}>
          Reset
        </button>
      </div>
    </section>
  );
}
