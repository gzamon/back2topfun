# ScrollBuddy - HTML/CSS/JS Usage Guide

ScrollBuddy can be used in any HTML page without build tools or complex setup.

## 🚀 Quick Start

### Method 1: CDN Import (Recommended)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ScrollBuddy Example</title>
    <style>
        body {
            height: 300vh;
            font-family: 'Arial', sans-serif;
            padding: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }
        .content {
            max-width: 800px;
            margin: 0 auto;
            line-height: 1.6;
        }
        h1 { font-size: 3rem; margin-bottom: 2rem; }
        p { font-size: 1.2rem; margin-bottom: 1.5rem; }
    </style>
</head>
<body>
    <div class="content">
        <h1>🚀 ScrollBuddy Demo</h1>
        <p>Scroll down to see the ScrollBuddy button in action!</p>
        <p>ScrollBuddy is a beautiful, customizable scroll-to-top button component.</p>
        
        <!-- More content -->
        <div style="margin-top: 100vh;">
            <h2>Keep scrolling...</h2>
            <p>ScrollBuddy will automatically appear when you scroll to a certain position.</p>
        </div>
        
        <div style="margin-top: 100vh;">
            <h2>Almost at the bottom!</h2>
            <p>Click the button in the bottom right corner to quickly return to the top.</p>
        </div>
    </div>

    <!-- ScrollBuddy Container -->
    <div id="back2topfun-container"></div>

    <!-- Dependencies -->
    <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
    <script src="https://unpkg.com/framer-motion@11/dist/framer-motion.umd.js"></script>
    
    <!-- ScrollBuddy -->
    <script src="https://unpkg.com/back2topfun@latest/dist/index.umd.min.js"></script>

    <script>
        // Get ScrollBuddy component
        const { ScrollBuddy } = window.ScrollBuddy;
        const { createElement } = React;
        const { createRoot } = ReactDOM;

        // Create ScrollBuddy instance
        function App() {
            return createElement(ScrollBuddy, {
                effect: 'bounce',        // Animation effect
                theme: 'primary',        // Theme color
                size: 'medium',          // Button size
                position: 'bottom-right', // Position
                showAt: 300,             // Show after scrolling pixels
                smooth: true,            // Smooth scrolling
                duration: 800            // Scroll animation duration
            });
        }

        // Render to page
        const container = document.getElementById('back2topfun-container');
        const root = createRoot(container);
        root.render(createElement(App));
    </script>
</body>
</html>
```

### Method 2: Local File Import

1. **Download Files**
   ```bash
   # Download ScrollBuddy UMD file
   curl -o back2topfun.min.js https://unpkg.com/back2topfun@latest/dist/index.umd.min.js
   ```

2. **HTML Structure**
   ```html
   <!DOCTYPE html>
   <html lang="en">
   <head>
       <meta charset="UTF-8">
       <meta name="viewport" content="width=device-width, initial-scale=1.0">
       <title>ScrollBuddy Local Example</title>
   </head>
   <body>
       <!-- Your content -->
       <div style="height: 200vh;">
           <h1>Scroll to see the effect</h1>
       </div>

       <!-- ScrollBuddy container -->
       <div id="back2topfun"></div>

       <!-- Local file imports -->
       <script src="./react.production.min.js"></script>
       <script src="./react-dom.production.min.js"></script>
       <script src="./framer-motion.umd.js"></script>
       <script src="./back2topfun.min.js"></script>

       <script>
           const { ScrollBuddy } = window.ScrollBuddy;
           const { createElement } = React;
           const { createRoot } = ReactDOM;

           const root = createRoot(document.getElementById('back2topfun'));
           root.render(createElement(ScrollBuddy, {
               effect: 'slide',
               theme: 'success',
               size: 'large'
           }));
       </script>
   </body>
   </html>
   ```

## ⚙️ Configuration Options

### Basic Configuration

```javascript
createElement(ScrollBuddy, {
    // Animation effect
    effect: 'bounce',           // 'fade', 'slide', 'bounce', 'rotate', 'scale', 'pulse', 'swing', 'flip', 'zoom', 'elastic'
    
    // Theme color
    theme: 'primary',           // 'primary', 'secondary', 'success', 'warning', 'danger', 'dark', 'light'
    
    // Button size
    size: 'medium',             // 'small', 'medium', 'large'
    
    // Button position
    position: 'bottom-right',   // 'bottom-right', 'bottom-left', 'top-right', 'top-left'
    
    // Show threshold (scroll pixels)
    showAt: 300,
    
    // Smooth scrolling
    smooth: true,
    
    // Scroll animation duration (milliseconds)
    duration: 500,
    
    // Scroll offset
    offset: 0
});
```

### Advanced Configuration

```javascript
createElement(ScrollBuddy, {
    effect: 'elastic',
    theme: 'primary',
    size: 'large',
    position: 'bottom-right',
    
    // Custom styles
    className: 'my-custom-scroll-button',
    style: {
        backgroundColor: '#ff6b6b',
        borderRadius: '50%',
        boxShadow: '0 8px 25px rgba(255, 107, 107, 0.3)'
    },
    
    // Custom click event
    onClick: function() {
        console.log('Custom scroll event triggered!');
        // You can add custom logic here
        // Such as analytics, animations, etc.
    }
});
```

## 🎨 Animation Effects Showcase

### 1. Fade In/Out (fade)
```javascript
createElement(ScrollBuddy, { effect: 'fade', theme: 'primary' })
```

### 2. Slide (slide)
```javascript
createElement(ScrollBuddy, { effect: 'slide', theme: 'secondary' })
```

### 3. Bounce (bounce)
```javascript
createElement(ScrollBuddy, { effect: 'bounce', theme: 'success' })
```

### 4. Rotate (rotate)
```javascript
createElement(ScrollBuddy, { effect: 'rotate', theme: 'warning' })
```

### 5. Scale (scale)
```javascript
createElement(ScrollBuddy, { effect: 'scale', theme: 'danger' })
```

### 6. Pulse (pulse)
```javascript
createElement(ScrollBuddy, { effect: 'pulse', theme: 'dark' })
```

### 7. Swing (swing)
```javascript
createElement(ScrollBuddy, { effect: 'swing', theme: 'light' })
```

### 8. Flip (flip)
```javascript
createElement(ScrollBuddy, { effect: 'flip', theme: 'primary' })
```

### 9. Zoom (zoom)
```javascript
createElement(ScrollBuddy, { effect: 'zoom', theme: 'secondary' })
```

### 10. Elastic (elastic)
```javascript
createElement(ScrollBuddy, { effect: 'elastic', theme: 'success' })
```

## 🎯 Theme Colors

```javascript
// Primary theme (blue)
createElement(ScrollBuddy, { theme: 'primary' })

