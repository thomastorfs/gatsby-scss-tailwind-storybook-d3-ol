/**
 * @type {import('gatsby').GatsbyConfig}
 */
module.exports = {
  siteMetadata: {
    title: `Gatsby SCSS Tailwind Storybook D3 OpenLayers`,
    description: `A Gatsby 5 project with SCSS, Tailwind CSS, Storybook, D3, and OpenLayers`,
    author: `@yourname`,
    siteUrl: `https://www.yourdomain.com`,
  },
  plugins: [
    // PostCSS plugin for Tailwind CSS
    `gatsby-plugin-postcss`,
    
    // Sass/SCSS plugin with PostCSS plugins for Tailwind
    {
      resolve: `gatsby-plugin-sass`,
      options: {
        // Use sass-embedded for modern Sass API (avoids legacy-js-api warnings)
        implementation: require('sass-embedded'),
        sassOptions: {
          silenceDeprecations: ['legacy-js-api'],
        },
        // You can use Tailwind directives in SCSS files with this config
        postCssPlugins: [
          require('tailwindcss'),
          require('autoprefixer'),
        ],
      },
    },
  ],
}
