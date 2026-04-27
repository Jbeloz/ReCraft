# Gallery Post Flow

Route: `/gallery/:id`

## Goal
Show one community build story with a large image viewer, author info, and related posts. Keep the same cinematic layout.

## Screenshot
![Gallery post screenshot](screenshots/gallery-post.png)

## Layout Order
1. Breadcrumb
2. Main content row with story carousel and sidebar
3. More from the Community section

## Story Carousel Details
- Large hero image panel on the left.
- Dark overlay gradient sits on top of the image.
- Story tag appears in the top-left corner.
- Story title and note appear at the bottom.
- Left and right arrow buttons navigate slides.
- Thumbnail row below the main image shows all slides.

## Sidebar Details
- Creator info and avatar.
- Category badge and verified badge.
- Blueprint link.
- Caption card.
- Stats row.
- Action buttons.
- Try This Blueprint CTA.

## More Section
- Grid of related posts below the main content.
- Cards show before/after images and the creator name.

## Interaction Rules
- Arrow buttons change the active slide.
- Thumbnail clicks jump directly to a slide.
- Swipe gestures change the slide on touch devices.
- Fallback data is used when the post has no galleryImages array.

## Conditional States
- Loading state shows a simple loading message.
- Not found state shows a fallback message.

## Visual Rules
- Keep the 520px hero panel height.
- Keep the glassmorphic tag and dark overlay.
- Keep the sidebar width and card shadow styles.

## Rebuild Prompt
Rebuild the gallery post page with the same breadcrumb, large story carousel, right-side metadata panel, thumbnail navigation, and related posts section. Preserve the cinematic overlay, slide controls, and the current spacing exactly.
## Assets Imports
- Colors: `import { colors } from "src/assets/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "src/assets/fonts";`
- Images: `import heroImage from "src/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "src/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.





