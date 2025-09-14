# Veefibe Solutions Design Guidelines

## Design Approach
**Reference-Based Approach** - Drawing inspiration from modern service apps like Uber, Airbnb, and WhatsApp Business for their clean, utility-focused interfaces that prioritize user task completion.

## Core Design Elements

### Color Palette
**Primary Colors:**
- Light mode: Deep blue (220 85% 25%) for trust and professionalism
- Dark mode: Softer blue (220 70% 65%) for reduced eye strain
- Background: Clean whites/soft grays in light mode, dark charcoal (220 15% 12%) in dark mode

**Accent Colors:**
- Success green (145 60% 45%) for confirmations
- Warning orange (25 85% 55%) for alerts
- Error red (355 75% 50%) for validation issues

### Typography
**Font System:** Inter from Google Fonts
- Headings: Inter 600 (Semi-bold) 
- Body text: Inter 400 (Regular)
- Buttons/CTAs: Inter 500 (Medium)
- Small text: Inter 400 at reduced sizes

### Layout System
**Spacing Units:** Consistent use of Tailwind units 4, 6, 8, and 12
- Component padding: p-6
- Section margins: mb-8
- Button spacing: px-8 py-4
- Card containers: p-6 with rounded-lg

### Component Library

**Dashboard Cards:**
- Large, tappable cards (min-height 120px) with subtle shadows
- Icon + title + brief description layout
- Rounded corners (rounded-lg) with hover state elevation

**Forms:**
- Full-width inputs with clear labels above
- Generous padding (p-4) for mobile-friendly touch targets
- Error states with red border and helper text
- File upload areas with drag-and-drop styling

**Navigation:**
- Clean header with Veefibe logo and minimal navigation
- Mobile hamburger menu for secondary actions
- Breadcrumb navigation for form flows

**Buttons:**
- Primary: Solid blue with white text
- Secondary: Outline style with blue border
- Large touch targets (min 44px height)

### Mobile-First Responsive Design
- Single column layout on mobile
- 2x2 grid for dashboard cards on mobile
- Horizontal scrolling avoided
- Bottom navigation consideration for frequent actions

### Accessibility Features
- High contrast ratios (4.5:1 minimum)
- Focus indicators on all interactive elements
- Screen reader friendly labels
- Dark mode support throughout
- Large touch targets (44px minimum)

### Visual Hierarchy
- Bold headings for section titles
- Subtle dividers between content sections
- Consistent card-based layout for information grouping
- Strategic use of whitespace for content breathing room

### Interaction Design
- Immediate feedback for form submissions
- Loading states for file uploads
- Clear success/error messaging
- Smooth transitions between form steps

### Images
No large hero images required. Focus on:
- Simple icons for dashboard actions
- User-uploaded photos in complaint forms
- Veefibe logo in header
- Clean, minimal visual approach prioritizing functionality

This design system emphasizes utility, accessibility, and mobile-first functionality while maintaining professional branding appropriate for a customer service application.