import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const GroupedBarChart = ({ data }) => {
  const ref = useRef();

  useEffect(() => {
    if (!data || data.length === 0) return;

    const svg = d3.select(ref.current);
    svg.selectAll('*').remove();

    const width = 640;
    const height = 300;
    const margin = { top: 40, right: 30, bottom: 40, left: 50 };

    const keys = ['temperature', 'dewPoint', 'wind'];
    const colors = {
      temperature: '#63b3ed',
      dewPoint: '#f6ad55',
      wind: '#48bb78',
    };

    const x0 = d3.scaleBand()
      .domain(data.map(d => d.time))
      .range([margin.left, width - margin.right])
      .padding(0.2);

    const x1 = d3.scaleBand()
      .domain(keys)
      .range([0, x0.bandwidth()])
      .padding(0.05);

    const y = d3.scaleLinear()
      .domain([0, d3.max(data, d => Math.max(...keys.map(k => +d[k])))])
      .nice()
      .range([height - margin.bottom, margin.top]);

    const svgEl = svg
      .attr('width', width)
      .attr('height', height);

    svgEl.append('g')
      .selectAll('g')
      .data(data)
      .join('g')
      .attr('transform', d => `translate(${x0(d.time)},0)`)
      .selectAll('rect')
      .data(d => keys.map(key => ({ key, value: d[key] })))
      .join('rect')
      .attr('x', d => x1(d.key))
      .attr('y', d => y(d.value))
      .attr('width', x1.bandwidth())
      .attr('height', d => y(0) - y(d.value))
      .attr('fill', d => colors[d.key]);

    svgEl.append('g')
      .attr('transform', `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(x0));

    svgEl.append('g')
      .attr('transform', `translate(${margin.left},0)`)
      .call(d3.axisLeft(y));

    // Legend
    const legend = svgEl.append('g')
      .attr('transform', `translate(${width - 200}, ${margin.top})`);

    keys.forEach((key, i) => {
      const yPos = i * 20;
      legend.append('rect')
        .attr('x', 0)
        .attr('y', yPos)
        .attr('width', 12)
        .attr('height', 12)
        .attr('fill', colors[key]);

      legend.append('text')
        .attr('x', 18)
        .attr('y', yPos + 10)
        .text(key === 'temperature' ? 'Temp (°C/°F)' :
              key === 'dewPoint' ? 'Dew Point' : 'Wind')
        .attr('fill', '#2D3748')
        .style('font-size', '12px');
    });
  }, [data]);

  return (
    <>
      <svg ref={ref}></svg>
      <p style={{ fontSize: '13px', textAlign: 'center', color: '#4A5568', marginTop: '6px' }}>
        Grouped bar chart showing comparison between temperature, dew point, and wind speed at each forecasted time.
      </p>
    </>
  );
};

export default GroupedBarChart;
