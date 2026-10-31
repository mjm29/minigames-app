# ADR-001: Target Devices

- **Status:** Accepted

## Context

Our application is intended to run on mobile devices, requiring us to either prioritize Android, iOS, or try to make the application compatible with both platforms. This is important to make sure all components are functional regardless of platform.

## Decision

After thorough evaluation, we have decided as a team to make the application compatible with both primary platforms.

## Consequences

### Positive (Upsides)

- Broader range of potential users.

### Negative / Neutral (Downsides/Risks)

- The team has to ensure that components/styling used such as icons and shadow effects are working on both platforms.


----------------------------------------------------------------------------------------



# ADR-002: Decision to choose CSS Framework

- **Status:** Accepted

## Context

The framework for styling for the application. For a minigames application, UI/UX design and layout are important. Options considered: 

Bootstrap 

Tailwind CSS 

## Decision

The team has decided to use Tailwind CSS for styling.  It allows full customizability for each component. 

## Consequences

### Positive (Upsides)

Full customizability 

### Negative / Neutral (Downsides/Risks)

Less preset styling  
