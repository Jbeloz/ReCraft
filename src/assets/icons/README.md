# Icons

## Overview
This folder contains SVG icon files used throughout the ReCraft application.

## Structure
- **ui/**: Basic UI icons (close, menu, search, arrow, etc.)
- **action/**: Action-based icons (scan, upload, download, etc.)
- **social/**: Social media and external service icons (Google, etc.)
- **status/**: Status indicators (success, warning, error, info, etc.)
- **material/**: Material detection icons (cardboard, plastic, glass, etc.)

## Usage
When SVG icons are needed, store them here and import as needed:

```javascript
import ScanIcon from "@/assets/icons/action/scan.svg";
```

## Guidelines
- Use SVG format for scalability and small file size
- Ensure icons are optimized (remove unnecessary metadata)
- Maintain consistent stroke width and proportions (typically 24x24px)
- Use the primary color (#2f7a57) as the default icon color

## Future Implementation
- Icon library component wrapper (e.g., `<Icon name="scan" />`)
- Icon color customization via props
- Icon animation support via CSS or SVG animation

---
*Last updated: During Phase 1 assets setup*
