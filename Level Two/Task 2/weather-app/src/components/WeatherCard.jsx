import { weatherConditions } from '../types/weatherTypes';

const WeatherCard = ({ weatherData }) => {
  if (!weatherData) return null;

  const { name, main, weather, wind, sys, dt } = weatherData;
  const condition = weather[0].main;
  const { icon, textColor } = weatherConditions[condition] || weatherConditions.Clouds;

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString([], { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="backdrop-blur-md bg-white/10 rounded-3xl p-8 shadow-2xl border border-white/20 transform transition-all duration-500 hover:shadow-2xl">
      <div className="flex flex-col md:flex-row justify-between items-start">
        <div className="flex-1">
          <div className="flex items-center mb-4">
            <h2 className="text-3xl font-bold text-white mr-3">{name}</h2>
            <span className="text-white bg-white/20 px-3 py-1 rounded-full text-sm">
              {sys.country}
            </span>
          </div>
          <p className="text-white/80 mb-2">{formatDate(dt)}</p>
          <p className="text-6xl font-bold text-white mb-2">{Math.round(main.temp)}°C</p>
          <div className="flex items-center">
            <span className="text-3xl mr-2">{icon}</span>
            <p className="text-xl text-white capitalize">{weather[0].description}</p>
          </div>
        </div>
        
        <div className="text-right mt-4 md:mt-0">
          <div className="text-8xl animate-float">{icon}</div>
          <div className="mt-4 bg-white/20 rounded-xl p-3">
            <p className="text-white text-sm">Feels like {Math.round(main.feels_like)}°C</p>
            <p className="text-white text-sm">High: {Math.round(main.temp_max)}°C</p>
            <p className="text-white text-sm">Low: {Math.round(main.temp_min)}°C</p>
          </div>
        </div>
      </div>
      
      <div className="mt-8 pt-6 border-t border-white/20">
        <div className="flex justify-around text-center">
          <div>
            <p className="text-white/70 text-sm">Sunrise</p>
            <p className="text-white font-semibold text-lg">{formatTime(sys.sunrise)}</p>
          </div>
          <div>
            <p className="text-white/70 text-sm">Sunset</p>
            <p className="text-white font-semibold text-lg">{formatTime(sys.sunset)}</p>
          </div>
          <div>
            <p className="text-white/70 text-sm">Wind</p>
            <p className="text-white font-semibold text-lg">{wind.speed} m/s</p>
          </div>
          <div>
            <p className="text-white/70 text-sm">Humidity</p>
            <p className="text-white font-semibold text-lg">{main.humidity}%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;