# Gatsby 5 + SCSS + Tailwind CSS + Storybook + D3 + OpenLayers

A modern Gatsby 5 project template that integrates SCSS, Tailwind CSS v4, Storybook 8, D3.js, and OpenLayers for building data-rich, interactive web applications.

## 🚀 Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Gatsby | 5.13+ | React-based static site generator |
| React | 18.x | UI library |
| SCSS/Sass | Latest | CSS preprocessing with variables, mixins, nesting |
| Tailwind CSS | 3.4+ | Utility-first CSS framework |
| Storybook | 8.x | Component development and documentation |
| D3.js | 7.x | Data visualization library |
| OpenLayers | 10.x | Interactive maps |

## 📦 Prerequisites

- **Node.js 18+** (required by Gatsby 5)
- **npm** or **yarn**

## 🛠️ Installation

### 1. Clone or copy the project files

```bash
# If starting fresh, copy all files to your project directory
cd your-project-directory
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. Start development server

```bash
npm run develop
# or
yarn develop
```

Your site will be running at `http://localhost:8000`

### 4. Start Storybook

```bash
npm run storybook
# or
yarn storybook
```

Storybook will be running at `http://localhost:6006`

## 📁 Project Structure

```
├── .storybook/
│   ├── main.js              # Storybook webpack config
│   ├── preview.js           # Storybook global decorators/styles
│   └── storybook.css        # Tailwind CSS for Storybook
├── scripts/
│   └── generate-scss-tokens.js  # Token generator script
├── src/
│   ├── components/
│   │   ├── Button.jsx           # Button component
│   │   ├── Button.scss          # Button SCSS styles
│   │   ├── Button.stories.jsx   # Storybook stories
│   │   ├── BarChart.jsx         # D3.js chart component
│   │   ├── BarChart.scss
│   │   ├── BarChart.stories.jsx
│   │   ├── MapView.jsx          # OpenLayers map component
│   │   ├── MapView.scss
│   │   └── index.jsx            # Component exports
│   ├── hooks/
│   │   └── useD3.js             # Custom hook for D3
│   ├── pages/
│   │   └── index.jsx            # Main page
│   └── styles/
│       ├── _tokens.scss         # Auto-generated SCSS tokens
│       ├── global.css           # Tailwind CSS imports
│       └── global.scss          # Global SCSS styles
├── design-tokens.js             # 🎨 Single source of truth
├── tailwind.config.js           # Tailwind configuration
├── gatsby-browser.js            # Client-side imports
├── gatsby-config.js             # Gatsby plugins
├── gatsby-node.js               # Node API (SSR fixes)
├── gatsby-ssr.js                # SSR configuration
├── postcss.config.js            # PostCSS configuration
└── package.json
```

## 🎨 Design Tokens System

This project uses a **single source of truth** for design tokens. All colors, spacing, typography, etc. are defined in `design-tokens.js` and shared between:

- **Tailwind CSS** (via `tailwind.config.js`)
- **SCSS files** (via auto-generated `_tokens.scss`)

### Defining Tokens

Edit `design-tokens.js` to modify your design system:

```javascript
// design-tokens.js
module.exports = {
  colors: {
    primary: {
      500: '#3b82f6',
      600: '#2563eb',
      // ...
    },
    // ...
  },
  spacing: {
    4: '1rem',
    8: '2rem',
    // ...
  },
  // fontSize, fontWeight, borderRadius, boxShadow, etc.
};
```

### Generating SCSS Tokens

After modifying `design-tokens.js`, regenerate the SCSS file:

```bash
npm run build:tokens
```

This creates `src/styles/_tokens.scss` with all your tokens as SCSS variables.

> **Note**: The `predevelop` and `prestorybook` scripts automatically run `build:tokens`, so you usually don't need to run it manually.

### Using Tokens in SCSS

```scss
// Import the generated tokens
@use "../styles/tokens" as *;

.my-component {
  // Use convenience aliases
  background-color: $primary;
  color: $gray-dark;
  
  // Or use the color() function
  border-color: color('primary-300');
  
  // Use spacing
  padding: spacing('4');
  margin-bottom: spacing('8');
  
  // Use other tokens
  font-size: font-size('lg');
  border-radius: radius('lg');
  box-shadow: shadow('md');
  
  // Responsive mixin
  @include respond-to('md') {
    padding: spacing('6');
  }
}
```

