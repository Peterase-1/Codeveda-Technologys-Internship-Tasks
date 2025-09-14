import axios from 'axios';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const weatherAPI = axios.create({
  baseURL: BASE_URL,
  params: {
    appid: API_KEY,
    units: 'metric'
  }
});

export const getCurrentWeather = async (query) => {
  try {
    const response = await weatherAPI.get('/weather', {
      params: { q: query }
    });
    return response.data;
  } catch (error) {
    if (error.response?.status === 404) {
      throw new Error(`City "${query}" not found. Please check the spelling and try again.`);
    } else if (error.response?.status === 401) {
      throw new Error('Invalid API key. Please check your API key configuration.');
    } else {
      throw new Error(error.response?.data?.message || 'Failed to fetch weather data');
    }
  }
};

export const getForecast = async (query) => {
  try {
    const response = await weatherAPI.get('/forecast', {
      params: { q: query }
    });
    return response.data;
  } catch (error) {
    if (error.response?.status === 404) {
      throw new Error(`City "${query}" not found. Please check the spelling and try again.`);
    } else if (error.response?.status === 401) {
      throw new Error('Invalid API key. Please check your API key configuration.');
    } else {
      throw new Error(error.response?.data?.message || 'Failed to fetch forecast data');
    }
  }
};

export const getWeatherByCoords = async (lat, lon) => {
  try {
    const response = await weatherAPI.get('/weather', {
      params: { lat, lon }
    });
    return response.data;
  } catch (error) {
    if (error.response?.status === 401) {
      throw new Error('Invalid API key. Please check your API key configuration.');
    } else {
      throw new Error(error.response?.data?.message || 'Failed to fetch weather data');
    }
  }
};