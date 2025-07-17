
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Box, Heading, Text } from '@chakra-ui/react';

const MicroburstChart = () => {
  const chartRef = useRef();

  useEffect(() => {
    const svgWidth = 600;
    const svgHeight = 300;
    const margin = { top: 20, right: 30, bottom: 50, left: 50 };
    const width = svgWidth - margin.left - margin.right;
    const height = svgHeight - margin.top - margin.bottom;

    const svg = d3
      .select(chartRef.current)
      .append('svg')
      .attr('width', svgWidth)
      .attr('height', svgHeight)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const data = Array.from({ length: 12 }, (_, i) => ({
      hour: `${i + 1}h`,
      risk: Math.floor(Math.random() * 100),
    }));

    const x = d3.scaleBand()
      .domain(data.map(d => d.hour))
      .range([0, width])
      .padding(0.2);

    const y = d3.scaleLinear()
      .domain([0, 100])
      .range([height, 0]);

    svg.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(x))
      .append('text')
      .attr('y', 40)
      .attr('x', width / 2)
      .attr('text-anchor', 'middle')
      .text('Hour');

    svg.append('g')
      .call(d3.axisLeft(y))
      .append('text')
      .attr('transform', 'rotate(-90)')
      .attr('y', -40)
      .attr('x', -height / 2)
      .attr('text-anchor', 'middle')
      .text('Risk Level (%)');

    svg.selectAll('.bar')
      .data(data)
      .enter()
      .append('rect')
      .attr('class', 'bar')
      .attr('x', d => x(d.hour))
      .attr('y', height)
      .attr('width', x.bandwidth())
      .attr('height', 0)
      .attr('fill', '#3182ce')
      .transition()
      .duration(500)
      .attr('y', d => y(d.risk))
      .attr('height', d => height - y(d.risk));
  }, []);

  return (
    <Box mt={10}>
      <Heading size="md" mb={2}>🌩 Microburst Risk (Next 12 Hours)</Heading>
      <Text fontSize="sm" color="gray.500" mb={4}>Estimated risk of microbursts based on upcoming hourly data.</Text>
      <div ref={chartRef}></div>
    </Box>
  );
};

export default MicroburstChart;
