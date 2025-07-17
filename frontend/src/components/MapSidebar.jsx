// src/components/MapSidebar.jsx
import React from 'react';
import { Box, Switch, Text, VStack, Heading } from '@chakra-ui/react';

const MapSidebar = ({ options, onToggle }) => {
  return (
    <Box
      bg="white"
      borderRight="1px solid #ddd"
      p={4}
      h="100%"
      w="250px"
      position="absolute"
      zIndex={999}
      overflowY="auto"
    >
      <Heading size="md" mb={4}>🛠️ Map Controls</Heading>
      <VStack align="start" spacing={4}>
        <Box>
          <Switch
            isChecked={options.cluster}
            onChange={() => onToggle('cluster')}
            mr={2}
          />
          <Text as="span">Cluster View</Text>
        </Box>
        <Box>
          <Switch
            isChecked={options.heatmap}
            onChange={() => onToggle('heatmap')}
            mr={2}
          />
          <Text as="span">Heatmap Overlay</Text>
        </Box>
        <Box>
          <Switch
            isChecked={options.realtime}
            onChange={() => onToggle('realtime')}
            mr={2}
          />
          <Text as="span">Live Weather Updates</Text>
        </Box>
      </VStack>
    </Box>
  );
};

export default MapSidebar;
