import React from 'react';
import * as d3 from 'd3';
import { useD3 } from '../hooks/useD3';
import './BarChart.scss';

/**
 * Bar Chart Component using D3.js
 * @param {Object} props
 * @param {Array} props.data - Array of objects with { name, value } structure
 * @param {number} props.width - Chart width (default: 500)
 * @param {number} props.height - Chart height (default: 300)
 */
const BarChart = ({ 
  data = [], 
  width = 500, 
  height = 300 
}) => {
  const margin = { top: 20, right: 20, bottom: 40, left: 50 };
  const chartWidth = width - margin.left - margin.right;
  const chartHeight = height - margin.top - margin.bottom;

  const ref = useD3(
    (svg) => {
      svg.selectAll('*').remove();

      // Create scales
      const xScale = d3
        .scaleBand()
        .domain(data.map((d) => d.name))
        .range([0, chartWidth])
        .padding(0.2);

      const yScale = d3
        .scaleLinear()
        .domain([0, d3.max(data, (d) => d.value) || 0])
        .nice()
        .range([chartHeight, 0]);

      // Create chart group
      const chart = svg
        .append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);

      // Add bars
      chart
        .selectAll('.bar')
        .data(data)
        .enter()
        .append('rect')
        .attr('class', 'bar')
        .attr('x', (d) => xScale(d.name) || 0)
        .attr('y', (d) => yScale(d.value))
        .attr('width', xScale.bandwidth())
        .attr('height', (d) => chartHeight - yScale(d.value))
        .attr('fill', '#3b82f6')
        .attr('rx', 4)
        .on('mouseenter', function() {
          d3.select(this).attr('fill', '#2563eb');
        })
        .on('mouseleave', function() {
          d3.select(this).attr('fill', '#3b82f6');
        });

      // Add X axis
      chart
        .append('g')
        .attr('class', 'axis axis-x')
        .attr('transform', `translate(0,${chartHeight})`)
        .call(d3.axisBottom(xScale));

      // Add Y axis
      chart
        .append('g')
        .attr('class', 'axis axis-y')
        .call(d3.axisLeft(yScale).ticks(5));

      // Add value labels on bars
      chart
        .selectAll('.label')
        .data(data)
        .enter()
        .append('text')
        .attr('class', 'label')
        .attr('x', (d) => (xScale(d.name) || 0) + xScale.bandwidth() / 2)
        .attr('y', (d) => yScale(d.value) - 5)
        .attr('text-anchor', 'middle')
        .attr('fill', '#4b5563')
        .attr('font-size', '12px')
        .text((d) => d.value);
    },
    [data, width, height]
  );

  return (
    <div className="chart-container">
      <svg
        ref={ref}
        width={width}
        height={height}
        style={{ overflow: 'visible' }}
      />
    </div>
  );
};

export default BarChart;
