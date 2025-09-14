import { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastList from './components/ForecastList';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import WeatherHighlights from './components/WeatherHighlights';
import { useWeather } from './hooks/useWeather';
import './App.css';

function App() {
  const { weatherData, forecastData, loading, error, isApiKeyError, isCityError, searchQuery, setSearchQuery, fetchWeather } = useWeather();
  const [inputValue, setInputValue] = useState('');
  const [backgroundClass, setBackgroundClass] = useState('bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500');

  const handleSearchChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setSearchQuery(inputValue.trim());
    }
  };

  const handleRetry = () => {
    if (searchQuery) {
      fetchWeather(searchQuery);
    }
  };

  // Dynamic background based on weather condition
  useEffect(() => {
    if (weatherData) {
      const condition = weatherData.weather[0].main;
      switch(condition) {
        case 'Clear':
          setBackgroundClass('bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500');
          break;
        case 'Clouds':
          setBackgroundClass('bg-gradient-to-br from-blue-300 via-gray-400 to-gray-600');
          break;
        case 'Rain':
        case 'Drizzle':
          setBackgroundClass('bg-gradient-to-br from-blue-600 via-purple-700 to-indigo-800');
          break;
        case 'Snow':
          setBackgroundClass('bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300');
          break;
        case 'Thunderstorm':
          setBackgroundClass('bg-gradient-to-br from-gray-800 via-purple-900 to-blue-900');
          break;
        default:
          setBackgroundClass('bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500');
      }
    }
  }, [weatherData]);

  return (
    <div className={`min-h-screen transition-all duration-1000 ${backgroundClass}`}>
      <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      
      <Header />
      
      <main className="relative max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8 z-10">
        <div className="mb-8">
          <SearchBar
            value={inputValue}
            onChange={handleSearchChange}
            onSubmit={handleSearchSubmit}
            placeholder="Enter city name..."
          />
        </div>

        {loading && <LoadingSpinner />}
        
        {error && (
          <ErrorMessage 
            message={error} 
            onRetry={handleRetry} 
            isApiKeyError={isApiKeyError}
            isCityError={isCityError}
            searchQuery={searchQuery}
          />
        )}

        {weatherData && !loading && (
          <div className="space-y-8">
            <WeatherCard weatherData={weatherData} />
            <WeatherHighlights weatherData={weatherData} />
            <ForecastList forecastData={forecastData} />
          </div>
        )}

        {!weatherData && !loading && !error && (
          <div className="text-center py-20 backdrop-blur-md bg-white/10 rounded-3xl p-8 shadow-2xl border border-white/20">
            <div className="text-8xl mb-6 animate-pulse">🌤️</div>
            <h2 className="text-3xl font-bold text-white mb-4">Welcome to WeatherVibe</h2>
            <p className="text-white/80 text-lg">Discover your weather in style. Search for a city to begin!</p>
            <div className="mt-8 flex justify-center space-x-4">
              <div className="bg-white/20 rounded-lg p-4 animate-bounce" style={{ animationDelay: '0.1s' }}>
                <span className="text-2xl">🌡️</span>
                <p className="text-white text-sm mt-1">Real-time Temp</p>
              </div>
              <div className="bg-white/20 rounded-lg p-4 animate-bounce" style={{ animationDelay: '0.2s' }}>
                <span className="text-2xl">📊</span>
                <p className="text-white text-sm mt-1">Detailed Stats</p>
              </div>
              <div className="bg-white/20 rounded-lg p-4 animate-bounce" style={{ animationDelay: '0.3s' }}>
                <span className="text-2xl">🌎</span>
                <p className="text-white text-sm mt-1">Global Cities</p>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="relative bg-white/10 backdrop-blur-md mt-12 py-6 border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <p>Powered by OpenWeatherMap API • Made By Petros Asegid</p>
        </div>
      </footer>
    </div>
  );
}

export default App;