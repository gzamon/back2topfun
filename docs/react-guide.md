# Back2Top - React Usage Guide

Back2Top is a beautiful, customizable scroll-to-top button component designed specifically for React applications.

## 🚀 Quick Start

### Installation

```bash
# npm
npm install back2topfun

# yarn
yarn add back2topfun

# pnpm
pnpm add back2topfun
```

### Basic Usage

```jsx
import React from 'react';
import { Back2Top } from 'back2topfun';

function App() {
  return (
    <div>
      {/* Your page content */}
      <div style={{ height: '200vh' }}>
        <h1>Scroll down to see Back2Top in action!</h1>
        <p>This is your page content...</p>
      </div>
      
      {/* Back2Top component */}
      <Back2Top 
        effect="bounce"
        theme="primary"
        size="medium"
        position="bottom-right"
      />
    </div>
  );
}

export default App;
```

## 📦 TypeScript Support

Back2Top fully supports TypeScript with complete type definitions:

```tsx
import React from 'react';
import { Back2Top, Back2TopProps } from 'back2topfun';

const MyComponent: React.FC = () => {
  const back2topConfig: Back2TopProps = {
    effect: 'elastic',
    theme: 'success',
    size: 'large',
    position: 'bottom-left',
    showAt: 400,
    smooth: true,
    duration: 600,
    offset: 0,
    className: 'my-scroll-button',
    style: {
      backgroundColor: '#custom-color'
    },
    onClick: () => {
      console.log('Back2Top clicked!');
    }
  };

  return (
    <div>
      {/* Content */}
      <Back2Top {...back2topConfig} />
    </div>
  );
};

export default MyComponent;
```

## ⚙️ Configuration Options

### Complete Props List

```tsx
interface Back2TopProps {
  // Animation effect
  effect?: 'fade' | 'slide' | 'bounce' | 'rotate' | 'scale' | 'pulse' | 'swing' | 'flip' | 'zoom' | 'elastic';
  
  // Theme color
  theme?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'dark' | 'light';
  
  // Button size
  size?: 'small' | 'medium' | 'large';
  
  // Button position
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  
  // Show threshold (scroll pixels)
  showAt?: number;
  
  // Smooth scrolling
  smooth?: boolean;
  
  // Scroll animation duration (milliseconds)
  duration?: number;
  
  // Scroll offset
  offset?: number;
  
  // Custom CSS class name
  className?: string;
  
  // Inline styles
  style?: React.CSSProperties;
  
  // Custom click event
  onClick?: () => void;
}
```

### Default Values

```tsx
const defaultProps: Back2TopProps = {
  effect: 'fade',
  theme: 'primary',
  size: 'medium',
  position: 'bottom-right',
  showAt: 300,
  smooth: true,
  duration: 500,
  offset: 0
};
```

## 🎨 Animation Effect Examples

### 1. Fade In/Out Effect
```jsx
<Back2Top effect="fade" theme="primary" />
```

### 2. Slide Effect
```jsx
<Back2Top effect="slide" theme="secondary" />
```

### 3. Bounce Effect
```jsx
<Back2Top effect="bounce" theme="success" />
```

### 4. Rotate Effect
```jsx
<Back2Top effect="rotate" theme="warning" />
```

### 5. Scale Effect
```jsx
<Back2Top effect="scale" theme="danger" />
```

### 6. Pulse Effect
```jsx
<Back2Top effect="pulse" theme="dark" />
```

### 7. Swing Effect
```jsx
<Back2Top effect="swing" theme="light" />
```

### 8. Flip Effect
```jsx
<Back2Top effect="flip" theme="primary" />
```

### 9. Zoom Effect
```jsx
<Back2Top effect="zoom" theme="secondary" />
```

### 10. Elastic Effect
```jsx
<Back2Top effect="elastic" theme="success" />
```

## 🎯 Advanced Usage

### Custom Styling

