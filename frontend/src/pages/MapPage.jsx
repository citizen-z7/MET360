// src/pages/MapPage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Heading, Text, HStack, VStack, Image, IconButton, useColorMode
} from '@chakra-ui/react';
import { FaMoon, FaSun } from 'react-icons/fa';
import { featuredStates } from '../data/featuredStates';
import MapComponent from '../components/MapComponent';

const MapPage = () => {
  const navigate = useNavigate();
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Box
      maxW="7xl"
      mx="auto"
      px={6}
      py={8}
      bg="rgba(0, 0, 0, 0.65)"
      borderRadius="lg"
      boxShadow="xl"
      backdropFilter="blur(12px)"
      color="white"
    >
      <HStack justify="space-between" mb={4}>
        <Heading size="lg" color="teal.300">🗺️ US Airports Weather Map</Heading>
        <IconButton
          icon={colorMode === 'light' ? <FaMoon /> : <FaSun />}
          onClick={toggleColorMode}
          aria-label="Toggle color mode"
          variant="ghost"
        />
      </HStack>

      <Text mb={4} textAlign="center">Select a state to view its airport forecasts:</Text>

      <Box overflowX="auto" whiteSpace="nowrap" py={2} mb={4}>
        <HStack spacing={4}>
          {featuredStates.map((state) => (
            <Box
              key={state.name}
              as="button"
              onClick={() => navigate(`/state/${state.name}`)}
              borderWidth="1px"
              borderRadius="md"
              p={2}
              minW="100px"
              bg="gray.700"
              _hover={{ transform: 'scale(1.05)', boxShadow: 'md' }}
              textAlign="center"
              aria-label={`View airports in ${state.name}`}
            >
              <Image
                src={state.image}
                alt={state.name}
                height="50px"
                mx="auto"
                objectFit="cover"
                borderRadius="md"
              />
              <Text fontSize="sm" mt={1}>{state.name}</Text>
            </Box>
          ))}
        </HStack>
      </Box>

      <MapComponent />
    </Box>
  );
};

export default MapPage;
