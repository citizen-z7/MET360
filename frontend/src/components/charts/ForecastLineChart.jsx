import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const ForecastLineChart = ({ data }) => {
  const ref = useRef();

  useEffect(() => {
    if (!data || data.length === 0) return;

    const svg = d3.select(ref.current);
    svg.selectAll('*').remove();

    const width = 640;
    const height = 300;
    const margin = { top: 40, right: 30, bottom: 40, left: 50 };

    const keys = ['temperature', 'dewPoint', 'humidity'];
    const colors = {
      temperature: '#f6ad55',
      dewPoint: '#48bb78',
      humidity: '#4299e1',
    };

    const x = d3.scalePoint()
      .domain(data.map(d => d.time))
      .range([margin.left, width - margin.right])
      .padding(0.5);

    const y = d3.scaleLinear()
      .domain([
        d3.min(data, d => Math.min(...keys.map(k => +d[k]))),
        d3.max(data, d => Math.max(...keys.map(k => +d[k]))),
      ])
      .nice()
      .range([height - margin.bottom, margin.top]);

    const svgEl = svg
      .attr('width', width)
      .attr('height', height);

    svgEl.append('g')
      .attr('transform', `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(x));

    svgEl.append('g')
      .attr('transform', `translate(${margin.left},0)`)
      .call(d3.axisLeft(y));

    const lineGen = key => d3.line()
      .x(d => x(d.time))
      .y(d => y(d[key]));

    keys.forEach(key => {
      svgEl.append('path')
        .datum(data)
        .attr('fill', 'none')
        .attr('stroke', colors[key])
        .attr('stroke-width', 2.5)
        .attr('d', lineGen(key));
    });

    const legend = svgEl.append('g')
      .attr('transform', `translate(${width - 180}, ${margin.top})`);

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
              key === 'dewPoint' ? 'Dew Point' :
              'Humidity')
        .attr('fill', '#2D3748')
        .style('font-size', '12px');
    });
  }, [data]);

  return (
    <>
      <svg ref={ref}></svg>
      <p style={{ fontSize: '13px', textAlign: 'center', color: '#4A5568', marginTop: '6px' }}>
        Line chart showing temperature, dew point, and humidity across forecasted time points.
      </p>
    </>
  );
};

export default ForecastLineChart;
