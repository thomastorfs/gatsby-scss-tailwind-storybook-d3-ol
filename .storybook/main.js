/** @type { import('@storybook/react-webpack5').StorybookConfig } */
const config = {
  stories: [
    '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
  ],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
  ],
  framework: {
    name: '@storybook/react-webpack5',
    options: {},
  },
  docs: {
    autodocs: 'tag',
  },
  webpackFinal: async (config) => {
    // Find the existing CSS rule and modify it to use PostCSS with Tailwind
    const cssRuleIndex = config.module.rules.findIndex(
      (rule) => rule.test && rule.test.toString().includes('css') && !rule.test.toString().includes('scss')
    );

    // Replace or add CSS rule with PostCSS support for Tailwind v3
    const cssRule = {
      test: /\.css$/,
      use: [
        'style-loader',
        {
          loader: 'css-loader',
          options: {
            importLoaders: 1,
          },
        },
        {
          loader: 'postcss-loader',
          options: {
            postcssOptions: {
              plugins: [
                require('tailwindcss'),
                require('autoprefixer'),
              ],
            },
          },
        },
      ],
    };

    if (cssRuleIndex !== -1) {
      config.module.rules[cssRuleIndex] = cssRule;
    } else {
      config.module.rules.push(cssRule);
    }

    // Add explicit babel-loader rule for JS/JSX files
    config.module.rules.push({
      test: /\.(js|jsx)$/,
      exclude: /node_modules/,
      use: {
        loader: 'babel-loader',
        options: {
          presets: [
            ['@babel/preset-env', { targets: { node: 'current' } }],
            ['@babel/preset-react', { runtime: 'automatic' }],
          ],
        },
      },
    });

    // Add SCSS support with PostCSS for Tailwind
    config.module.rules.push({
      test: /\.scss$/,
      use: [
        'style-loader',
        {
          loader: 'css-loader',
          options: {
            importLoaders: 2,
          },
        },
        {
          loader: 'postcss-loader',
          options: {
            postcssOptions: {
              plugins: [
                require('tailwindcss'),
                require('autoprefixer'),
              ],
            },
          },
        },
        {
          loader: 'sass-loader',
          options: {
            implementation: require('sass-embedded'),
          },
        },
      ],
    });

    // Resolve aliases for Gatsby compatibility
    config.resolve = config.resolve || {};
    config.resolve.mainFields = ['browser', 'module', 'main'];

    return config;
  },
};

export default config;
