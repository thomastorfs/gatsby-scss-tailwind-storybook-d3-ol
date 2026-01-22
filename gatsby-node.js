/**
 * Implement Gatsby's Node APIs in this file.
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-node/
 */

// Fix for OpenLayers in SSR - prevent 'window is not defined' errors
exports.onCreateWebpackConfig = ({ stage, actions }) => {
  if (stage === 'build-html' || stage === 'develop-html') {
    actions.setWebpackConfig({
      externals: ['ol'], // Exclude OpenLayers from SSR
    });
  }
};