// Secondary theme (gray)
createElement(ScrollBuddy, { theme: 'secondary' })

// Success theme (green)
createElement(ScrollBuddy, { theme: 'success' })

// Warning theme (orange)
createElement(ScrollBuddy, { theme: 'warning' })

// Danger theme (red)
createElement(ScrollBuddy, { theme: 'danger' })

// Dark theme
createElement(ScrollBuddy, { theme: 'dark' })

// Light theme
createElement(ScrollBuddy, { theme: 'light' })
```

## 📱 Multiple Buttons

You can use multiple ScrollBuddy buttons on the same page:

```html
<div id="button1"></div>
<div id="button2"></div>

<script>
    const { ScrollBuddy } = window.ScrollBuddy;
    const { createElement } = React;
    const { createRoot } = ReactDOM;

    // First button - bottom right
    const root1 = createRoot(document.getElementById('button1'));
    root1.render(createElement(ScrollBuddy, {
        effect: 'bounce',
        theme: 'primary',
        position: 'bottom-right',
        showAt: 300
    }));

    // Second button - bottom left
    const root2 = createRoot(document.getElementById('button2'));
    root2.render(createElement(ScrollBuddy, {
        effect: 'slide',
        theme: 'secondary',
        position: 'bottom-left',
        showAt: 600
    }));
</script>
```

## 🔧 Custom Styling

### CSS Customization

```html
<style>
.my-custom-scroll-button {
    /* Custom styles */
    background: linear-gradient(45deg, #ff6b6b, #feca57) !important;
    border: 2px solid #fff !important;
    box-shadow: 0 10px 30px rgba(0,0,0,0.2) !important;
}

.my-custom-scroll-button:hover {
    transform: scale(1.1) !important;
    box-shadow: 0 15px 40px rgba(0,0,0,0.3) !important;
}
</style>

<script>
    createElement(ScrollBuddy, {
        className: 'my-custom-scroll-button',
        effect: 'elastic',
        theme: 'primary'
    });
</script>
```

### Inline Styles

```javascript
createElement(ScrollBuddy, {
    style: {
        backgroundColor: '#6c5ce7',
        color: '#fff',
        borderRadius: '15px',
        padding: '15px',
        fontSize: '18px',
        boxShadow: '0 8px 25px rgba(108, 92, 231, 0.4)',
        border: 'none'
    },
    effect: 'bounce'
});
```

## 🌐 Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Opera 47+

## 📦 File Size

- **UMD Minified**: ~15KB gzipped
- **Total Dependencies**: ~45KB gzipped (React + ReactDOM + Framer Motion)

## 🚨 Common Issues

### Q: Button not showing?
A: Ensure the page has sufficient scroll height and the `showAt` value is set appropriately.

### Q: Animations not smooth?
A: Check if Framer Motion library is properly imported.

### Q: Styles being overridden?
A: Use `!important` or increase CSS selector specificity.

### Q: Multiple buttons conflicting?
A: Use different container elements and configurations for each button.

## 💡 Best Practices

1. **Performance**: Use minified version in production
2. **User Experience**: Set appropriate `showAt` value (recommended 300-500px)
3. **Visual Design**: Choose colors and animations that match your website theme
4. **Responsive**: Consider using smaller button sizes on mobile devices
5. **Accessibility**: Ensure buttons have sufficient contrast and click area

## 📞 Technical Support

If you encounter issues during usage, please:

1. Check browser console for error messages
2. Confirm all dependency libraries are properly loaded
3. Check our [GitHub Issues](https://github.com/gzamon/back2topfun/issues)
4. Submit a new Issue describing your problem