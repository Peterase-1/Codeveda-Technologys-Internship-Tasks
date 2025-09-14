import { useState, useEffect } from 'react';
import { getCurrentWeather, getForecast, getWeatherByCoords } from '../services/weatherAPI';
import { useDebounce } from './useDebounce';

export const useWeather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isApiKeyError, setIsApiKeyError] = useState(false);
  const [isCityError, setIsCityError] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const fetchWeather = async (query) => {
    if (!query) return;
    
    setLoading(true);
    setError(null);
    setIsApiKeyError(false);
    setIsCityError(false);
    
    try {
      const [currentWeather, forecast] = await Promise.all([
        getCurrentWeather(query),
        getForecast(query)
      ]);
      
      setWeatherData(currentWeather);
      setForecastData(forecast);
    } catch (err) {
      // Check if it's an API key error
      if (err.message.includes('401') || err.message.includes('Invalid API key')) {
        setIsApiKeyError(true);
        setError('Invalid API key. Please check your API key configuration.');
      } 
      // Check if it's a city not found error
      else if (err.message.includes('404') || err.message.includes('city not found')) {
        setIsCityError(true);
        setError(`City "${query}" not found. Please check the spelling or try a different city.`);
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCoords = async (lat, lon) => {
    setLoading(true);
    setError(null);
    setIsApiKeyError(false);
    setIsCityError(false);
    
    try {
      const currentWeather = await getWeatherByCoords(lat, lon);
      const forecast = await getForecast(currentWeather.name);
      
      setWeatherData(currentWeather);
      setForecastData(forecast);
      setSearchQuery(currentWeather.name);
    } catch (err) {
      if (err.message.includes('401') || err.message.includes('Invalid API key')) {
        setIsApiKeyError(true);
        setError('Invalid API key. Please check your API key configuration.');
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (debouncedSearchQuery) {
      fetchWeather(debouncedSearchQuery);
    }
  }, [debouncedSearchQuery]);

  useEffect(() => {
    // Don't try to fetch by geolocation if we might have an API key issue
    if (!import.meta.env.VITE_WEATHER_API_KEY) {
      setIsApiKeyError(true);
      setError('API key not found. Please set up your OpenWeatherMap API key.');
      setLoading(false);
      return;
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          fetchWeatherByCoords(latitude, longitude);
        },
        (error) => {
          setError('Geolocation permission denied. Please search for a city.');
          setLoading(false);
        }
      );
    } else {
      setError('Geolocation is not supported by this browser.');
      setLoading(false);
    }
  }, []);

  return {
    weatherData,
    forecastData,
    loading,
    error,
    isApiKeyError,
    isCityError,
    searchQuery,
    setSearchQuery,
    fetchWeather
  };
};