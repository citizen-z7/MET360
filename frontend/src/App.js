import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Box, Flex } from '@chakra-ui/react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackgroundVideo from './components/BackgroundVideo'; // ✅ import video

import Home from './pages/Home';
import WeatherDashboard from './pages/WeatherDashboard';
import MapPage from './pages/MapPage';
import StateMap from './pages/StateMap';
import About from './pages/About';

function App() {
  return (
    <>
      <BackgroundVideo /> {/* ✅ Always behind all content */}

      <Flex direction="column" minHeight="100vh" bg="transparent" position="relative" zIndex={1}>
        
        <Navbar />

        {/* Main content takes remaining space */}
        <Box flex="1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<WeatherDashboard />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/state/:stateName" element={<StateMap />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </Box>

        <Footer />
      </Flex>
    </>
  );
}

export default App;
