import React, { useEffect, useState } from 'react';
import {
  Box, Heading, Text, Select, VStack, Spinner,
  Stat, StatLabel, StatNumber, SimpleGrid, Flex, Badge, IconButton,
  Slider, SliderTrack, SliderFilledTrack, SliderThumb
} from '@chakra-ui/react';
import { FaMoon, FaSun } from 'react-icons/fa';
import { useColorMode } from '@chakra-ui/react';

const WeatherDashboard = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  const [allAirports, setAllAirports] = useState([]);
  const [selectedAirport, setSelectedAirport] = useState('');
  const [actualData, setActualData] = useState(null);
  const [forecastData, setForecastData] = useState([]);
  const [forecastTimes, setForecastTimes] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [unitSystem, setUnitSystem] = useState('metric');
  const [forecastHours, setForecastHours] = useState(24);

  const toFahrenheit = c => (c * 9 / 5 + 32).toFixed(1);
  const toMPH = ms => (ms * 2.237).toFixed(1);

  useEffect(() => {
    fetch('http://localhost:5000/api/airports')
      .then(res => res.json())
      .then(data => {
        setAllAirports(data);
        if (data.length > 0) setSelectedAirport(data[0].id);
      })
      .catch(err => console.error('Failed to fetch airports:', err))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!selectedAirport) return;
    fetch(`http://localhost:5000/api/airports/${selectedAirport}`)
      .then(res => res.json())
      .then(setActualData)
      .catch(err => console.error('Failed to fetch actual data:', err));
  }, [selectedAirport]);

  useEffect(() => {
    if (!selectedAirport) return;
    fetch(`http://localhost:5000/api/forecast?id=${selectedAirport}&hours=${forecastHours}`)
      .then(res => res.json())
      .then(data => {
        console.log("🟢 Raw forecast data:", data);
        const flatData = Array.isArray(data.forecast_temperature?.[0])
          ? data.forecast_temperature[0]
          : data.forecast_temperature || [];

        console.log("📊 Flattened forecastData:", flatData);
        setForecastData(flatData);
        setForecastTimes(data.forecast_times || []);
        setMetrics(data.metrics || null);
      })
      .catch(err => console.error('Failed to fetch forecast:', err));
  }, [selectedAirport, forecastHours]);

  const limitedData = forecastData.slice(0, forecastHours);
  const limitedTimes = forecastTimes.slice(0, forecastHours);

  return (
    <Box maxW="6xl" mx="auto" py={10} px={6} color="gray.800">
      <Flex justify="space-between" align="center" mb={6}>
        <Heading fontSize={["2xl", "3xl"]} color="teal.500">📊 MET360 Forecast Dashboard</Heading>
        <IconButton icon={colorMode === 'light' ? <FaMoon /> : <FaSun />} onClick={toggleColorMode} aria-label="Toggle color mode" />
      </Flex>

      {loading ? (
        <Spinner size="xl" color="teal.400" />
      ) : (
        <VStack spacing={8} align="stretch">
          <Flex gap={4} wrap="wrap">
            <Box flex={1}>
              <Text fontWeight="semibold" mb={1}>Select Airport</Text>
              <Select value={selectedAirport} onChange={e => setSelectedAirport(e.target.value)} bg="white" borderColor="gray.300">
                {allAirports.map(ap => (
                  <option key={ap.id} value={ap.id}>{ap.airportName || `${ap.city} (${ap.id})`}</option>
                ))}
              </Select>
            </Box>
            <Box>
              <Text fontWeight="semibold" mb={1}>Units</Text>
              <Select value={unitSystem} onChange={e => setUnitSystem(e.target.value)} bg="white" borderColor="gray.300">
                <option value="metric">Metric (°C, m/s)</option>
                <option value="imperial">Imperial (°F, mph)</option>
              </Select>
            </Box>
            <Box>
              <Text fontWeight="semibold" mb={1}>Forecast Hours: {forecastHours}</Text>
              <Slider min={3} max={24} step={3} value={forecastHours} onChange={setForecastHours} width="200px">
                <SliderTrack><SliderFilledTrack /></SliderTrack>
                <SliderThumb boxSize={4} />
              </Slider>
              <Text fontWeight="medium">Showing {limitedData.length} hour(s) forecast</Text>
            </Box>
          </Flex>

          {/* Observed data */}
          {actualData && (
            <Flex bg="white" p={5} borderRadius="md" justify="space-between" wrap="wrap" boxShadow="md">
              <Box>
                <Text fontWeight="bold" fontSize="lg" color="teal.600">{actualData.airportName}</Text>
                <Text>ID: {actualData.id} • {actualData.city}</Text>
                <Text>
                  Observed at: {
                    new Date(actualData.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
                  }
                </Text>
              </Box>
              <Stat textAlign="center">
                <StatLabel>Observed Temp</StatLabel>
                <StatNumber fontSize="2xl">
                  {unitSystem === 'metric' ? `${actualData.temp} °C` : `${toFahrenheit(actualData.temp)} °F`}
                </StatNumber>
              </Stat>
            </Flex>
          )}

          {/* Forecast cards */}
          <SimpleGrid columns={[1, 2, 3]} spacing={6}>
            {limitedData.map((f, idx) => (
              <Box key={idx} bg="white" p={4} borderRadius="md" boxShadow="md">
                <Text fontWeight="bold" mb={2}>
                  {idx + 1} Hour Prediction ({limitedTimes[idx]
                    ? new Date(limitedTimes[idx]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
                    : `+${f.hour}h`}
                  )
                </Text>

                <Text>🌡 Temp: {unitSystem === 'metric' ? `${f.temp} °C` : `${toFahrenheit(f.temp)} °F`}</Text>
                <Text>💧 Dew Point: {unitSystem === 'metric' ? `${f.dewp} °C` : `${toFahrenheit(f.dewp)} °F`}</Text>
                <Text>🌬 Wind Speed: {unitSystem === 'metric' ? `${f.wspd} m/s` : `${toMPH(f.wspd)} mph`}</Text>
                <Text>🧭 Wind Dir: {f.wdir}°</Text>
                <Text>🌫 Visibility: {f.visib} km</Text>
                <Text>☁️ Cloud Cover: {f.cover}</Text>
                <Badge mt={2} colorScheme="green">{f.fltcat}</Badge>
              </Box>
            ))}
          </SimpleGrid>
        </VStack>
      )}
    </Box>
  );
};

export default WeatherDashboard;
