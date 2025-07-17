
import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { Box, Heading, Text } from '@chakra-ui/react';

const TemperatureChart = ({ data }) => {
  return (
    <Box mt={10}>
      <Heading size="md" mb={2}>🌡️ Forecast Temperature Over Time</Heading>
      <Text fontSize="sm" color="gray.500" mb={4}>
        This chart displays predicted temperatures at hourly intervals for the selected airport.
      </Text>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 10, right: 30, left: 40, bottom: 40 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="time"
            label={{ value: 'Time', position: 'insideBottom', offset: -5 }}
          />
          <YAxis
            label={{ value: 'Temperature (°C)', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="temperature" stroke="#8884d8" name="Forecast Temp" />
        </LineChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default TemperatureChart;
