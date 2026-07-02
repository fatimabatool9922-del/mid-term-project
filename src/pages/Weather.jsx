import React from "react";

function Weather() {
  return (
    <div className="bg-black text-white min-h-screen p-6">

      {/* Heading */}
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold text-cyan-400">
          Karachi Pulse
        </h1>
        <p className="text-gray-400 mt-2">
          Weather Dashboard
        </p>
      </div>

      {/* Search */}
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="Search City..."
          className="w-80 p-3 rounded-l-lg bg-gray-800 border border-gray-600 outline-none"
        />
        <button className="bg-cyan-500 hover:bg-cyan-600 px-6 rounded-r-lg">
          Search
        </button>
      </div>

      {/* Weather Card */}
      <div className="bg-gray-900 rounded-2xl p-8 shadow-lg">

        <div className="flex justify-between items-center flex-wrap">

          <div>
            <h2 className="text-3xl font-bold">📍 Karachi</h2>
            <p className="text-gray-400">Pakistan</p>
          </div>

          <div className="text-center">
            <h1 className="text-7xl">☀️</h1>
            <h2 className="text-5xl font-bold">34°C</h2>
            <p className="text-yellow-400">Sunny</p>
          </div>

        </div>

        {/* Details */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-10">

          <div className="bg-gray-800 rounded-xl p-5 text-center">
            <h2 className="text-4xl">💨</h2>
            <p className="text-gray-400 mt-2">Wind</p>
            <h3 className="font-bold">18 km/h</h3>
          </div>

          <div className="bg-gray-800 rounded-xl p-5 text-center">
            <h2 className="text-4xl">💧</h2>
            <p className="text-gray-400 mt-2">Humidity</p>
            <h3 className="font-bold">65%</h3>
          </div>

          <div className="bg-gray-800 rounded-xl p-5 text-center">
            <h2 className="text-4xl">🌡️</h2>
            <p className="text-gray-400 mt-2">Feels Like</p>
            <h3 className="font-bold">38°C</h3>
          </div>

          <div className="bg-gray-800 rounded-xl p-5 text-center">
            <h2 className="text-4xl">🌧️</h2>
            <p className="text-gray-400 mt-2">Rain</p>
            <h3 className="font-bold">20%</h3>
          </div>

        </div>

      </div>

      {/* Alerts */}
      <h2 className="text-3xl font-bold mt-10 mb-5 text-cyan-400">
        Weather Alerts
      </h2>

      <div className="grid md:grid-cols-3 gap-5">

        <div className="bg-green-600 p-5 rounded-xl hover:scale-105 duration-300">
          <h2 className="text-2xl font-bold">🟢 Safe</h2>
          <p className="mt-2">
            Weather conditions are normal.
          </p>
        </div>

        <div className="bg-yellow-400 text-black p-5 rounded-xl hover:scale-105 duration-300">
          <h2 className="text-2xl font-bold">🟡 Warning</h2>
          <p className="mt-2">
            High temperature expected.
          </p>
        </div>

        <div className="bg-red-600 p-5 rounded-xl hover:scale-105 duration-300">
          <h2 className="text-2xl font-bold">🔴 Danger</h2>
          <p className="mt-2">
            Storm or extreme heat alert.
          </p>
        </div>

      </div>

      {/* Forecast */}
      <h2 className="text-3xl font-bold mt-12 mb-5 text-cyan-400">
        5-Day Forecast
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-5">

        <div className="bg-gray-900 rounded-xl p-5 text-center hover:bg-gray-800">
          <h1 className="text-5xl">☀️</h1>
          <h3 className="font-bold mt-2">Mon</h3>
          <p>33°C</p>
        </div>

        <div className="bg-gray-900 rounded-xl p-5 text-center hover:bg-gray-800">
          <h1 className="text-5xl">🌤️</h1>
          <h3 className="font-bold mt-2">Tue</h3>
          <p>35°C</p>
        </div>

        <div className="bg-gray-900 rounded-xl p-5 text-center hover:bg-gray-800">
          <h1 className="text-5xl">⛅</h1>
          <h3 className="font-bold mt-2">Wed</h3>
          <p>36°C</p>
        </div>

        <div className="bg-gray-900 rounded-xl p-5 text-center hover:bg-gray-800">
          <h1 className="text-5xl">🌦️</h1>
          <h3 className="font-bold mt-2">Thu</h3>
          <p>34°C</p>
        </div>

        <div className="bg-gray-900 rounded-xl p-5 text-center hover:bg-gray-800">
          <h1 className="text-5xl">🌧️</h1>
          <h3 className="font-bold mt-2">Fri</h3>
          <p>31°C</p>
        </div>

      </div>

    </div>
  );
}

export default Weather;