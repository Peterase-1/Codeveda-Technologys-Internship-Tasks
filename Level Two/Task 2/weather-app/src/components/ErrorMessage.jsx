const ErrorMessage = ({ message, onRetry, isApiKeyError = false, isCityError = false, searchQuery = "" }) => {
  return (
    <div className="backdrop-blur-md bg-white/10 rounded-3xl p-8 shadow-2xl border border-white/20 text-center">
      <div className="text-6xl mb-4">🔍</div>
      
      {isCityError ? (
        <>
          <h3 className="text-2xl font-bold text-white mb-3">City Not Found</h3>
          <p className="text-white/80 mb-4">{message}</p>
          <div className="bg-white/10 rounded-2xl p-4 mb-6">
            <p className="text-white text-sm mb-2">Try these suggestions:</p>
            <ul className="text-white/70 text-sm list-disc list-inside space-y-1">
              <li>Check the spelling of "{searchQuery}"</li>
              <li>Try a larger city nearby</li>
              <li>Use English city names</li>
              <li>Include country code (e.g., "London, UK")</li>
            </ul>
          </div>
        </>
      ) : isApiKeyError ? (
        <>
          <h3 className="text-2xl font-bold text-white mb-3">API Key Issue</h3>
          <p className="text-white/80 mb-4">{message}</p>
          <div className="bg-white/10 rounded-2xl p-4 mb-6">
            <p className="text-white text-sm mb-3">API Key Setup Instructions:</p>
            <ol className="list-decimal list-inside text-white/70 text-sm space-y-1">
              <li>Sign up at <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer" className="text-blue-300 underline">OpenWeatherMap</a></li>
              <li>Go to your <a href="https://home.openweathermap.org/api_keys" target="_blank" rel="noopener noreferrer" className="text-blue-300 underline">API Keys section</a></li>
              <li>Copy your API key</li>
              <li>Create a <code className="bg-white/20 px-1 rounded">.env</code> file in the root directory</li>
              <li>Add: <code className="bg-white/20 px-1 rounded">VITE_WEATHER_API_KEY=your_actual_key_here</code></li>
              <li>Restart your development server</li>
            </ol>
          </div>
        </>
      ) : (
        <>
          <h3 className="text-2xl font-bold text-white mb-3">Something Went Wrong</h3>
          <p className="text-white/80 mb-6">{message}</p>
        </>
      )}
      
      {onRetry && (
        <button
          onClick={onRetry}
          className="bg-white/30 hover:bg-white/40 text-white font-medium rounded-2xl px-6 py-3 backdrop-blur-md transition-all duration-300 transform hover:scale-105"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;