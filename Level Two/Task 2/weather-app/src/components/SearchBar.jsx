const SearchBar = ({ value, onChange, onSubmit, placeholder = "Search for a city..." }) => {
  return (
    <form onSubmit={onSubmit} className="w-full max-w-2xl mx-auto">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 flex items-center pl-5 pointer-events-none">
          <svg className="w-5 h-5 text-white/70" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
          </svg>
        </div>
        <input
          type="text"
          value={value}
          onChange={onChange}
          className="block w-full p-5 pl-14 text-lg text-white bg-white/20 border border-white/30 rounded-2xl focus:ring-2 focus:ring-white/50 focus:border-white/50 focus:outline-none backdrop-blur-md placeholder:text-white/70"
          placeholder={placeholder}
        />
        <button
          type="submit"
          className="text-white absolute right-2.5 bottom-2.5 bg-white/30 hover:bg-white/40 focus:ring-2 focus:outline-none focus:ring-white/50 font-medium rounded-2xl text-sm px-6 py-3 backdrop-blur-md transition-all duration-300 transform hover:scale-105"
        >
          Search
        </button>
      </div>
    </form>
  );
};

export default SearchBar;