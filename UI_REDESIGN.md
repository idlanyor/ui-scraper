# UI Redesign - Flat Design with Blue Theme

## Overview

KanataTools UI telah di-redesign dengan **Flat Design** dan dual color scheme:
- **Light Mode**: Blue & White
- **Dark Mode**: Black & Blue

## Design System

### Color Palette

#### Light Mode (Blue & White)
```
Primary: #2563eb (Blue 600)
Primary Hover: #1d4ed8 (Blue 700)
Background: #ffffff (White)
Secondary BG: #f8fafc (Slate 50)
Text: #0f172a (Slate 900)
Text Secondary: #64748b (Slate 500)
Border: #e2e8f0 (Slate 200)
```

#### Dark Mode (Black & Blue)
```
Primary: #3b82f6 (Blue 500)
Primary Hover: #60a5fa (Blue 400)
Background: #0a0a0a (Pure Black)
Secondary BG: #1a1a1a (Zinc 900)
Text: #f8fafc (Slate 50)
Text Secondary: #94a3b8 (Slate 400)
Border: #2a2a2a (Zinc 800)
```

### Design Principles

1. **Flat Design**
   - No gradients (kecuali hover effects)
   - Minimal shadows
   - Clean borders
   - Simple shapes

2. **Consistent Spacing**
   - 8px base unit
   - Padding: 12px, 16px, 24px
   - Gap: 12px, 24px, 32px

3. **Typography**
   - Font: System Sans (Default Tailwind)
   - Sizes: text-xs, text-sm, text-base, text-xl, text-3xl
   - Weights: font-medium (500), font-semibold (600), font-bold (700)

4. **Icons**
   - Lucide React icons
   - Size: 20px (navigation), 24px (dashboard cards)
   - Stroke width: 2

## Components

### 1. Sidebar
- Width: 256px (w-64)
- Dark mode toggle button di header
- Section headers dengan text-xs uppercase
- Hover states untuk navigation items
- Custom scrollbar

**Light Mode:**
```
Background: White
Border: Slate 200
Text: Slate 700
Active: Blue 600
```

**Dark Mode:**
```
Background: Black
Border: Zinc 800
Text: Slate 300
Active: Blue 600
```

### 2. NavItem
- Rounded: rounded-lg
- Padding: px-4 py-3
- Active state: Blue background
- Hover: Light gray background
- Smooth transitions

### 3. Dashboard Cards
- Rounded: rounded-xl
- Border: 1px solid
- Icon: 48x48px circle dengan blue background
- Hover: Border changes to blue
- Shadow on hover

### 4. Layout
- Main background: Slate 50 (light) / Zinc 900 (dark)
- Max width: 7xl
- Padding: 32px

## Features

### Dark Mode Toggle
- Position: Sidebar header (top right)
- Icons: Moon (light) / Sun (dark)
- Persists in localStorage
- Smooth transitions

### Accessibility
- High contrast ratios
- Focus states on interactive elements
- ARIA labels on buttons
- Keyboard navigation support

## File Structure

```
ui/src/
├── contexts/
│   └── ThemeContext.jsx      # Dark mode context
├── components/
│   ├── NavItem.jsx           # Navigation item
│   ├── Sidebar.jsx           # Sidebar with theme toggle
│   ├── Layout.jsx            # Main layout wrapper
│   └── Dashboard.jsx         # Dashboard grid
├── index.css                 # Tailwind + custom styles
└── main.jsx                  # Root with ThemeProvider
```

## Usage

### Running the UI

```bash
# Development
cd ui
npm run dev

# Production build
npm run build

# Preview build
npm run preview
```

### Testing Dark Mode

1. Click the Moon/Sun icon in sidebar header
2. Theme persists across page refreshes
3. Respects user's system preference on first load

## Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Responsive design

## Performance

- Build size: ~377KB JS + ~61KB CSS (gzipped: ~113KB + ~10KB)
- First paint: < 1s
- Smooth 60fps transitions
- Custom scrollbar styling

## Future Improvements

- [ ] Add animation on page transitions
- [ ] Implement loading skeletons
- [ ] Add toast notifications
- [ ] Create reusable Button component
- [ ] Add more customization options
