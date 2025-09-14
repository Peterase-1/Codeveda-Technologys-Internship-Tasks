import { weatherConditions } from '../types/weatherTypes';

const ForecastList = ({ forecastData }) => {
  if (!forecastData) return null;

  const dailyForecasts = forecastData.list.filter((item, index) => index % 8 === 0);

  const formatDay = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
  };

  return (
    <div className="backdrop-blur-md bg-white/10 rounded-3xl p-6 shadow-2xl border border-white/20">
      <h3 className="text-2xl font-bold text-white mb-6 text-center">5-Day Forecast</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
        {dailyForecasts.map((day, index) => {
          const condition = day.weather[0].main;
          const { icon } = weatherConditions[condition] || weatherConditions.Clouds;
          
          return (
            <div 
              key={day.dt} 
              className="bg-white/10 rounded-2xl p-4 text-center transform transition-all duration-300 hover:scale-105 hover:bg-white/20"
            >
              <p className="font-semibold text-white mb-2">{formatDay(day.dt)}</p>
              <div className="text-4xl my-3 animate-float">{icon}</div>
              <p className="text-xl font-bold text-white mb-1">{Math.round(day.main.temp)}°C</p>
              <p className="text-white/80 text-sm capitalize mb-2">{day.weather[0].description}</p>
              <div className="flex justify-center space-x-3 text-xs text-white/70">
                <span>H: {Math.round(day.main.temp_max)}°</span>
                <span>L: {Math.round(day.main.temp_min)}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ForecastList;