# Back2Top

A beautiful, customizable scroll-to-top button component for React with multiple animation effects and themes.

## Features

- 🎨 Multiple animation effects (fade, slide, bounce, rotate, scale, etc.)
- 🎯 Customizable themes and colors
- 📱 Responsive design
- ⚡ Lightweight and performant
- 🔧 Highly configurable
- 🎭 Smooth animations with Framer Motion
- 📦 TypeScript support

## Installation

### NPM
```bash
npm install back2topfun
```

### Yarn
```bash
yarn add back2topfun
```

### CDN (UMD)
```html
<!-- React and ReactDOM (required) -->
<script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>

<!-- Framer Motion (required) -->
<script src="https://unpkg.com/framer-motion@11/dist/framer-motion.umd.js"></script>

<!-- Back2Top -->
<script src="https://unpkg.com/back2topfun@latest/dist/index.umd.min.js"></script>
```

## 🚀 Quick Start

### Basic Usage

```tsx
import React from 'react';
import { Back2Top } from 'back2topfun';

function App() {
  return (
    <div>
      {/* Your page content */}
      <div style={{ height: '200vh' }}>
        <h1>Scroll to see the effect</h1>
      </div>
      
      {/* Scroll button */}
      <Back2Top />
    </div>
  );
}

export default App;
```

### Custom Configuration

```tsx
import React from 'react';
import { Back2Top } from 'back2topfun';

function App() {
  const config = {
    // Animation configuration
    animationType: 'bounce',
    animationSpeed: 600,
    
    // Button styles
    buttonStyle: 'gradient',
    buttonShape: 'circle',
    buttonSize: 64,
    
    // Position configuration
    position: 'bottom-right',
    showAfterScroll: 200,
    
    // Color configuration
    colors: {
      background: '#6366f1', // indigo-500
      icon: '#ffffff',
      hover: '#4f46e5', // indigo-600
    },
    
    // Feature configuration
    showScrollProgress: true,
    enableKeyboardShortcut: true,
    smoothScrollDuration: 1000,
  };

  return (
    <div>
      <div style={{ height: '200vh' }}>
        <h1>Custom Scroll Button</h1>
      </div>
      
      <Back2Top 
        config={config}
        onClick={() => console.log('Scroll to top')}
        onShow={() => console.log('Button shown')}
        onHide={() => console.log('Button hidden')}
      />
    </div>
  );
}
```

## 🎛️ Configuration Options

### Back2TopProps

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `config` | `Partial<Back2TopConfig>` | `{}` | Button configuration options |
| `className` | `string` | `''` | Custom CSS class name |
| `style` | `React.CSSProperties` | `{}` | Custom inline styles |
| `onClick` | `() => void` | - | Click callback function |
| `onShow` | `() => void` | - | Button show callback |
| `onHide` | `() => void` | - | Button hide callback |

### Back2TopConfig

#### Animation Configuration

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `animationType` | `'smooth' \| 'bounce' \| 'elastic' \| 'spring' \| 'fade'` | `'smooth'` | Animation type |
| `animationSpeed` | `number` | `500` | Animation speed (milliseconds) |

#### Button Styles

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `buttonStyle` | `'solid' \| 'outline' \| 'gradient' \| 'neon' \| 'glassmorphism'` | `'gradient'` | Button style |
| `buttonShape` | `'circle' \| 'square' \| 'rounded' \| 'capsule'` | `'circle'` | Button shape |
| `buttonSize` | `number` | `56` | Button size (pixels) |

#### Position Configuration

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `position` | `'bottom-right' \| 'bottom-left' \| 'top-right' \| 'top-left' \| 'bottom-center' \| 'top-center'` | `'bottom-right'` | Button position |
| `showAfterScroll` | `number` | `100` | Show button after scrolling pixels |

#### Color Configuration

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `colors.background` | `string` | `'#a855f7'` | Background color |
| `colors.icon` | `string` | `'#ffffff'` | Icon color |
| `colors.hover` | `string` | `'#9333ea'` | Hover color |

