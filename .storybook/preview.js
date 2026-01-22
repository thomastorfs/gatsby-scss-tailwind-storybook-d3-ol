import { action } from '@storybook/addon-actions';

// Import Tailwind CSS (processed via PostCSS)
import './storybook.css';

// Import global SCSS styles
import '../src/styles/global.scss';

// Import component-specific SCSS files
import '../src/components/Button.scss';
import '../src/components/BarChart.scss';
import '../src/components/MapView.scss';

// Gatsby's Link component overrides
// Gatsby defines a global called ___loader to prevent its method calls from creating
// console errors you override it here
global.___loader = {
  enqueue: () => {},
  hovering: () => {},
};

// Gatsby internal mocking to prevent unnecessary errors in storybook testing environment
global.__PATH_PREFIX__ = '';
global.__BASE_PATH__ = '';

// This is to utilized to override the window.___navigate method Gatsby defines
// so that we can see the navigation action in Storybook actions panel
window.___navigate = (pathname) => {
  action('NavigateTo:')(pathname);
};

/** @type { import('@storybook/react').Preview } */
const preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#f9fafb' },
        { name: 'dark', value: '#1f2937' },
        { name: 'white', value: '#ffffff' },
      ],
    },
  },
};

export default preview;
