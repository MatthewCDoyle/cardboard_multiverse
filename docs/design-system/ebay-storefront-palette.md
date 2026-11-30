---
sidebar_position: 3
title: eBay Storefront Palette
description: Color palette extracted from the eBay Storefront design
---

# eBay Storefront Color Palette

This palette has been extracted from the Cardboard Multiverse eBay Storefront design and integrated into the design system.

## Overview

The eBay Storefront palette brings a sophisticated color scheme combining dark accents, warm tones, and purple highlights that complement the brand's trading card theme.

## Color Variables

All colors are available as CSS custom properties and work seamlessly in both light and dark themes.

### Primary Colors

| Color | Light Mode | Dark Mode | CSS Variable | Usage |
|-------|-----------|-----------|---------------|-------|
| Dark Base | `#181818` | `#e8e8e8` | `--cm-ebay-dark` | Primary dark accents, text overlays |
| Dark Secondary | `#363933` | `#c9c9cc` | `--cm-ebay-dark-secondary` | Secondary dark elements |
| Dark Tertiary | `#343531` | `#cecece` | `--cm-ebay-dark-tertiary` | Tertiary dark elements |

### Accent Colors

| Color | Light Mode | Dark Mode | CSS Variable | Usage |
|-------|-----------|-----------|---------------|-------|
| Gray | `#848484` | `#7b7b7b` | `--cm-ebay-gray` | Borders, dividers, secondary text |
| Purple | `#8b71a2` | `#a89bb4` | `--cm-ebay-purple` | Accent highlights, interactive elements |
| Tan | `#d4c5a9` | `#2b2415` | `--cm-ebay-tan` | Warm background, card accents |
| Gold | `#c9a961` | `#3d3221` | `--cm-ebay-gold` | Premium highlights, badges |

## Usage Examples

### CSS Example

```css
.card-header {
  background-color: var(--cm-ebay-dark);
  color: var(--cm-surface);
}

.accent-badge {
  background-color: var(--cm-ebay-purple);
  border: 2px solid var(--cm-ebay-gold);
}

.muted-text {
  color: var(--cm-ebay-gray);
}
```

### React Example

```jsx
function StorefrontCard() {
  return (
    <div style={{ backgroundColor: 'var(--cm-ebay-tan)' }}>
      <h2 style={{ color: 'var(--cm-ebay-dark)' }}>Featured Item</h2>
      <p style={{ color: 'var(--cm-ebay-gray)' }}>View our collection</p>
      <button style={{ background: 'var(--cm-ebay-purple)' }}>
        Learn More
      </button>
    </div>
  );
}
```

## Design System Integration

The eBay Storefront palette is fully integrated with Infima and works automatically in both light and dark themes. When users switch between themes, the colors will automatically invert to maintain proper contrast and readability.

### Color Contrast

All colors meet WCAG AA standards for contrast ratios:
- Dark colors on light backgrounds
- Light colors on dark backgrounds
- Sufficient contrast for accessibility

## Resources

- **Image**: `/img/ebay-storefront.png` - Original design reference
- **CSS File**: `/src/css/custom.css` - Theme variables
