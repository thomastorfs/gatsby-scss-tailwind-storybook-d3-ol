#!/usr/bin/env node

/**
 * Generate SCSS Variables from Design Tokens
 * 
 * This script reads design-tokens.js and generates a _tokens.scss file
 * that can be imported into any SCSS file.
 * 
 * Usage: node scripts/generate-scss-tokens.js
 * Or:    npm run build:tokens
 */

const fs = require('fs');
const path = require('path');

const tokens = require('../design-tokens.js');

// Output path for generated SCSS
const outputPath = path.join(__dirname, '../src/styles/_tokens.scss');

/**
 * Flatten nested object into dot-notation keys
 */
function flattenObject(obj, prefix = '') {
  const result = {};
  
  for (const [key, value] of Object.entries(obj)) {
    const newKey = prefix ? `${prefix}-${key}` : key;
    
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      Object.assign(result, flattenObject(value, newKey));
    } else {
      result[newKey] = value;
    }
  }
  
  return result;
}

/**
 * Convert JS value to SCSS value
 */
function toScssValue(value) {
  if (Array.isArray(value)) {
    // Handle fontSize arrays [size, { lineHeight }]
    return value[0];
  }
  if (typeof value === 'string') {
    return value;
  }
  return String(value);
}

/**
 * Sanitize key for SCSS variable name
 */
function sanitizeKey(key) {
  return key.replace(/\./g, '_').replace(/DEFAULT/g, 'default');
}

/**
 * Generate SCSS content
 */
