# ADR-006:  Storage Used

- **Status:** Pending

## Context
The application currently requires simple data handling and state persistence. While local storage satisfies our immediate functional needs, future project specifications may require user accounts and secure authentication, which would likely require introducing a database (such as Supabase)

## Decision
Implement local storage as the primary persistence layer for the current project scope, keeping data on the client side. 

## Consequences

### Positive (Upsides)

- No database means the app can be used offline 
- No backend/database configuration required

### Negative / Neutral (Downsides/Risks)

- Pivot to Supabase is mandatory if required by future project specs 
