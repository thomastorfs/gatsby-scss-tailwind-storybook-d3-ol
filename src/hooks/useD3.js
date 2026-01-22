import { useRef, useEffect } from 'react';
import * as d3 from 'd3';

/**
 * Custom hook for integrating D3.js with React
 * @param {Function} renderChartFn - Function that receives D3 selection and renders the chart
 * @param {Array} dependencies - Array of dependencies that trigger re-render
 * @returns {React.RefObject} - Ref to attach to the SVG/container element
 */
export const useD3 = (renderChartFn, dependencies = []) => {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) {
      renderChartFn(d3.select(ref.current));
    }
    return () => {};
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  return ref;
};

export default useD3;
