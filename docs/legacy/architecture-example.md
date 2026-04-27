# Simple Architecture Example (Template)

## What Are You Building?
Describe your app in 1-2 sentences.

Example:
- A web app that helps users complete a specific task.
- Main value: faster workflow and easier tracking.

## Simple Project Structure

```text
your-app/
  frontend/
    src/
      pages/
      components/
      api/
      context/
  backend/
    app/
      routes/
      services/
      models/
  docs/
    architecture.md
  README.md
```

## Step-by-Step Plan
1. Define the MVP (3-5 must-have features only).
2. Build frontend pages and navigation.
3. Build backend routes for core actions.
4. Connect frontend and backend with API calls.
5. Add authentication and protected actions.
6. Add validation, loading states, and error states.
7. Test full flow and deploy.

## Code Understanding Rules (Inline Styling)
Use this if your project uses React inline styles.

- Write styles as JavaScript objects: `style={{ ... }}`.
- Use camelCase properties (`backgroundColor`, `fontSize`).
- Use conditional styles with ternary/state.
- Keep reusable style objects near each component.
- Use shared components with props for repeated UI.

Reference for your team:
- inline_styling_reference.md

## After MVP
- Improve visual polish and responsive behavior.
- Add search/filter/sort enhancements.
- Add tests and analytics.
- Add role-based permissions if needed.