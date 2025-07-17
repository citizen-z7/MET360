// src/components/ChartsSection.jsx
import React from 'react';
import { Box, Heading, Text, VStack, Divider } from '@chakra-ui/react';
import ForecastLineChart from './charts/ForecastLineChart';
import GroupedBarChart from './charts/GroupedBarChart';
import HumidityGauge from './charts/HumidityGauge';

const ChartsSection = ({ chartData = [], humidity = 65 }) => {
  if (!chartData.length) {
    return (
      <Box p={4} bg="white" borderRadius="md" shadow="md">
        <Text>No chart data available</Text>
      </Box>
    );
  }

  return (
    <Box
      mt={10}
      p={6}
      bg="white"
      borderRadius="lg"
      boxShadow="lg"
      maxW="6xl"
      mx="auto"
    >
      <VStack spacing={10} align="stretch">
        <Box>
          <Heading size="md" mb={2}>📈 Forecast Line Chart</Heading>
          <ForecastLineChart data={chartData} />
        </Box>

        <Divider />

        <Box>
          <Heading size="md" mb={2}>📊 Grouped Bar Chart</Heading>
          <GroupedBarChart data={chartData} />
        </Box>

        <Divider />

        <Box>
          <Heading size="md" mb={2}>💧 Humidity Gauge</Heading>
          <HumidityGauge humidity={humidity} />
        </Box>
      </VStack>
    </Box>
  );
};

export default ChartsSection;
