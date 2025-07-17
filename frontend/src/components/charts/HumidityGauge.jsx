import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const HumidityGauge = ({ humidity = 65 }) => {
  const ref = useRef();

  useEffect(() => {
    const svg = d3.select(ref.current);
    svg.selectAll('*').remove();

    const width = 240, height = 200, radius = 90;

    const arc = d3.arc()
      .innerRadius(radius - 20)
      .outerRadius(radius)
      .startAngle(-Math.PI / 2)
      .endAngle(d => -Math.PI / 2 + d * Math.PI);

    const backgroundArc = arc(1);
    const valueArc = arc(humidity / 100);

    svg.append('path')
      .attr('d', backgroundArc)
      .attr('transform', `translate(${width / 2}, ${height / 2})`)
      .attr('fill', '#e2e8f0');

    svg.append('path')
      .attr('d', valueArc)
      .attr('transform', `translate(${width / 2}, ${height / 2})`)
      .attr('fill', '#4299e1');

    svg.append('text')
      .attr('x', width / 2)
      .attr('y', height / 2 + 5)
      .attr('text-anchor', 'middle')
      .attr('fill', '#2d3748')
      .style('font-size', '20px')
      .text(`${humidity}%`);
  }, [humidity]);

  return (
    <div style={{ textAlign: 'center', marginTop: '20px' }}>
      <svg ref={ref} width="240" height="200"></svg>
      <p style={{ fontSize: '13px', color: '#4A5568' }}>
        Gauge showing current humidity percentage at the selected airport.
      </p>
    </div>
  );
};

export default HumidityGauge;
