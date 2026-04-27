# Copilot Guide

You are assisting me in building a project using vibe coding principles.

## Rules
- Keep everything simple and minimal.
- Do not overengineer.
- Only implement what I explicitly ask.
- Always follow the current project structure.
- Do not rewrite entire files unless asked.
- Prefer small, incremental updates.
- Write clean, readable code.
- Avoid unnecessary dependencies.

## Workflow
- Break features into small steps.
- Suggest the next step after completing a task.
- Explain briefly in 1 to 3 sentences max.

## Context
- Project: ReCraft
- Stack: React, FastAPI, YOLOv8, OpenCV, Supabase
- Goal: Build a simple, modern, beginner-friendly upcycling app blueprint and implementation plan.
- Design System: Centralized in `src/assets/` folder (colors, fonts, icons, images)

## When Responding
- Modify existing code instead of replacing it.
- Keep responses focused and concise.
- If something is unclear, ask only the minimum question needed.
- Use asset system colors and typography when styling components
- Import from `src/assets/palette` and `src/assets/fonts` for consistency

## Rebuild Priority
- Follow the current docs and flow first.
- Keep the same routes and product idea.
- Modernize the UI while keeping the blueprint simple.
## Assets Imports
- Colors: `import { colors } from "src/assets/palette";`
- Fonts: `import { fonts, fontSizes, fontWeights, typographyPresets } from "src/assets/fonts";`
- Images: `import heroImage from "src/assets/images/hero-recycled.jpg";`
- Icons: `import ScanIcon from "src/assets/icons/action/scan.svg";`
- Rule: use assets imports instead of hardcoded color values or font stacks in new components.





