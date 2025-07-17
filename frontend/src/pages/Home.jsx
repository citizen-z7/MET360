import React from 'react';
import {
  Box,
  Heading,
  Text,
  Button,
  VStack,
  Icon,
  SimpleGrid,
} from '@chakra-ui/react';
import { FaPlaneDeparture, FaInfoCircle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const MotionBox = motion(Box);
const MotionHeading = motion(Heading);
const MotionText = motion(Text);
const MotionButton = motion(Button);

const Home = () => {
  const navigate = useNavigate();
  

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <MotionBox
      maxW="6xl"
      mx="auto"
      mt={[10, 20]}
      py={10}
      px={6}
      bg="rgba(255, 255, 255, 0.85)"
      borderRadius="2xl"
      boxShadow="2xl"
      backdropFilter="blur(10px)"
      color="gray.800"
      initial="hidden"
      animate="visible"
      variants={stagger}
    >
      <VStack spacing={8} align="center">
        <MotionHeading
          size="2xl"
          color="teal.600"
          textAlign="center"
          variants={fadeInUp}
        >
          Welcome to Coral Comp's MET360
        </MotionHeading>

        <MotionText
          fontSize="xl"
          textAlign="center"
          maxW="3xl"
          variants={fadeInUp}
        >
          Revolutionizing aerospace safety with real-time weather intelligence.
          Our platform, <strong>MET360</strong>, delivers advanced weather predictions to safeguard flights worldwide.
        </MotionText>

        <SimpleGrid columns={[1, 3]} spacing={6} pt={6}>
          <Box textAlign="center">
            <Icon as={FaPlaneDeparture} w={8} h={8} color="teal.500" mb={2} />
            <Text fontWeight="bold">Real-Time Aviation Forecasts</Text>
            <Text fontSize="sm">Global coverage and precision alerts for takeoffs, landings, and rerouting.</Text>
          </Box>
          <Box textAlign="center">
            <Icon as={FaInfoCircle} w={8} h={8} color="teal.500" mb={2} />
            <Text fontWeight="bold">Early Warnings for Extreme Weather</Text>
            <Text fontSize="sm">Detect microbursts, fog, and hail before they become threats.</Text>
          </Box>
          <Box textAlign="center">
            <Icon as={FaPlaneDeparture} w={8} h={8} color="teal.500" mb={2} />
            <Text fontWeight="bold">Built for Safety</Text>
            <Text fontSize="sm">Designed to prevent disasters and ensure safer skies worldwide.</Text>
          </Box>
        </SimpleGrid>

        <MotionText
          fontSize="md"
          textAlign="center"
          maxW="3xl"
          pt={4}
          variants={fadeInUp}
        >
          Join the movement to prevent weather-related air disasters and create safer, smarter skies.
        </MotionText>

        <VStack spacing={4} pt={4}>
          <MotionButton
            colorScheme="teal"
            size="lg"
            variants={fadeInUp}
            onClick={() => navigate('/dashboard')}
            leftIcon={<Icon as={FaPlaneDeparture} />}
          >
            Explore MET360 Dashboard
          </MotionButton>

          <MotionButton
            variant="outline"
            size="md"
            colorScheme="teal"
            variants={fadeInUp}
            onClick={() => navigate('/about')}
            leftIcon={<Icon as={FaInfoCircle} />}
          >
            Learn More About Us
          </MotionButton>
        </VStack>
      </VStack>
    </MotionBox>
  );
};

export default Home;
