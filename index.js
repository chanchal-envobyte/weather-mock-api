const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Allow cross-origin requests
app.use(express.json()); // Parse JSON bodies

// Helper function to generate mock weather data
const generateMockWeather = (city) => {
  const conditions = ['Sunny', 'Cloudy', 'Rainy', 'Stormy', 'Snowy', 'Partly Cloudy'];
  const temp = Math.floor(Math.random() * 40) - 5; // Random temp between -5 and 35 Celsius
  const humidity = Math.floor(Math.random() * 60) + 40; // Random humidity between 40% and 100%
  const condition = conditions[Math.floor(Math.random() * conditions.length)];

  return {
    city: city || 'Unknown',
    temperature: temp,
    unit: 'C',
    humidity: `${humidity}%`,
    condition: condition,
    timestamp: new Date().toISOString()
  };
};

// 1. Health check endpoint
app.get('/', (req, res) => {
  res.json({
    status: 'success',
    message: 'Welcome to the Weather Mock API!'
  });
});

// 2. Get weather for a list of popular cities
app.get('/api/weather', (req, res) => {
  const cities = ['New York', 'London', 'Tokyo', 'Paris', 'Sydney'];
  const weatherData = cities.map(city => generateMockWeather(city));
  
  res.json({
    status: 'success',
    data: weatherData
  });
});

// 3. Get weather for a specific city
app.get('/api/weather/:city', (req, res) => {
  const city = req.params.city;
  const weatherData = generateMockWeather(city);
  
  res.json({
    status: 'success',
    data: weatherData
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Test the API at: http://localhost:${PORT}`);
});
