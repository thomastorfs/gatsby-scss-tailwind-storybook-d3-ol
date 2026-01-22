import React from 'react';
import Button from './Button.jsx';

export default {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'danger', 'outline'],
      description: 'The visual style variant of the button',
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      description: 'The size of the button',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the button is disabled',
    },
    loading: {
      control: 'boolean',
      description: 'Whether the button is in loading state',
    },
    useScssStyles: {
      control: 'boolean',
      description: 'Use SCSS styles instead of Tailwind',
    },
    children: {
      control: 'text',
      description: 'The button text content',
    },
    onClick: {
      action: 'clicked',
      description: 'Click handler function',
    },
  },
  args: {
    children: 'Button',
    variant: 'primary',
    size: 'medium',
    disabled: false,
    loading: false,
    useScssStyles: false,
  },
};

// =====================
// Tailwind CSS Styled
// =====================

export const TailwindPrimary = {
  args: {
    variant: 'primary',
    children: 'Tailwind Primary',
    useScssStyles: false,
  },
};

export const TailwindSecondary = {
  args: {
    variant: 'secondary',
    children: 'Tailwind Secondary',
    useScssStyles: false,
  },
};

export const TailwindSuccess = {
  args: {
    variant: 'success',
    children: 'Tailwind Success',
    useScssStyles: false,
  },
};

export const TailwindDanger = {
  args: {
    variant: 'danger',
    children: 'Tailwind Danger',
    useScssStyles: false,
  },
};

export const TailwindOutline = {
  args: {
    variant: 'outline',
    children: 'Tailwind Outline',
    useScssStyles: false,
  },
};

// =====================
// SCSS Styled
// =====================

export const ScssPrimary = {
  args: {
    variant: 'primary',
    children: 'SCSS Primary',
    useScssStyles: true,
  },
};

export const ScssSecondary = {
  args: {
    variant: 'secondary',
    children: 'SCSS Secondary',
    useScssStyles: true,
  },
};

export const ScssSuccess = {
  args: {
    variant: 'success',
    children: 'SCSS Success',
    useScssStyles: true,
  },
};

export const ScssDanger = {
  args: {
    variant: 'danger',
    children: 'SCSS Danger',
    useScssStyles: true,
  },
};

export const ScssOutline = {
  args: {
    variant: 'outline',
    children: 'SCSS Outline',
    useScssStyles: true,
  },
};

export const ScssLoading = {
  args: {
    variant: 'primary',
    children: 'Loading...',
    useScssStyles: true,
    loading: true,
  },
};

// =====================
// Size Variants
// =====================

export const SmallSize = {
  args: {
    size: 'small',
    children: 'Small Button',
  },
};

export const LargeSize = {
  args: {
    size: 'large',
    children: 'Large Button',
  },
};

// =====================
// States
// =====================

export const Disabled = {
  args: {
    disabled: true,
    children: 'Disabled Button',
  },
};

// =====================
// Showcases
// =====================

export const AllTailwindVariants = {
  render: () => (
    <div className="flex flex-wrap gap-4 p-4">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="success">Success</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="outline">Outline</Button>
    </div>
  ),
};

export const AllScssVariants = {
  render: () => (
    <div className="flex flex-wrap gap-4 p-4">
      <Button variant="primary" useScssStyles>Primary</Button>
      <Button variant="secondary" useScssStyles>Secondary</Button>
      <Button variant="success" useScssStyles>Success</Button>
      <Button variant="danger" useScssStyles>Danger</Button>
      <Button variant="outline" useScssStyles>Outline</Button>
    </div>
  ),
};

export const AllSizes = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4 p-4">
      <Button size="small">Small</Button>
      <Button size="medium">Medium</Button>
      <Button size="large">Large</Button>
    </div>
  ),
};

export const ComparisonTailwindVsScss = {
  render: () => (
    <div className="space-y-6 p-4">
      <div>
        <h3 className="text-lg font-semibold mb-3 text-gray-700">Tailwind CSS Styled</h3>
        <div className="flex flex-wrap gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="success">Success</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="outline">Outline</Button>
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-3 text-gray-700">SCSS Styled</h3>
        <div className="flex flex-wrap gap-3">
          <Button variant="primary" useScssStyles>Primary</Button>
          <Button variant="secondary" useScssStyles>Secondary</Button>
          <Button variant="success" useScssStyles>Success</Button>
          <Button variant="danger" useScssStyles>Danger</Button>
          <Button variant="outline" useScssStyles>Outline</Button>
        </div>
      </div>
    </div>
  ),
};
