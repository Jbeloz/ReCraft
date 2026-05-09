# Images

## Overview
This folder contains image assets used throughout the ReCraft application, including backgrounds, illustrations, and other visual elements.

## Current Images
- **hero-recycled.jpg**: Legacy photo hero/reference asset
  - Size: Used as `backgroundImage` with `backgroundSize: "cover"`
  - Purpose: Legacy hero/photo reference; no longer the active Home hero
  - Shows crafting/DIY activity in action
- **hero-voxel-recraft.png**: Active Home hero background for the ReCraft Block World landing page
  - Generated original voxel/block-game inspired recycling/crafting scene
  - Must remain free of Minecraft branding, characters, copied textures, logos, and in-image text
  - Used by `src/pages/home/HeroSection.jsx`

## Structure (When Expanded)
- **backgrounds/**: Full-width background images (hero, section backgrounds)
- **illustrations/**: SVG or PNG illustrations for empty states, features, etc.
- **placeholders/**: Default/fallback images
- **cards/**: Card preview images for blueprints, gallery items, etc.

## Usage
Import images as needed in components:

```javascript
import heroImage from "@/assets/images/hero-voxel-recraft.png";

// In inline styles:
style={{
  backgroundImage: `url(${heroImage})`,
  backgroundSize: "cover",
  backgroundPosition: "center"
}}
```

## Image Guidelines
- **Optimization**: Compress images before adding (use tools like TinyPNG)
- **Formats**: 
  - JPG for photos and complex backgrounds (best compression)
  - PNG for images needing transparency
  - SVG for illustrations (when possible, prefer icons folder)
- **Naming**: Use descriptive kebab-case names (hero-recycled, card-blueprint, etc.)
- **Responsive**: Consider providing multiple sizes (@2x) for high-DPI screens

## Future Implementation
- Image optimization pipeline
- Lazy loading for performance
- WebP format support with fallbacks
- Responsive image srcset generation

---
*Last updated: During Phase 1 assets setup*
