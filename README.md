# Angular ZardUI Custom Design System Boilerplate

A modern Angular boilerplate with **ZardUI** (shadcn/ui for Angular) integrated with **custom design tokens**, providing a complete, production-ready design system foundation.

## ✨ Features

- 🅰️ **Angular 20** with SSR support
- 🎨 **ZardUI Components** - shadcn/ui equivalent for Angular
- 🎯 **Custom Design System** - Complete token-based theming
- 🌓 **Dark/Light Theme** support
- 📱 **Responsive Design** utilities
- 🛠️ **TypeScript** configuration
- 🎪 **Live Demo** page showcasing all components
- 📦 **Production Ready** build setup

## 🎨 Design System

This boilerplate includes a comprehensive design system based on design tokens:

### Color Palette
- **Primary**: Space Cadet (#212741) - Professional navy blue
- **Secondary**: Vista Blue (#8BACE3) - Soft sky blue  
- **Accent**: Tiffany Blue (#7DCACA) - Distinctive cyan
- **Success**: Viridian (#06815E) - Natural green
- **Warning**: Ochre (#CC6D00) - Warm orange
- **Error**: Madder (#A31621) - Bold red
- **Neutral**: Complete grayscale from white to black

### Typography
- **Font Family**: Source Sans Pro
- **Scale**: 10px to 96px with proper line heights
- **Variants**: Display, Headings, Body, Labels, Captions

### Components
All ZardUI components are pre-configured with the custom design tokens:
- Buttons (6 variants, 4 sizes, 3 shapes)
- Cards with semantic color schemes  
- Typography utilities
- Form elements
- And more...

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone [repository-url]
cd angular-zardui-project
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm start
```

4. **Open your browser**
Visit [http://localhost:4200](http://localhost:4200) to see the demo

## 🛠️ Development

### Available Scripts

```bash
# Development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Build and serve SSR
npm run serve:ssr
```

### Adding Components

Use the ZardUI CLI to add new components:

```bash
# Add a new component
npx @ngzard/ui add [component-name]

# Examples
npx @ngzard/ui add input
npx @ngzard/ui add dialog
npx @ngzard/ui add table
```

All components will automatically use your custom design tokens.

## 🎨 Customizing Design Tokens

The design system is defined in `src/styles.css` with CSS custom properties:

```css
:root {
  /* Core Colors - Update these to match your brand */
  --space-cadet-500: #212741;
  --vista-blue-500: #8BACE3;
  --tiffany-blue-500: #7DCACA;
  /* ... more tokens */
}
```

### Key Files
- `src/styles.css` - Design token definitions
- `tokens 1.json` - Original design token source
- `components.json` - ZardUI configuration
- `src/app/demo.component.ts` - Demo showcase

## 📁 Project Structure

```
src/
├── app/
│   ├── shared/
│   │   ├── components/     # ZardUI components
│   │   └── utils/         # Utility functions
│   ├── demo.component.ts  # Design system demo
│   ├── app.component.ts   # Root component
│   └── ...
├── styles.css            # Design tokens & global styles
└── ...
```

## 🌓 Theme Support

The boilerplate includes light and dark theme support:

```html
<!-- Toggle dark theme -->
<html class="dark">
```

Dark theme automatically adjusts:
- Background colors to Space Cadet palette
- Text colors for optimal contrast  
- Component states and borders
- Accent colors for dark environments

## 🎪 Demo Features

The included demo showcases:
- **Typography Scale** - All text styles and sizes
- **Color Palette** - Interactive color swatches
- **Button Variants** - All button types and states
- **Card Components** - Different color schemes
- **Theme Toggle** - Light/dark mode examples

## 📦 Production Build

Build for production with:

```bash
npm run build
```

The build includes:
- Tree-shaken bundles
- Optimized CSS with design tokens
- SSR-ready output
- Performance optimized assets

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Angular](https://angular.dev) - The web framework
- [ZardUI](https://zardui.com) - Component library (shadcn/ui for Angular)
- [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS framework
- [Source Sans Pro](https://fonts.google.com/specimen/Source+Sans+Pro) - Typography

---

## 🔗 Links

- [Demo]() - Live demo (coming soon)
- [ZardUI Documentation](https://zardui.com/docs)
- [Angular Documentation](https://angular.dev)

Built with ❤️ using Angular, ZardUI, and custom design tokens.