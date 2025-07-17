// src/components/Navbar.jsx
import React from 'react';
import {
  Box,
  Flex,
  Text,
  Link as ChakraLink,
  Image,
  HStack,
} from '@chakra-ui/react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Map', path: '/map' },
    { label: 'About', path: '/about' },
  ];

  return (
    <Box
      as="header"
      position="sticky"
      top={0}
      zIndex={10}
      bg="rgba(255, 255, 255, 0.85)"
      backdropFilter="blur(10px)"
      boxShadow="sm"
    >
      <Flex
        maxW="7xl"
        mx="auto"
        px={6}
        py={4}
        align="center"
        justify="space-between"
      >
        {/* Logo + Brand */}
        <Flex align="center" gap={3}>
          <Link to="/">
            <Image
              src="/images/logo.png"
              alt="Logo"
              height="40px"      // 🔧 adjust height
              width="auto"       // maintain aspect ratio
              objectFit="contain"
              borderRadius="md"  // optional rounded edges
            />
          </Link>
          {/*<Text fontSize="xl" fontWeight="bold" color="teal.600">
            MET360
          </Text>*/}
        </Flex>

        {/* Navigation Links */}
        <HStack spacing={6}>
          {navItems.map((item) => (
            <ChakraLink
              as={Link}
              to={item.path}
              key={item.label}
              fontWeight={location.pathname === item.path ? 'bold' : 'medium'}
              color={location.pathname === item.path ? 'teal.600' : 'gray.700'}
              _hover={{ textDecoration: 'underline', color: 'teal.700' }}
            >
              {item.label}
            </ChakraLink>
          ))}
        </HStack>
      </Flex>
    </Box>
  );
};

export default Navbar;
