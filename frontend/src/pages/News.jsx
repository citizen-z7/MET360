// News.jsx
import { Box, Heading, Text, VStack } from '@chakra-ui/react';

const newsItems = [
  { title: "Storm Watch in Texas", date: "June 12, 2025", summary: "Heavy thunderstorms expected in the evening." },
  { title: "Heatwave in California", date: "June 11, 2025", summary: "Temperatures to reach 110°F in some areas." },
];

const News = () => (
  <Box>
    <Heading mb={6}>Latest Weather News</Heading>
    <VStack align="stretch" spacing={4}>
      {newsItems.map((news, i) => (
        <Box key={i} p={5} shadow="sm" borderWidth="1px" borderRadius="lg" bg="white">
          <Heading size="md">{news.title}</Heading>
          <Text fontSize="sm" color="gray.500">{news.date}</Text>
          <Text mt={2}>{news.summary}</Text>
        </Box>
      ))}
    </VStack>
  </Box>
);
export default News;