```jsx
import React from 'react';
import { Back2Top } from 'back2topfun';
import './CustomScrollButton.css'; // Custom style file

function CustomStyledButton() {
  return (
    <Back2Top
      effect="elastic"
      theme="primary"
      className="custom-scroll-button"
      style={{
        backgroundColor: '#6c5ce7',
        borderRadius: '20px',
        boxShadow: '0 10px 30px rgba(108, 92, 231, 0.3)',
        padding: '15px 20px'
      }}
    />
  );
}
```

### Custom Click Event

```jsx
import React from 'react';
import { Back2Top } from 'back2topfun';

function CustomClickHandler() {
  const handleScrollClick = () => {
    // Custom logic
    console.log('Starting scroll to top');
    
    // Can add analytics tracking
    if (typeof gtag !== 'undefined') {
      gtag('event', 'scroll_to_top', {
        event_category: 'engagement',
        event_label: 'scroll_buddy_click'
      });
    }
    
    // Or other custom behaviors
    // Note: If onClick is provided, you need to handle scrolling manually
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <Back2Top
      effect="bounce"
      theme="success"
      onClick={handleScrollClick}
    />
  );
}
```

### Conditional Rendering

```jsx
import React, { useState, useEffect } from 'react';
import { Back2Top } from 'back2topfun';

function ConditionalBack2Top() {
  const [showBack2Top, setShowBack2Top] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Custom display logic
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      // Only show when page is scrolled more than 50%
      const scrollPercentage = scrollTop / (documentHeight - windowHeight);
      setShowBack2Top(scrollPercentage > 0.5);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div>
      {/* Content */}
      {showBack2Top && (
        <Back2Top
          effect="slide"
          theme="primary"
          size="large"
        />
      )}
    </div>
  );
}
```

### Multiple Buttons

```jsx
import React from 'react';
import { Back2Top } from 'back2topfun';

function MultipleScrollButtons() {
  return (
    <div>
      {/* Page content */}
      <div style={{ height: '300vh' }}>
        <h1>Multiple Back2Top Buttons Example</h1>
      </div>
      
      {/* Primary button - bottom right */}
      <Back2Top
        effect="bounce"
        theme="primary"
        position="bottom-right"
        showAt={300}
        size="medium"
      />
      
      {/* Secondary button - bottom left, shows when scrolled more */}
      <Back2Top
        effect="slide"
        theme="secondary"
        position="bottom-left"
        showAt={800}
        size="small"
      />
    </div>
  );
}
```

## 🔧 Integration with Other Libraries

### React Router Integration

```jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Back2Top } from 'back2topfun';

function App() {
  return (
    <Router>
      <div>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          {/* Other routes */}
        </Routes>
        
        {/* Global Back2Top */}
        <Back2Top
          effect="fade"
          theme="primary"
          position="bottom-right"
        />
      </div>
    </Router>
  );
}
```

### State Management Integration

```jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Back2Top } from 'back2topfun';

function ConnectedBack2Top() {
  const theme = useSelector(state => state.ui.theme);
  const dispatch = useDispatch();

  const handleClick = () => {
    dispatch({ type: 'TRACK_SCROLL_TO_TOP' });
  };

  return (
    <Back2Top
      effect="elastic"
      theme={theme}
      onClick={handleClick}
    />
  );
}
```

### Styled Components Integration

