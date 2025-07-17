import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Box, Heading, Text, Button, Spinner } from '@chakra-ui/react';
import MapComponent from '../components/MapComponent';

const StateMap = () => {
  const { stateName } = useParams();
  const navigate = useNavigate();
  const [airports, setAirports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/airports?state=${stateName}`)
      .then(res => {
        if (!Array.isArray(res.data)) throw new Error('Invalid response');
        setAirports(res.data);
      })
      .catch(() => setError('Could not fetch airports'))
      .finally(() => setLoading(false));
  }, [stateName]);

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
      <Heading size="lg" mb={4} textAlign="center">
        ✈️ Airports in {stateName}
      </Heading>

      <Button onClick={() => navigate('/map')} colorScheme="teal" mb={4}>
        ⬅ Back to State List
      </Button>

      {loading ? (
        <Spinner size="lg" />
      ) : error ? (
        <Text color="red.300">{error}</Text>
      ) : (
        <MapComponent
          options={{ cluster: true, heatmap: false, realtime: true }}
          airports={airports}
          onMarkerClick={(airport) => navigate(`/dashboard?id=${airport.id}`)}
        />

      )}
    </Box>
  );
};

export default StateMap;
