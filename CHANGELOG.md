# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-01-09

### Added

#### 🎨 Design System
- Complete custom design token system based on comprehensive JSON tokens
- Space Cadet (#212741) primary color palette
- Vista Blue (#8BACE3) secondary color palette  
- Tiffany Blue (#7DCACA) accent/highlight colors
- Full semantic color mapping (success, warning, error, info)
- Typography scale using Source Sans Pro (10px to 96px)
- Custom spacing, border radius, and shadow tokens
- Light and dark theme support

#### 🛠️ Framework & Tools
- Angular 20 with SSR support
- ZardUI component library integration (shadcn/ui for Angular)
- Tailwind CSS v4 with design token integration
- TypeScript configuration with path aliases
- Production-ready build setup
- Development server with hot reload

#### 🎪 Components & Demo
- Pre-configured Button component with custom styling
- Complete demo page showcasing design system
- Typography specimens and color palette showcase  
- Interactive component examples
- Card components with semantic color schemes
- Utility classes for custom styling

#### 📦 Boilerplate Features  
- ZardUI CLI integration for adding components
- Proper project structure with shared components
- CSS custom properties mapped to Tailwind
- Comprehensive documentation and examples
- MIT license for open source usage

### Technical Details
- CSS variables system for design tokens
- `@theme inline` configuration for Tailwind
- Path aliases configured (`@shared/*`)
- SSR-compatible component architecture
- Build optimization for production