### Using Tokens in Tailwind (JSX)

```jsx
// All tokens are available as Tailwind classes
<button className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg shadow-md">
  Click me
</button>
```

### Available Token Functions & Variables

| Function/Variable | Example | Description |
|-------------------|---------|-------------|
| `color('name')` | `color('primary-500')` | Get color by full name |
| `spacing('name')` | `spacing('4')` | Get spacing value |
| `font-size('name')` | `font-size('lg')` | Get font size |
| `radius('name')` | `radius('lg')` | Get border radius |
| `shadow('name')` | `shadow('md')` | Get box shadow |
| `$primary` | `$primary` | Primary color (500) |
| `$primary-dark` | `$primary-dark` | Primary color (600) |
| `$font-sans` | `$font-sans` | Sans-serif font stack |
| `$duration-default` | `$duration-default` | Default transition |

## 🎨 Styling Architecture

### Tailwind CSS v3

Tailwind CSS v3 uses the standard directives and reads configuration from `tailwind.config.js`:

```css
/* src/styles/global.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer components {
  .btn-primary {
    @apply px-4 py-2 bg-primary-500 text-white rounded-lg;
  }
}
```

### SCSS Integration

SCSS files import the generated tokens:

```scss
// src/styles/global.scss
@use "./tokens" as *;

.card-scss {
  background: white;
  border-radius: radius('xl');
  padding: spacing('6');
  box-shadow: shadow('md');
  
  &__header {
    color: color('gray-900');
    font-weight: $font-weight-semibold;
  }
}
```

## 📊 D3.js Integration

The project includes a custom `useD3` hook for React integration:

```jsx
import { useD3 } from '../hooks/useD3';
import * as d3 from 'd3';

const MyChart = ({ data }) => {
  const ref = useD3((svg) => {
    svg.selectAll('rect')
       .data(data)
       .enter()
       .append('rect')
       // ...
  }, [data]);

  return <svg ref={ref} width={500} height={300} />;
};
```

## 🗺️ OpenLayers Integration

The `MapView` component handles SSR compatibility automatically:

```jsx
import MapView from '../components/MapView';

const markers = [
  { lon: -122.4194, lat: 37.7749, label: 'San Francisco' },
];

<MapView
  center={[-100, 40]}
  zoom={4}
  markers={markers}
  onMapClick={(coord) => console.log(coord)}
/>
```

**Important**: OpenLayers requires client-side rendering. The component shows a placeholder during SSR.

## 📚 Storybook Setup

Stories are co-located with components:

```
src/components/
├── Button.jsx
├── Button.scss
├── Button.stories.jsx
└── ...
```

Run Storybook:
```bash
npm run storybook
```

Build static Storybook:
```bash
npm run build-storybook
```

## 📝 Scripts

| Script | Description |
|--------|-------------|
| `npm run develop` | Start Gatsby dev server |
| `npm run build` | Build production site |
| `npm run serve` | Serve production build |
| `npm run clean` | Clear Gatsby cache |
| `npm run storybook` | Start Storybook dev server |
| `npm run build-storybook` | Build static Storybook |
| `npm run build:tokens` | Regenerate SCSS tokens from design-tokens.js |

## ⚠️ Known Issues & Solutions

### OpenLayers "window is not defined"

Handled in `gatsby-node.js` by excluding OpenLayers from SSR.

### Tailwind CSS v4 with SCSS

Use the `@tailwindcss/postcss` plugin in the SCSS plugin configuration to enable `@apply` in SCSS files.

### Storybook with Gatsby

The `.storybook/main.js` includes necessary babel plugins and webpack configuration to handle Gatsby's GraphQL queries and ES6 module syntax.

## 🔗 Resources

- [Gatsby Documentation](https://www.gatsbyjs.com/docs/)
- [Tailwind CSS v4 Documentation](https://tailwindcss.com/docs)
- [Storybook Documentation](https://storybook.js.org/docs)
- [D3.js Documentation](https://d3js.org/)
- [OpenLayers Documentation](https://openlayers.org/en/latest/doc/)

## 📄 License

MIT
