# ADR-003: Decision to choose the Navigation Strategy

- **Status:** Accepted

## Context

The user must be able to navigate through the application smoothly and intuitively. Options available: 

   - Stack 

   - Tab

## Decision

Implement a Stack Navigation strategy. The main home screen will act as the root, and selecting a minigame will push it on top of that view. This allows the user to easily come back to the home screen and for development it is much easier to scale and add more minigames using a stack navigation strategy as tabs would not be applicable if ever the app was to feature more than 6 games.  

Tab navigation can be used for pages like high scores, profile, etc. 

## Consequences

### Positive (Upsides)

   - Users can easily navigate to home page with a back button 

   - Keeps the layout clean as the minigame buttons do not have to be stuck on a navbar 

### Negative / Neutral (Downsides/Risks)

- If a game would require internal stack navigation itself, it could create excessive screen nesting, making it unintuitive for users to navigate around
