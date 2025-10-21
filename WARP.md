# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a static HTML website project featuring a modern, responsive design. The project consists of four main files with no build system dependencies - it's designed to run directly in web browsers.

## Development Commands

### Running the Website Locally

Since this is a static HTML site, you can run it using any local server:

```powershell
# Using Python (if installed)
python -m http.server 8000

# Using Node.js (if installed) 
npx http-server

# Using PHP (if installed)
php -S localhost:8000
```

Access the site at `http://localhost:8000`

### Direct Browser Access
Simply open `index.html` in any modern web browser for immediate preview.

## Architecture

### File Structure
- **index.html**: Main HTML structure with semantic sections (header, hero, about, services, contact, footer)
- **styles.css**: Complete CSS styling with responsive design, animations, and modern UI patterns
- **script.js**: JavaScript functionality for smooth scrolling, form handling, and scroll-based animations
- **README.md**: Turkish documentation with customization instructions

### Key Architectural Patterns

**HTML Structure**: Uses semantic HTML5 with navigation anchors linking to page sections. Fixed header with smooth-scrolling navigation. Responsive grid layout for service cards.

**CSS Architecture**: Mobile-first responsive design using CSS Grid and Flexbox. Modern gradient backgrounds with CSS custom properties for theming. Smooth transitions and hover effects throughout.

**JavaScript Features**: 
- Smooth scroll navigation with `scrollIntoView`
- Intersection Observer API for scroll-based animations
- Form submission handling with client-side validation
- Dynamic header styling based on scroll position
- Service cards with fade-in animations

### Styling System
- **Primary Colors**: Gradient from `#667eea` to `#764ba2`
- **Header Color**: `#2c3e50` 
- **Accent Color**: `#3498db`
- **Typography**: Segoe UI font stack
- **Responsive Breakpoint**: 768px for mobile/desktop

### Content Structure
The site follows a standard business website pattern:
1. **Hero Section**: Call-to-action with gradient background
2. **About Section**: Company/project description
3. **Services Grid**: 3-column responsive card layout
4. **Contact Form**: Full-width form with validation
5. **Fixed Navigation**: Smooth-scroll links to all sections

## Working with This Codebase

### Making Content Changes
- Update site title and branding in `index.html` (line 14, 76)
- Modify section content directly in the HTML
- Service cards can be added/removed in the `.service-grid` container

### Styling Modifications
- Color scheme is defined at the top of `styles.css`
- Responsive breakpoints are handled in the media queries section
- Component styles are organized by page section

### JavaScript Enhancements
- All interactive features are in `script.js`
- Uses modern ES6+ syntax and Web APIs
- Event listeners are properly scoped with null checks

### Browser Compatibility
Designed for modern browsers supporting:
- CSS Grid and Flexbox
- Intersection Observer API
- ES6 JavaScript features
- CSS3 transitions and transforms