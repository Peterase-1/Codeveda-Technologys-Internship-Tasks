import { weatherConditions } from '../types/weatherTypes';

const WeatherHighlights = ({ weatherData }) => {
  if (!weatherData) return null;

  const { main, wind, visibility, clouds } = weatherData;
  const condition = weatherData.weather[0].main;
  const { bgColor } = weatherConditions[condition] || weatherConditions.Clouds;

  const highlights = [
    {
      title: 'Feels Like',
      value: `${Math.round(main.feels_like)}°C`,
      icon: '🌡️',
      description: 'How it actually feels outside'
    },
    {
      title: 'Humidity',
      value: `${main.humidity}%`,
      icon: '💧',
      description: 'Amount of moisture in the air'
    },
    {
      title: 'Wind Speed',
      value: `${wind.speed} m/s`,
      icon: '💨',
      description: 'Current wind conditions'
    },
    {
      title: 'Pressure',
      value: `${main.pressure} hPa`,
      icon: '📊',
      description: 'Atmospheric pressure'
    },
    {
      title: 'Visibility',
      value: `${(visibility / 1000).toFixed(1)} km`,
      icon: '👁️',
      description: 'How far you can see'
    },
    {
      title: 'Cloudiness',
      value: `${clouds.all}%`,
      icon: '☁️',
      description: 'Cloud cover percentage'
    }
  ];

  return (
    <div className="backdrop-blur-md bg-white/10 rounded-3xl p-6 shadow-2xl border border-white/20">
      <h3 className="text-2xl font-bold text-white mb-6 text-center">Today's Highlights</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {highlights.map((item, index) => (
          <div 
            key={index} 
            className="bg-white/10 rounded-2xl p-5 text-center transform transition-all duration-300 hover:scale-105 hover:bg-white/20"
          >
            <div className="text-3xl mb-2">{item.icon}</div>
            <h4 className="text-white font-semibold mb-1">{item.title}</h4>
            <p className="text-2xl font-bold text-white mb-2">{item.value}</p>
            <p className="text-white/70 text-sm">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherHighlights;