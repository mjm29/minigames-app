# ADR-005: Hardware Used

- **Status:** Accepted / Rejected / Pending

## Context

The minigames app relies primarily on standard mobile interface interactions rather than sensors or other peripherals.

## Decision

The application will rely on a touchscreen display as its primary hardware interface for user input and controls.

## Consequences

What happens next because of this choice? Every architectural decision has trade-offs.

### Positive (Upsides)

- Keeps hardware minimal, reducing possible compatibility issues 
- Simplifies development by focusing on just touch, taps and gestures

### Negative / Neutral (Downsides/Risks)

- By choosing to only use basic touchscreen displays, it limits choice to simpler types of games.
