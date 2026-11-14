# ADR-003: Development Framework

- **Status:** Accepted 

## Context
The application requires a scalable, easily maintainable codebase that supports cross-platform deployment while keeping development efficient.  

## Decision
To apply learnings from this course, we will be using React Native framework for this mobile application.

## Consequences
Using react native allows us to support both major mobile platforms in Android and iOS. 

### Positive (Upsides)
- Enable cross-platform development for both iOS and Android from a single project. 
- Since react-native is component driven, specific game components can easily be customized in terms of functionality. 

### Negative / Neutral (Downsides/Risks)
- Increased dependency on one framework
- Requires managing platform specific dependencies like shadow effects, icons, etc. 