function generateScss() {
  let scss = `// ============================================
// Auto-generated from design-tokens.js
// DO NOT EDIT DIRECTLY - Run: npm run build:tokens
// ============================================

@use "sass:map";
@use "sass:color";

`;

  // Generate color variables
  scss += `// ============================================
// Colors
// ============================================
`;
  const flatColors = flattenObject(tokens.colors);
  for (const [key, value] of Object.entries(flatColors)) {
    const varName = sanitizeKey(key);
    scss += `$color-${varName}: ${toScssValue(value)};\n`;
  }
  
  // Generate color map for easy access
  scss += `\n// Color map for programmatic access
$colors: (\n`;
  for (const [key, value] of Object.entries(flatColors)) {
    const varName = sanitizeKey(key);
    scss += `  '${varName}': $color-${varName},\n`;
  }
  scss += `);\n`;

  // Generate spacing variables
  scss += `\n// ============================================
// Spacing
// ============================================
`;
  for (const [key, value] of Object.entries(tokens.spacing)) {
    const varName = sanitizeKey(key);
    scss += `$spacing-${varName}: ${toScssValue(value)};\n`;
  }
  
  // Spacing map
  scss += `\n$spacing: (\n`;
  for (const [key, value] of Object.entries(tokens.spacing)) {
    const varName = sanitizeKey(key);
    scss += `  '${varName}': $spacing-${varName},\n`;
  }
  scss += `);\n`;

  // Generate font-size variables
  scss += `\n// ============================================
// Font Sizes
// ============================================
`;
  for (const [key, value] of Object.entries(tokens.fontSize)) {
    const varName = sanitizeKey(key);
    const size = Array.isArray(value) ? value[0] : value;
    const lineHeight = Array.isArray(value) && value[1]?.lineHeight ? value[1].lineHeight : null;
    scss += `$font-size-${varName}: ${size};\n`;
    if (lineHeight) {
      scss += `$line-height-${varName}: ${lineHeight};\n`;
    }
  }

  // Font size map
  scss += `\n$font-sizes: (\n`;
  for (const [key, value] of Object.entries(tokens.fontSize)) {
    const varName = sanitizeKey(key);
    const size = Array.isArray(value) ? value[0] : value;
    scss += `  '${varName}': $font-size-${varName},\n`;
  }
  scss += `);\n`;

  // Generate font-weight variables
  scss += `\n// ============================================
// Font Weights
// ============================================
`;
  for (const [key, value] of Object.entries(tokens.fontWeight)) {
    scss += `$font-weight-${key}: ${value};\n`;
  }

  // Font weight map
  scss += `\n$font-weights: (\n`;
  for (const [key, value] of Object.entries(tokens.fontWeight)) {
    scss += `  '${key}': $font-weight-${key},\n`;
  }
  scss += `);\n`;

  // Generate font-family variables
  scss += `\n// ============================================
// Font Families
// ============================================
`;
  for (const [key, value] of Object.entries(tokens.fontFamily)) {
    const fontList = Array.isArray(value) ? value.join(', ') : value;
    scss += `$font-family-${key}: ${fontList};\n`;
  }

  // Generate border-radius variables
  scss += `\n// ============================================
// Border Radius
// ============================================
`;
  for (const [key, value] of Object.entries(tokens.borderRadius)) {
    const varName = key === 'DEFAULT' ? 'default' : key;
    scss += `$radius-${varName}: ${value};\n`;
  }

  // Border radius map
  scss += `\n$border-radius: (\n`;
  for (const [key, value] of Object.entries(tokens.borderRadius)) {
    const varName = key === 'DEFAULT' ? 'default' : key;
    scss += `  '${varName}': $radius-${varName},\n`;
  }
  scss += `);\n`;

  // Generate box-shadow variables
  scss += `\n// ============================================
// Box Shadows
// ============================================
`;
  for (const [key, value] of Object.entries(tokens.boxShadow)) {
    const varName = key === 'DEFAULT' ? 'default' : key;
    scss += `$shadow-${varName}: ${value};\n`;
  }

  // Shadow map
  scss += `\n$shadows: (\n`;
  for (const [key, value] of Object.entries(tokens.boxShadow)) {
    const varName = key === 'DEFAULT' ? 'default' : key;
    scss += `  '${varName}': $shadow-${varName},\n`;
  }
  scss += `);\n`;

  // Generate breakpoint variables
  scss += `\n// ============================================
// Breakpoints
// ============================================
`;
  for (const [key, value] of Object.entries(tokens.screens)) {
    scss += `$screen-${key}: ${value};\n`;
  }

  // Breakpoints map
  scss += `\n$breakpoints: (\n`;
  for (const [key, value] of Object.entries(tokens.screens)) {
    scss += `  '${key}': $screen-${key},\n`;
  }
  scss += `);\n`;

  // Generate transition variables
  scss += `\n// ============================================
// Transitions
// ============================================
`;
  for (const [key, value] of Object.entries(tokens.transition)) {
    const varName = key === 'DEFAULT' ? 'default' : key;
    scss += `$transition-${varName}: ${value};\n`;
  }

  // Generate z-index variables
  scss += `\n// ============================================
// Z-Index
// ============================================
`;
  for (const [key, value] of Object.entries(tokens.zIndex)) {
    scss += `$z-${key}: ${value};\n`;
  }

  // Z-index map
  scss += `\n$z-indices: (\n`;
  for (const [key, value] of Object.entries(tokens.zIndex)) {
    scss += `  '${key}': $z-${key},\n`;
  }
  scss += `);\n`;

  // Add helper functions
  scss += `
// ============================================
// Helper Functions
// ============================================

/// Get a color by name
/// @param {String} $name - Color name (e.g., 'primary-500')
/// @return {Color} The color value
@function color($name) {
  @if map.has-key($colors, $name) {
    @return map.get($colors, $name);
  }
  @warn "Color '#{$name}' not found in $colors map.";
  @return null;
}

/// Get spacing by name
/// @param {String} $name - Spacing name (e.g., '4')
/// @return {Length} The spacing value
@function spacing($name) {
  $key: '#{$name}';
  @if map.has-key($spacing, $key) {
    @return map.get($spacing, $key);
  }
  @warn "Spacing '#{$name}' not found in $spacing map.";
  @return null;
}

/// Get font-size by name
/// @param {String} $name - Font size name (e.g., 'lg')
/// @return {Length} The font size value
@function font-size($name) {
  @if map.has-key($font-sizes, $name) {
    @return map.get($font-sizes, $name);
  }
  @warn "Font size '#{$name}' not found in $font-sizes map.";
  @return null;
}

/// Get border-radius by name
/// @param {String} $name - Radius name (e.g., 'lg')
/// @return {Length} The radius value
@function radius($name) {
  @if map.has-key($border-radius, $name) {
    @return map.get($border-radius, $name);
  }
  @warn "Border radius '#{$name}' not found in $border-radius map.";
  @return null;
}

/// Get shadow by name
/// @param {String} $name - Shadow name (e.g., 'md')
/// @return {String} The shadow value
@function shadow($name) {
  @if map.has-key($shadows, $name) {
    @return map.get($shadows, $name);
  }
  @warn "Shadow '#{$name}' not found in $shadows map.";
  @return null;
}

// ============================================
// Responsive Mixin
// ============================================

/// Apply styles at a breakpoint and above
/// @param {String} $breakpoint - Breakpoint name (sm, md, lg, xl, 2xl)
@mixin respond-to($breakpoint) {
  @if map.has-key($breakpoints, $breakpoint) {
    @media (min-width: map.get($breakpoints, $breakpoint)) {
      @content;
    }
  } @else {
    @warn "Breakpoint '#{$breakpoint}' not found.";
  }
}

// ============================================
// Convenience Aliases (for easier SCSS usage)
// ============================================

// Primary semantic colors
$primary: $color-primary-500;
$primary-light: $color-primary-400;
$primary-dark: $color-primary-600;

$secondary: $color-secondary-500;
$secondary-light: $color-secondary-400;
$secondary-dark: $color-secondary-600;

$success: $color-success-500;
$success-light: $color-success-400;
$success-dark: $color-success-600;

$warning: $color-warning-500;
$warning-light: $color-warning-400;
$warning-dark: $color-warning-600;

$danger: $color-danger-500;
$danger-light: $color-danger-400;
$danger-dark: $color-danger-600;

$info: $color-info-500;
$info-light: $color-info-400;
$info-dark: $color-info-600;

// Gray aliases
$gray: $color-gray-500;
$gray-light: $color-gray-300;
$gray-dark: $color-gray-700;

// Common font shortcuts
$font-sans: $font-family-sans;
$font-serif: $font-family-serif;
$font-mono: $font-family-mono;

// Duration aliases
$duration-fast: $transition-fast;
$duration-default: $transition-default;
$duration-slow: $transition-slow;

// ============================================
// CSS Custom Properties (for runtime theming)
// ============================================

/// Generate CSS custom properties from tokens
/// Include this in :root for CSS variable support
@mixin generate-css-variables {
  // Colors
  @each $name, $value in $colors {
    --color-#{$name}: #{$value};
  }
  
  // Spacing
  @each $name, $value in $spacing {
    --spacing-#{$name}: #{$value};
  }
  
  // Font sizes
  @each $name, $value in $font-sizes {
    --font-size-#{$name}: #{$value};
  }
  
  // Border radius
  @each $name, $value in $border-radius {
    --radius-#{$name}: #{$value};
  }
  
  // Shadows
  @each $name, $value in $shadows {
    --shadow-#{$name}: #{$value};
  }
  
  // Z-index
  @each $name, $value in $z-indices {
    --z-#{$name}: #{$value};
  }
}
`;

  return scss;
}

// Generate and write the file
const scssContent = generateScss();
fs.writeFileSync(outputPath, scssContent, 'utf8');

console.log(`✓ Generated SCSS tokens at: ${outputPath}`);
console.log(`  - Colors: ${Object.keys(flattenObject(tokens.colors)).length} variables`);
console.log(`  - Spacing: ${Object.keys(tokens.spacing).length} variables`);
console.log(`  - Font sizes: ${Object.keys(tokens.fontSize).length} variables`);
console.log(`  - And more...`);
