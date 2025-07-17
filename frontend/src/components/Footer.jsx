// src/components/Footer.jsx
import React from 'react';
import { Box, Flex, Text, HStack, Icon } from '@chakra-ui/react';
import { FaGlobe, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <Box
      as="footer"
      mt={16}
      bg="rgba(255, 255, 255, 0.85)"
      backdropFilter="blur(10px)"
      boxShadow="inner"
      py={4}
      px={6}
      color="gray.700"
    >
      <Flex
        direction={{ base: 'column', md: 'row' }}
        justify="space-between"
        align="center"
        maxW="6xl"
        mx="auto"
        textAlign={{ base: 'center', md: 'left' }}
        gap={3}
      >
        <Text fontWeight="medium">© {new Date().getFullYear()} MET360 – Coral Comp</Text>

        <HStack spacing={4}>
          <Flex align="center" gap={2}>
            <Icon as={FaEnvelope} />
            <Text fontSize="sm">info@coralcomp.com</Text>
          </Flex>
          <Flex align="center" gap={2}>
            <Icon as={FaGlobe} />
            <Text fontSize="sm">coralcomp.com</Text>
          </Flex>
        </HStack>
      </Flex>
    </Box>
  );
};

export default Footer;