#### Feature Configuration

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `showScrollProgress` | `boolean` | `true` | Show scroll progress |
| `enableKeyboardShortcut` | `boolean` | `true` | Enable keyboard shortcuts |
| `smoothScrollDuration` | `number` | `800` | Smooth scroll duration |

## 🎨 Style Examples

### Gradient Style
```tsx
<Back2Top 
  config={{
    buttonStyle: 'gradient',
    colors: {
      background: '#8b5cf6', // violet-500
      hover: '#7c3aed', // violet-600
      icon: '#ffffff'
    }
  }}
/>
```

### Neon Style
```tsx
<Back2Top 
  config={{
    buttonStyle: 'neon',
    colors: {
      background: '#06b6d4', // cyan-500
      icon: '#06b6d4',
      hover: '#0891b2' // cyan-600
    }
  }}
/>
```

### Glassmorphism Style
```tsx
<Back2Top 
  config={{
    buttonStyle: 'glassmorphism',
    colors: {
      background: '#3b82f6', // blue-500
      icon: '#ffffff',
      hover: '#2563eb' // blue-600
    }
  }}
/>
```

## ⌨️ Keyboard Shortcuts

When `enableKeyboardShortcut` is `true`, the following shortcuts are supported:

- `Home` - Scroll to top
- `Ctrl + ↑` - Scroll to top

## 🎯 Position Options

```tsx
// Bottom right (default)
<Back2Top config={{ position: 'bottom-right' }} />

// Bottom left
<Back2Top config={{ position: 'bottom-left' }} />

// Top right
<Back2Top config={{ position: 'top-right' }} />

// Top left
<Back2Top config={{ position: 'top-left' }} />

// Bottom center
<Back2Top config={{ position: 'bottom-center' }} />

// Top center
<Back2Top config={{ position: 'top-center' }} />
```

## 🔧 Advanced Usage

### Custom Styling

```tsx
<Back2Top 
  className="my-custom-button"
  style={{
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
    transform: 'rotate(45deg)'
  }}
  config={{
    buttonStyle: 'solid',
    buttonShape: 'square'
  }}
/>
```

### Event Handling

```tsx
<Back2Top 
  onClick={() => {
    // Custom click logic
    console.log('Starting scroll to top');
  }}
  onShow={() => {
    // Logic when button is shown
    console.log('Scroll button is now visible');
  }}
  onHide={() => {
    // Logic when button is hidden
    console.log('Scroll button is now hidden');
  }}
/>
```

## 📱 Responsive Design

```tsx
// Use smaller button on mobile devices
const isMobile = window.innerWidth < 768;

<Back2Top 
  config={{
    buttonSize: isMobile ? 48 : 64,
    position: isMobile ? 'bottom-center' : 'bottom-right'
  }}
/>
```

## 🛠️ Development

### Local Development

```bash
# Clone the repository
git clone https://github.com/gzamon/back2topfun.git


# Install dependencies
cd back2topfun
npm install

# Build the package
npm run build
```

### Build

```bash
npm run build
```

This will generate build files in the `dist` directory.

## 📋 Dependencies

### Peer Dependencies
- `react` >= 16.8.0
- `react-dom` >= 16.8.0  
- `framer-motion` >= 6.0.0

### Dependencies
- `clsx` - Conditional class name utility
- `tailwind-merge` - Tailwind CSS class name merging
- `lucide-react` - Icon library

## 🤝 Contributing

Contributions are welcome! Please check the [Contributing Guide](CONTRIBUTING.md) for more information.

## 📄 License

MIT © [gzamon](https://github.com/gzamon)

## 🔗 Related Links

- [GitHub Repository](https://github.com/gzamon/back2topfun)

- [Issue Tracker](https://github.com/gzamon/back2topfun/issues)
- [Changelog](CHANGELOG.md)

---

If this package helps you, please give it a ⭐️ to show your support!