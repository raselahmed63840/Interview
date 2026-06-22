# System Design Notes

## 1. Database tables for a real system
- `users` — user identity, name, email, password hash, status.
- `roles` — Admin, Traffic Officer, Parking Manager, Network Engineer, Public Viewer.
- `user_roles` — maps users to roles.
- `incidents` — incident type, zone, severity, status, description, timestamps.
- `parking_lots` — parking capacity, current occupancy, zone, operational status.
- `network_towers` — tower operator, signal strength, status, affected users.
- `incident_updates` — status changes, comments, updated by, timestamp.
- `audit_logs` — tracks who viewed or changed sensitive operational data.

## 2. Frontend, backend, and database communication
- React frontend sends HTTP requests to Express APIs.
- Express validates the request and checks role permissions.
- Express reads/writes data in the database and returns JSON responses.
- The frontend renders returned data into summary cards, charts, filters, and tables.

## 3. Scaling to 10 lakh+ records
- Use PostgreSQL/MySQL or a managed database instead of local JSON files.
- Add indexes on `type`, `zone`, `severity`, `status`, and `reportedAt`.
- Use backend pagination, sorting, and server-side filtering.
- Cache summary cards and frequent dashboard queries using Redis.
- Use virtualized tables so the browser does not render thousands of rows at once.
- Archive old incidents and run background aggregation jobs for charts.

## 4. Security / role-based access
- Use secure authentication (JWT/session) and enforce role permissions in every API.
- Never send `internalNote` or sensitive operational data to public users.
- Validate and sanitize request query/body values.
- Store passwords as hashes; use HTTPS in production.
- Add rate limiting, audit logs, and restricted admin update endpoints.
- Apply database-level access rules for sensitive data where possible.
