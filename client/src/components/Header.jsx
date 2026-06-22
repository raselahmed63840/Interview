import { ROLE_OPTIONS } from "../utils/constants";

export default function Header({ role, onRoleChange }) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">CITY OPERATIONS CONTROL</p>
        <h1>UrbanOps Dashboard</h1>
        <p className="muted">Monitor incidents, parking pressure, and network conditions in one place.</p>
      </div>

      <label className="role-select-wrap">
        <span>Viewing as</span>
        <select value={role} onChange={(event) => onRoleChange(event.target.value)}>
          {ROLE_OPTIONS.map((item) => (
            <option value={item.value} key={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
    </header>
  );
}
