// src/pages/About.jsx
import React from 'react';
import {
  Box,
  Heading,
  Text,
  VStack,
  SimpleGrid,
  List,
  ListItem,
  ListIcon,
  Icon,
  Divider,
} from '@chakra-ui/react';
import { CheckCircleIcon } from '@chakra-ui/icons';
import { FaPlaneDeparture, FaSatellite, FaShieldAlt } from 'react-icons/fa';

const About = () => {
  

  return (
    <Box
      maxW="6xl"
      mx="auto"
      mt={[10, 20]}
      px={6}
      py={[6, 10]}
      bg="rgba(255, 255, 255, 0.85)"
      borderRadius="2xl"
      boxShadow="2xl"
      backdropFilter="blur(10px)"
      color="gray.800"
    >
      <VStack spacing={6} align="start">
        <Heading size="2xl" color="teal.600">
          About MET360
        </Heading>

        <Text fontSize="lg" fontWeight="medium">
          MET360 is Coral Comp’s flagship platform built to prevent air disasters through advanced weather prediction.
          Our mission is simple yet critical: to save lives by providing early, accurate weather intelligence for aviation and space.
        </Text>

        <Divider />

        <SimpleGrid columns={[1, 2, 3]} spacing={8} w="full">
          <Box>
            <Icon as={FaPlaneDeparture} w={8} h={8} color="teal.500" mb={2} />
            <Heading size="md" mb={2}>For Aviation</Heading>
            <Text>Real-time and predictive insights tailored for airports, airlines, and air traffic control towers.</Text>
          </Box>

          <Box>
            <Icon as={FaSatellite} w={8} h={8} color="teal.500" mb={2} />
            <Heading size="md" mb={2}>For Space</Heading>
            <Text>We support missions with data on space weather conditions and early warning alerts.</Text>
          </Box>

          <Box>
            <Icon as={FaShieldAlt} w={8} h={8} color="teal.500" mb={2} />
            <Heading size="md" mb={2}>For Defense</Heading>
            <Text>Our system is trusted for its high reliability in defense and emergency flight planning scenarios.</Text>
          </Box>
        </SimpleGrid>

        <Divider />

        <Box>
          <Heading size="md" mb={3} color="teal.600">Why MET360 Matters</Heading>
          <Text mb={2}>Several recent disasters could have been prevented with better weather awareness:</Text>
          <List spacing={2} pl={2}>
            <ListItem><ListIcon as={CheckCircleIcon} color="teal.400" /> Singapore Airlines – May 21, 2024</ListItem>
            <ListItem><ListIcon as={CheckCircleIcon} color="teal.400" /> Air Tanzania – November 6, 2022</ListItem>
            <ListItem><ListIcon as={CheckCircleIcon} color="teal.400" /> Bipin Rawat Helicopter Crash – December 8, 2021</ListItem>
            <ListItem><ListIcon as={CheckCircleIcon} color="teal.400" /> Tara Air – May 29, 2022</ListItem>
          </List>
        </Box>

        <Divider />

        <Box>
          <Heading size="md" mb={3} color="teal.600">What Sets Us Apart</Heading>
          <List spacing={2} pl={2}>
            <ListItem><ListIcon as={CheckCircleIcon} color="teal.400" /> Early-stage prediction of extreme conditions (e.g., microbursts, hail, fog)</ListItem>
            <ListItem><ListIcon as={CheckCircleIcon} color="teal.400" /> Processes over 1M records per day</ListItem>
            <ListItem><ListIcon as={CheckCircleIcon} color="teal.400" /> Trusted by aviation, defense, and space agencies</ListItem>
            <ListItem><ListIcon as={CheckCircleIcon} color="teal.400" /> Built for critical environments with global coverage</ListItem>
          </List>
        </Box>

        <Divider />

        <Box pt={4}>
          <Text fontSize="md">
            Want to learn more? Reach out to <strong>Bakthyar Syed</strong> at <strong>info@coralcomp.com</strong>
          </Text>
        </Box>
      </VStack>
    </Box>
  );
};

export default About;
