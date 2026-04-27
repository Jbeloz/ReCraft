# Blueprint Detail Flow

Route: `/blueprint/:id`

## Goal
Display one blueprint and guide the user through the step-by-step build flow. Keep the wizard and side content exactly the same.

## Screenshot
![Blueprint detail screenshot](screenshots/blueprint-detail.png)

## Layout Order
1. Breadcrumb and header
2. Two-column body with aside and wizard
3. Completion / submit section after the final step

## Header Details
- Breadcrumb shows `Home > Blueprints > current blueprint`.
- Header shows the blueprint title, description, difficulty, time, builds, category, and image.
- Header background color comes from the blueprint data.

## Aside Details
- Sticky left sidebar.
- Materials list at the top.
- Progress card in the middle.
- Tips card at the bottom.

## Wizard Details
- Large image at the top of the card.
- Step indicator dots below the image.
- Current step title and description in the content area.
- Back and Next buttons sit in the footer of the card.
- Active dot is larger and rounded.
- Completed steps use the filled state.

## Completion State
- After the last step, show the submit flow instead of the wizard.
- Completion card includes the success banner, upload placeholders, caption input, Eco-Points preview, and gallery submit button.
- `Back to steps` returns the user to the last step.

## Conditional States
- Show loading text while the blueprint is being fetched.
- Show a not-found fallback if the ID does not match.
- Show the completion card only after all steps are finished.

## Visual Rules
- Keep the 2-column layout and sticky aside.
- Keep rounded cards and soft shadows.
- Keep the image height, dot sizing, and header spacing the same.

## Rebuild Prompt
Rebuild the blueprint detail page with the same breadcrumb, hero header, sticky materials sidebar, step wizard card, and completion submission flow. Preserve the current step transitions, button positions, image sizing, and card styling exactly.
## Assets Imports
- Colors: `import { colors } from "src/assets/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "src/assets/fonts";`
- Images: `import heroImage from "src/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "src/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.





