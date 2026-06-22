# AI Usage Disclosure

## 1. AI tool used
- ChatGPT

## 2. Prompts used
- Asked for a component-based React and Express structure for a Smart City Operations Dashboard.
- Asked for help planning role-based visibility, summary calculations, and filtering logic.
- Asked for assistance with responsive dashboard styling and documentation structure.

## 3. AI-assisted parts
- Suggested component breakdown.
- Drafted initial React component structure.
- Suggested Express route logic for the two APIs.
- Suggested chart and table UI patterns.

## 4. Manual changes / validation
- The data values, role rules, dashboard calculations, and output structure were checked against the assessment sheet.
- Public Viewer behavior was implemented so that sensitive fields are removed in the backend response, not only hidden in the frontend.
- Parking occupancy is calculated as `(occupied / capacity) * 100`.

## 5. Corrections made
- Data and labels were adjusted to match the given incident, parking, and network records.
- Role-specific panels were restricted so each operational role sees only relevant data.

## 6. Understanding
I understand the dashboard flow, API query parameters, filtering, role-based visibility, summary formulas, and the purpose of backend data sanitization.

## 7. Incomplete items
- Authentication and a real database are intentionally not included because the assessment allows local JSON/mock data.
