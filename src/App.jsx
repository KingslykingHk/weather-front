import React, { useState } from "react";

export default function App() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const getWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);

    try {
      const res = await fetch(`https://weather-back-4zdb.onrender.com/weather?city=${city}`);

      const result = await res.json();

      setTimeout(() => {
        setData(result);
        setLoading(false);
      }, 350);
    } catch {
      setData({ error: "Network Error" });
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-700 via-blue-600 to-cyan-600 
                    flex justify-center items-center px-4 py-10">

      {/* MAIN WRAPPER - COMPACT & CENTERED */}
      <div className="w-full max-w-3xl bg-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20">

        {/* TITLE */}
        <h1 className="text-center text-4xl md:text-5xl font-extrabold text-white drop-shadow mb-8">
          Weather App
        </h1>

        {/* INPUT + BUTTON */}
        <div className="flex flex-col md:flex-row gap-3 mb-8 justify-center">
          <input
            type="text"
            placeholder="Enter City..."
            className="flex-1 p-3 rounded-xl bg-white/20 text-white placeholder-white/60 
                       border border-white/30 outline-none focus:ring-2 focus:ring-white/40 text-base"
            onChange={(e) => setCity(e.target.value)}
          />

          <button
            onClick={getWeather}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-lg 
                       font-semibold shadow-lg hover:scale-105 transition active:scale-95"
          >
            {loading ? "Loading..." : "Get Weather"}
          </button>
        </div>

        {/* WEATHER CARD */}
        {data && (
          <div className="w-full bg-white/10 border border-white/20 backdrop-blur-lg rounded-2xl p-8 shadow-xl">

            {data.error ? (
              <p className="text-center text-red-300 text-xl font-semibold">{data.error}</p>
            ) : (
              <>
                {/* TOP SECTION */}
                <div className="flex flex-col items-center text-center mb-6">
                  
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-1">
                    {data.location}
                  </h2>

                  <p className="text-white/80 text-sm mb-1">
                    {data.region}, {data.country}
                  </p>

                  <p className="text-white/70 text-xs mb-4">
                    {data.localtime}
                  </p>

                  <img
                    src={data.icon}
                    alt="weather"
                    className="w-20 md:w-24 drop-shadow-2xl animate-pulseSlow mb-3"
                  />
                </div>

                {/* TEMPERATURE */}
                <div className="text-center">
                  <p className="text-5xl md:text-6xl font-extrabold text-white">
                    {data.temperature}°C
                  </p>

                  <p className="text-xl text-white/90 mt-2 font-medium">
                    {data.condition}
                  </p>
                </div>

                {/* WIND SPEED */}
                <div className="mt-8 flex justify-center">
                  <div className="bg-white/10 backdrop-blur-lg px-8 py-4 rounded-xl border border-white/20 text-center">
                    <p className="text-lg text-white/90">Wind Speed</p>
                    <p className="text-2xl font-bold text-white mt-1">
                      {data.wind} km/h
                    </p>
                  </div>
                </div>
              </>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