```jsx
import React from 'react';
import styled from 'styled-components';
import { Back2Top } from 'back2topfun';

const StyledBack2Top = styled(Back2Top)`
  background: linear-gradient(45deg, #ff6b6b, #feca57);
  border-radius: 50%;
  box-shadow: 0 8px 25px rgba(255, 107, 107, 0.3);
  
  &:hover {
    transform: scale(1.1);
    box-shadow: 0 12px 35px rgba(255, 107, 107, 0.4);
  }
`;

function StyledExample() {
  return (
    <StyledBack2Top
      effect="bounce"
      theme="primary"
    />
  );
}
```

## 🎭 Animation Customization

### CSS Variables Customization

```css
/* In your CSS file */
.back2topfun-custom {
  --back2topfun-primary: #your-color;
  --back2topfun-shadow: 0 8px 25px rgba(0,0,0,0.15);
  --back2topfun-hover-scale: 1.1;
  --back2topfun-border-radius: 12px;
}
```

```jsx
<Back2Top
  className="back2topfun-custom"
  effect="scale"
  theme="primary"
/>
```

### Framer Motion Customization

```jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Back2Top } from 'back2topfun';

// If you need more complex animations, you can wrap Back2Top
const AnimatedBack2Top = motion(Back2Top);

function CustomAnimatedButton() {
  return (
    <AnimatedBack2Top
      effect="bounce"
      theme="primary"
      initial={{ scale: 0, rotate: 180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ duration: 0.5, type: "spring" }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    />
  );
}
```

## 📱 Responsive Design

```jsx
import React, { useState, useEffect } from 'react';
import { Back2Top } from 'back2topfun';

function ResponsiveBack2Top() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <Back2Top
      effect="bounce"
      theme="primary"
      size={isMobile ? 'small' : 'medium'}
      position={isMobile ? 'bottom-right' : 'bottom-right'}
      showAt={isMobile ? 200 : 300}
    />
  );
}
```

## 🧪 Testing

### Jest Testing Example

```jsx
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Back2Top } from 'back2topfun';

describe('Back2Top', () => {
  test('renders scroll button', () => {
    render(<Back2Top />);
    // Test logic
  });

  test('calls onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<Back2Top onClick={handleClick} />);
    
    // Simulate scroll to show button
    Object.defineProperty(window, 'pageYOffset', {
      value: 400,
      writable: true
    });
    
    fireEvent.scroll(window);
    
    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    expect(handleClick).toHaveBeenCalled();
  });
});
```

## 🚀 Performance Optimization

### Lazy Loading

```jsx
import React, { lazy, Suspense } from 'react';

const Back2Top = lazy(() => import('back2topfun').then(module => ({ default: module.Back2Top })));

function LazyBack2Top() {
  return (
    <Suspense fallback={null}>
      <Back2Top effect="bounce" theme="primary" />
    </Suspense>
  );
}
```

### Debounce Optimization

```jsx
import React, { useMemo } from 'react';
import { Back2Top } from 'back2topfun';
import { debounce } from 'lodash';

function OptimizedBack2Top() {
  const debouncedClick = useMemo(
    () => debounce(() => {
      // Custom click logic
      console.log('Debounced scroll to top');
    }, 300),
    []
  );

  return (
    <Back2Top
      effect="bounce"
      theme="primary"
      onClick={debouncedClick}
    />
  );
}
```

## 🔍 Troubleshooting

### Common Issues

1. **Button not showing**
   ```jsx
   // Ensure page has enough scroll height
   <div style={{ height: '200vh' }}>Content</div>
   <Back2Top showAt={100} /> {/* Lower display threshold */}
   ```

2. **Style conflicts**
   ```jsx
   // Use more specific class names
   <Back2Top className="my-app-back2topfun" />
   ```

3. **TypeScript errors**
   ```tsx
   // Ensure correct type imports
   import { Back2Top, Back2TopProps } from 'back2topfun';
   ```

4. **Animation not smooth**
   ```jsx
   // Check if Framer Motion is properly installed
   npm install framer-motion
   ```

## 📚 Best Practices

1. **Performance**: Avoid complex calculations in scroll events
2. **User Experience**: Set appropriate `showAt` values
3. **Accessibility**: Ensure buttons have sufficient contrast
4. **Responsive**: Test button size and position on different devices
5. **Consistency**: Maintain consistent themes and animations throughout the app

## 🆕 Version Updates

Check [CHANGELOG.md](../lib/CHANGELOG.md) for the latest version updates.

## 🤝 Contributing

Contributions are welcome! Please check our contribution guidelines.

## 📄 License

MIT License - See LICENSE file for details.