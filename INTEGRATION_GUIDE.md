# Interactive Index Component - Integration Guide

## 📋 Table of Contents
- [Overview](#overview)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Component API](#component-api)
- [Usage Examples](#usage-examples)
- [Customization](#customization)
- [Advanced Usage](#advanced-usage)
- [Troubleshooting](#troubleshooting)

---

## Overview

The **InteractiveIndex** component is a production-ready, fully interactive Table of Contents (TOC) designed for documentation sites, knowledge bases, or any content-heavy application. It features:

- ✅ **Collapsible sections** with smooth animations
- ✅ **Real-time search** filtering
- ✅ **Smooth scroll navigation** to anchored sections
- ✅ **Two display modes**: Sidebar and Top Navigation
- ✅ **TypeScript support** with full type definitions
- ✅ **Two styling options**: Tailwind CSS and CSS Modules
- ✅ **Responsive design** for mobile and desktop
- ✅ **Accessible** with keyboard navigation support

---

## Installation

### Prerequisites

```bash
# Node.js 16+ and npm/yarn/pnpm
node --version  # v16.0.0 or higher
```

### Step 1: Copy the Component Files

Copy the following files to your project:

```
src/
├── types/
│   └── toc.types.ts
├── data/
│   └── plenikaIndex.ts
├── components/
│   ├── InteractiveIndex.tsx          # Tailwind version
│   ├── InteractiveIndexCSS.tsx       # CSS Modules version
│   ├── InteractiveIndex.module.css   # CSS Modules styles
│   └── MockContent.tsx               # Test content (optional)
```

### Step 2: Install Dependencies

#### For Tailwind CSS Version:

```bash
npm install react react-dom
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Update `tailwind.config.js`:

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

#### For CSS Modules Version:

```bash
npm install react react-dom
# CSS Modules are supported by default in Vite, CRA, and Next.js
```

### Step 3: Add to Your App

```tsx
import { InteractiveIndex } from './components/InteractiveIndex';

function App() {
  return (
    <div>
      <InteractiveIndex mode="sidebar" />
      <main className="ml-80">
        {/* Your content here */}
      </main>
    </div>
  );
}
```

---

## Quick Start

### Basic Sidebar Usage

```tsx
import { InteractiveIndex } from './components/InteractiveIndex';

export default function MyDocsSite() {
  return (
    <div className="flex">
      {/* Table of Contents - Sidebar */}
      <InteractiveIndex
        mode="sidebar"
        collapseAll={true}
        enableSearch={true}
      />

      {/* Main Content - Offset for sidebar */}
      <main className="ml-80 p-8">
        <section id="definicion-proyecto">
          <h1>1. Definición del proyecto</h1>
          <p>Your content here...</p>
        </section>

        <section id="ubicacion">
          <h2>Ubicación</h2>
          <p>More content...</p>
        </section>
      </main>
    </div>
  );
}
```

### Top Navigation Usage

```tsx
import { InteractiveIndex } from './components/InteractiveIndex';

export default function MyDocsSite() {
  return (
    <div>
      {/* Table of Contents - Top */}
      <InteractiveIndex
        mode="top"
        collapseAll={false}
        enableSearch={true}
      />

      {/* Main Content */}
      <main className="p-8">
        <section id="definicion-proyecto">
          <h1>1. Definición del proyecto</h1>
          <p>Your content here...</p>
        </section>
      </main>
    </div>
  );
}
```

---

## Component API

### `InteractiveIndex` Props

```typescript
interface InteractiveIndexProps {
  /**
   * Display mode: sidebar (fixed left) or top (full width)
   * @default 'sidebar'
   */
  mode?: 'sidebar' | 'top';

  /**
   * Whether all sections start collapsed
   * @default true
   */
  collapseAll?: boolean;

  /**
   * Additional CSS classes for custom styling
   * @default ''
   */
  className?: string;

  /**
   * Enable/disable the search functionality
   * @default true
   */
  enableSearch?: boolean;

  /**
   * Custom data structure (optional)
   * @default plenikaIndexData
   */
  data?: TocItem[];
}
```

### `TocItem` Data Structure

```typescript
interface TocItem {
  id: string;           // Anchor ID (must match your HTML section IDs)
  title: string;        // Display text
  level: number;        // Hierarchy level (1, 2, 3...)
  children?: TocItem[]; // Nested items
}
```

---

## Usage Examples

### Example 1: Sidebar with Custom Data

```tsx
import { InteractiveIndex } from './components/InteractiveIndex';
import { TocItem } from './types/toc.types';

const myCustomIndex: TocItem[] = [
  {
    id: 'introduction',
    title: 'Introduction',
    level: 1,
    children: [
      {
        id: 'getting-started',
        title: 'Getting Started',
        level: 2,
        children: []
      }
    ]
  },
  {
    id: 'api-reference',
    title: 'API Reference',
    level: 1,
    children: []
  }
];

export default function CustomDocs() {
  return (
    <>
      <InteractiveIndex
        mode="sidebar"
        data={myCustomIndex}
        className="custom-toc"
      />

      <main className="ml-80">
        <section id="introduction">
          <h1>Introduction</h1>
          <div id="getting-started">
            <h2>Getting Started</h2>
          </div>
        </section>

        <section id="api-reference">
          <h1>API Reference</h1>
        </section>
      </main>
    </>
  );
}
```

### Example 2: Top Navigation with All Sections Expanded

```tsx
export default function ExpandedTopNav() {
  return (
    <>
      <InteractiveIndex
        mode="top"
        collapseAll={false}  // Start with everything expanded
        enableSearch={false}  // Disable search
      />

      <main className="container mx-auto p-8">
        {/* Your content */}
      </main>
    </>
  );
}
```

### Example 3: Next.js Integration

```tsx
// app/docs/layout.tsx
import { InteractiveIndex } from '@/components/InteractiveIndex';

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      <InteractiveIndex mode="sidebar" />

      <main className="ml-80 flex-1 p-8">
        {children}
      </main>
    </div>
  );
}

// app/docs/page.tsx
export default function DocsPage() {
  return (
    <>
      <section id="definicion-proyecto">
        <h1>Documentation</h1>
      </section>
      {/* More sections */}
    </>
  );
}
```

### Example 4: CSS Modules Version

```tsx
import { InteractiveIndexCSS } from './components/InteractiveIndexCSS';

export default function MyApp() {
  return (
    <div>
      {/* Use the CSS Modules version instead of Tailwind */}
      <InteractiveIndexCSS
        mode="sidebar"
        collapseAll={true}
      />

      <main style={{ marginLeft: '320px' }}>
        {/* Your content */}
      </main>
    </div>
  );
}
```

---

## Customization

### Styling with Tailwind

Override styles by passing custom classes:

```tsx
<InteractiveIndex
  className="custom-shadow custom-border"
  mode="sidebar"
/>
```

Add to your CSS:

```css
.custom-shadow {
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

.custom-border {
  border-right: 3px solid #3b82f6;
}
```

### Customizing Colors

**Tailwind version** - Override Tailwind classes in your config:

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          // ... your custom colors
        }
      }
    }
  }
}
```

**CSS Modules version** - Edit `InteractiveIndex.module.css`:

```css
.sectionButton:hover {
  background-color: #your-custom-color;
}
```

### Changing Width

**Sidebar mode:**

```tsx
// In your component
<InteractiveIndex
  mode="sidebar"
  className="w-96"  // Tailwind: 384px width
/>

<main className="ml-96"> {/* Match the sidebar width */}
  {/* Content */}
</main>
```

**For CSS Modules:**

```css
/* InteractiveIndex.module.css */
.interactiveIndex.sidebar {
  width: 384px; /* Custom width */
}
```

---

## Advanced Usage

### Dynamic Content Loading

```tsx
import { useState, useEffect } from 'react';
import { InteractiveIndex } from './components/InteractiveIndex';
import { TocItem } from './types/toc.types';

export default function DynamicDocs() {
  const [tocData, setTocData] = useState<TocItem[]>([]);

  useEffect(() => {
    // Fetch TOC data from API
    fetch('/api/toc')
      .then(res => res.json())
      .then(data => setTocData(data));
  }, []);

  return (
    <>
      <InteractiveIndex
        data={tocData}
        mode="sidebar"
      />
      <main className="ml-80">
        {/* Dynamic content */}
      </main>
    </>
  );
}
```

### Auto-Generate TOC from HTML

```tsx
import { useEffect, useState } from 'react';
import { TocItem } from './types/toc.types';

function generateTocFromDOM(): TocItem[] {
  const headings = document.querySelectorAll('h1, h2, h3');
  const toc: TocItem[] = [];

  headings.forEach((heading) => {
    const level = parseInt(heading.tagName.substring(1));
    const id = heading.id || heading.textContent?.toLowerCase().replace(/\s+/g, '-') || '';

    if (!heading.id) {
      heading.id = id; // Set ID if not present
    }

    toc.push({
      id,
      title: heading.textContent || '',
      level,
      children: []
    });
  });

  return toc;
}

export default function AutoGeneratedToc() {
  const [tocData, setTocData] = useState<TocItem[]>([]);

  useEffect(() => {
    // Generate after content loads
    const toc = generateTocFromDOM();
    setTocData(toc);
  }, []);

  return (
    <>
      <InteractiveIndex data={tocData} mode="sidebar" />
      <main className="ml-80">
        {/* Your content with h1, h2, h3 tags */}
      </main>
    </>
  );
}
```

### Responsive Mobile Version

```tsx
import { useState } from 'react';
import { InteractiveIndex } from './components/InteractiveIndex';

export default function ResponsiveDocs() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="md:hidden fixed top-4 left-4 z-50 bg-blue-600 text-white p-2 rounded"
      >
        ☰ Menu
      </button>

      {/* TOC - Hidden on mobile unless menu open */}
      <div className={`${isMobileMenuOpen ? 'block' : 'hidden'} md:block`}>
        <InteractiveIndex mode="sidebar" />
      </div>

      {/* Content */}
      <main className="md:ml-80 p-4">
        {/* Your content */}
      </main>

      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}
```

---

## Troubleshooting

### Issue: Smooth Scroll Not Working

**Solution:** Ensure your HTML sections have matching IDs:

```tsx
// TOC data
{ id: 'my-section', title: 'My Section', level: 1 }

// HTML
<section id="my-section"> {/* ✅ ID matches */}
  <h1>My Section</h1>
</section>
```

### Issue: Search Not Filtering

**Solution:** Make sure `enableSearch={true}` is set and your `TocItem` titles contain searchable text.

### Issue: Styles Not Applying (Tailwind)

**Solution:** Verify Tailwind is properly configured:

1. Check `tailwind.config.js` content paths
2. Import Tailwind in your main CSS:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```
3. Restart your dev server

### Issue: CSS Modules Not Working

**Solution:** Ensure your build tool supports CSS Modules:

- **Vite**: Supported by default (`.module.css` extension)
- **Create React App**: Supported by default
- **Next.js**: Supported by default
- **Webpack**: Configure `css-loader` with `modules: true`

### Issue: Section Not Scrolling into View

**Solution:** Add `scroll-margin-top` to account for fixed headers:

```css
section {
  scroll-margin-top: 80px; /* Height of fixed header */
}
```

Or in Tailwind:

```tsx
<section id="my-section" className="scroll-mt-20">
  {/* Content */}
</section>
```

---

## Best Practices

### 1. **Consistent ID Naming**
Use kebab-case for all IDs:
```tsx
{ id: 'my-section-name', ... }  // ✅ Good
{ id: 'My Section Name', ... }  // ❌ Bad
```

### 2. **Semantic HTML**
Use proper heading hierarchy:
```html
<h1>Main Title</h1>
  <h2>Subsection</h2>
    <h3>Sub-subsection</h3>
```

### 3. **Performance**
For large TOCs (100+ items), consider virtualizing the list with `react-window` or `react-virtual`.

### 4. **Accessibility**
- Ensure all interactive elements are keyboard accessible
- Use semantic HTML (`<nav>`, `<button>`, etc.)
- Test with screen readers

### 5. **Mobile Optimization**
- Use a hamburger menu for mobile devices
- Consider a floating action button (FAB) to toggle TOC
- Test on various screen sizes

---

## Full Example: Documentation Site

```tsx
// DocsLayout.tsx
import { InteractiveIndex } from './components/InteractiveIndex';
import { plenikaIndexData } from './data/plenikaIndex';

export default function DocsLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="fixed top-0 left-80 right-0 bg-white shadow-sm z-30 h-16">
        <div className="flex items-center justify-between px-8 h-full">
          <h1 className="text-xl font-bold">Plenika Documentation</h1>
          <nav>
            <a href="/" className="text-blue-600">Home</a>
          </nav>
        </div>
      </header>

      {/* Table of Contents */}
      <InteractiveIndex
        mode="sidebar"
        data={plenikaIndexData}
        collapseAll={true}
        enableSearch={true}
      />

      {/* Main Content */}
      <main className="ml-80 pt-16">
        <article className="max-w-4xl mx-auto px-8 py-12">
          <section id="definicion-proyecto" className="scroll-mt-20 mb-16">
            <h1 className="text-4xl font-bold mb-6">
              1. Definición del proyecto
            </h1>
            <p className="text-lg text-gray-700 leading-relaxed">
              Plenika es un proyecto integral...
            </p>

            <div id="ubicacion" className="scroll-mt-20 mt-8">
              <h2 className="text-2xl font-semibold mb-4">Ubicación</h2>
              <p>Detalles de ubicación...</p>
            </div>
          </section>

          {/* More sections */}
        </article>
      </main>

      {/* Footer */}
      <footer className="ml-80 bg-gray-100 py-8 mt-16">
        <div className="max-w-4xl mx-auto px-8 text-center text-gray-600">
          <p>&copy; 2024 Plenika. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
```

---

## Additional Resources

- **React Documentation**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **TypeScript**: https://www.typescriptlang.org
- **Smooth Scroll Polyfill**: https://github.com/iamdustan/smoothscroll

---

## License

This component is provided as-is for use in your projects. Feel free to modify and adapt to your needs.

---

## Support

For questions or issues:
1. Check this integration guide
2. Review the TypeScript types in `toc.types.ts`
3. Examine the example implementations

Happy coding! 🚀
