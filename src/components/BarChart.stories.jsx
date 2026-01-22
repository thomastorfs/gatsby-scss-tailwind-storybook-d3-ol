import React from 'react';
import BarChart from './BarChart.jsx';

export default {
  title: 'Components/BarChart',
  component: BarChart,
  tags: ['autodocs'],
  argTypes: {
    data: {
      control: 'object',
      description: 'Array of data objects with { name, value } structure',
    },
    width: {
      control: { type: 'range', min: 300, max: 800, step: 50 },
      description: 'Chart width in pixels',
    },
    height: {
      control: { type: 'range', min: 200, max: 600, step: 50 },
      description: 'Chart height in pixels',
    },
  },
  parameters: {
    layout: 'centered',
  },
};

// Default sample data
const sampleData = [
  { name: 'Jan', value: 65 },
  { name: 'Feb', value: 59 },
  { name: 'Mar', value: 80 },
  { name: 'Apr', value: 81 },
  { name: 'May', value: 56 },
  { name: 'Jun', value: 95 },
];

// Default chart story
export const Default = {
  args: {
    data: sampleData,
    width: 500,
    height: 300,
  },
};

// Small chart
export const Small = {
  args: {
    data: sampleData,
    width: 350,
    height: 200,
  },
};

// Large chart
export const Large = {
  args: {
    data: sampleData,
    width: 700,
    height: 400,
  },
};

// With different data
export const QuarterlyData = {
  args: {
    data: [
      { name: 'Q1', value: 120 },
      { name: 'Q2', value: 180 },
      { name: 'Q3', value: 150 },
      { name: 'Q4', value: 220 },
    ],
    width: 500,
    height: 300,
  },
};

// Sparse data
export const SparseData = {
  args: {
    data: [
      { name: 'A', value: 30 },
      { name: 'B', value: 90 },
      { name: 'C', value: 45 },
    ],
    width: 400,
    height: 250,
  },
};

// Many data points
export const ManyDataPoints = {
  args: {
    data: [
      { name: 'Week 1', value: 23 },
      { name: 'Week 2', value: 45 },
      { name: 'Week 3', value: 67 },
      { name: 'Week 4', value: 34 },
      { name: 'Week 5', value: 89 },
      { name: 'Week 6', value: 56 },
      { name: 'Week 7', value: 78 },
      { name: 'Week 8', value: 43 },
    ],
    width: 600,
    height: 300,
  },
};
