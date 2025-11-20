# Interactive Table of Contents Component 🗂️

A production-ready, fully interactive React Table of Contents component with search, collapsible sections, and smooth scrolling navigation.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![React](https://img.shields.io/badge/react-18+-61dafb)
![TypeScript](https://img.shields.io/badge/typescript-5+-3178c6)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

- 🎯 **Smooth Scroll Navigation** - Click any item to smoothly scroll to the corresponding section
- 🔍 **Real-time Search** - Filter TOC items as you type
- 📂 **Collapsible Sections** - Accordion-style expandable/collapsible sections
- 🎨 **Dual Styling Options** - Choose between Tailwind CSS or CSS Modules
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- 🎭 **Two Display Modes** - Sidebar (fixed) or Top Navigation (full-width)
- ⚡ **TypeScript Support** - Full type definitions included
- ♿ **Accessible** - Keyboard navigation and screen reader friendly
- 🎨 **Customizable** - Easy to theme and style
- 🚀 **Production Ready** - Clean, modular, and well-documented code

## 📦 What's Included

```
src/
├── types/
│   └── toc.types.ts                    # TypeScript interfaces
├── data/
│   └── plenikaIndex.ts                 # Sample TOC data structure
├── components/
│   ├── InteractiveIndex.tsx            # Main component (Tailwind)
│   ├── InteractiveIndexCSS.tsx         # Alternative (CSS Modules)
│   ├── InteractiveIndex.module.css     # CSS Modules styles
│   └── MockContent.tsx                 # Sample content sections
├── App.tsx                             # Demo application
└── INTEGRATION_GUIDE.md                # Detailed integration docs
```

## 🚀 Quick Start

### Installation

1. **Copy the component files** to your project
2. **Install dependencies**:

```bash
# For Tailwind CSS version
npm install react react-dom
npm install -D tailwindcss postcss autoprefixer

# For CSS Modules version (no additional deps needed)
npm install react react-dom
```

### Basic Usage

```tsx
import { InteractiveIndex } from './components/InteractiveIndex';

function App() {
  return (
    <div>
      {/* Table of Contents - Sidebar */}
      <InteractiveIndex
        mode="sidebar"
        collapseAll={true}
        enableSearch={true}
      />

      {/* Main Content */}
      <main className="ml-80">
        <section id="my-section">
          <h1>My Section</h1>
          <p>Content here...</p>
        </section>
      </main>
    </div>
  );
}
```

## 📖 Documentation

### Component Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `mode` | `'sidebar' \| 'top'` | `'sidebar'` | Display mode: fixed sidebar or top navigation |
| `collapseAll` | `boolean` | `true` | Whether sections start collapsed |
| `className` | `string` | `''` | Additional CSS classes |
| `enableSearch` | `boolean` | `true` | Enable/disable search functionality |
| `data` | `TocItem[]` | `plenikaIndexData` | Custom TOC data structure |

### Data Structure

```typescript
interface TocItem {
  id: string;           // Anchor ID (must match HTML section IDs)
  title: string;        // Display text
  level: number;        // Hierarchy level (1, 2, 3...)
  children?: TocItem[]; // Nested items
}
```

### Example Data

```typescript
const myTocData: TocItem[] = [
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
      },
      {
        id: 'installation',
        title: 'Installation',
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
```

## 🎨 Display Modes

### Sidebar Mode (Fixed)

```tsx
<InteractiveIndex mode="sidebar" />
<main className="ml-80">
  {/* Content with left margin for sidebar */}
</main>
```

### Top Navigation Mode (Full Width)

```tsx
<InteractiveIndex mode="top" />
<main>
  {/* Content below top navigation */}
</main>
```

## 🎯 Key Features Explained

### 1. Collapsible Sections

Sections automatically collapse/expand. Click any parent item to toggle its children.

```tsx
<InteractiveIndex
  collapseAll={true}  // Start collapsed
/>
```

Use the "Expandir todo" / "Colapsar todo" buttons to control all sections at once.

### 2. Real-time Search

Type in the search box to filter items. The component:
- Highlights matching items
- Auto-expands parent sections containing matches
- Hides non-matching items

```tsx
<InteractiveIndex
  enableSearch={true}  // Enable search
/>
```

### 3. Smooth Scroll Navigation

Click any TOC item to smoothly scroll to the corresponding section. Ensure your HTML sections have matching IDs:

```tsx
// TOC data
{ id: 'my-section', title: 'My Section', level: 1 }

// HTML content
<section id="my-section">
  <h1>My Section</h1>
</section>
```

## 🛠️ Customization

### Custom Styling (Tailwind)

```tsx
<InteractiveIndex
  className="shadow-2xl border-r-4 border-blue-500"
  mode="sidebar"
/>
```

### Custom Width

```tsx
// Wider sidebar
<InteractiveIndex className="w-96" mode="sidebar" />
<main className="ml-96">
  {/* Content */}
</main>
```

### Custom Colors (CSS Modules)

Edit `InteractiveIndex.module.css`:

```css
.sectionButton:hover {
  background-color: #your-color;
}

.sectionButton.level0 {
  background: linear-gradient(to right, #your-gradient);
}
```

## 📱 Responsive Design

The component works on all screen sizes. For mobile, consider adding a toggle button:

```tsx
const [menuOpen, setMenuOpen] = useState(false);

return (
  <>
    <button
      onClick={() => setMenuOpen(!menuOpen)}
      className="md:hidden"
    >
      ☰ Menu
    </button>

    <div className={menuOpen ? 'block' : 'hidden md:block'}>
      <InteractiveIndex mode="sidebar" />
    </div>
  </>
);
```

## 🔧 Advanced Usage

### Auto-Generate TOC from HTML

```typescript
function generateTocFromDOM(): TocItem[] {
  const headings = document.querySelectorAll('h1, h2, h3');
  return Array.from(headings).map(heading => ({
    id: heading.id || heading.textContent?.toLowerCase().replace(/\s+/g, '-') || '',
    title: heading.textContent || '',
    level: parseInt(heading.tagName.substring(1)),
    children: []
  }));
}

// Use in component
const [tocData, setTocData] = useState<TocItem[]>([]);

useEffect(() => {
  setTocData(generateTocFromDOM());
}, []);
```

### Dynamic Data Loading

```tsx
useEffect(() => {
  fetch('/api/toc')
    .then(res => res.json())
    .then(data => setTocData(data));
}, []);

return <InteractiveIndex data={tocData} />;
```

## 🧪 Testing the Component

The project includes `MockContent.tsx` with pre-built content sections corresponding to each TOC item. Run the demo:

```bash
npm install
npm run dev
```

Navigate to `http://localhost:5173` to see the component in action.

## 📚 Integration Examples

### Next.js App Router

```tsx
// app/docs/layout.tsx
import { InteractiveIndex } from '@/components/InteractiveIndex';

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <InteractiveIndex mode="sidebar" />
      <main className="ml-80 flex-1">{children}</main>
    </div>
  );
}
```

### React + Vite

```tsx
// src/App.tsx
import { InteractiveIndex } from './components/InteractiveIndex';
import './App.css';

function App() {
  return (
    <>
      <InteractiveIndex mode="sidebar" />
      <main className="ml-80">
        {/* Your content */}
      </main>
    </>
  );
}

export default App;
```

### Docusaurus

```tsx
// src/components/CustomTOC.tsx
import { InteractiveIndex } from './InteractiveIndex';
import { useDoc } from '@docusaurus/theme-common/internal';

export default function CustomTOC() {
  const { toc } = useDoc();

  const tocData = toc.map(item => ({
    id: item.id,
    title: item.value,
    level: item.level,
    children: []
  }));

  return <InteractiveIndex data={tocData} mode="sidebar" />;
}
```

## 🐛 Troubleshooting

### Smooth scroll not working?
- Ensure section IDs match TOC data IDs exactly
- Add `scroll-margin-top` to sections if you have a fixed header

### Tailwind styles not applying?
- Check `tailwind.config.js` content paths include component files
- Restart dev server after config changes

### Search not filtering?
- Verify `enableSearch={true}`
- Check that `TocItem` titles contain searchable text

See [INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md) for detailed troubleshooting.

## 📄 License

MIT License - Feel free to use in your projects!

## 🤝 Contributing

Contributions welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 📞 Support

For detailed integration instructions, see [INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md)

---

**Built with ❤️ for the React community**

Made for the Plenika project - Centro Integral de Salud y Movimiento
