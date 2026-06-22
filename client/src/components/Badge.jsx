import { formatLabel } from "../utils/helpers";

export default function Badge({ value, category }) {
  return <span className={`badge ${category}-${value}`}>{formatLabel(value)}</span>;
}
