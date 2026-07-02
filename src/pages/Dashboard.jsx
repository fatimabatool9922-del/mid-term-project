export default function Dashboard() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-cyan-400 mb-6">
        Karachi Dashboard
      </h1>

      <div className="grid md:grid-cols-4 gap-4">
        <div className="bg-zinc-900 p-5 rounded-xl">
          <h3 className="text-gray-400">Population</h3>
          <p className="text-2xl font-bold">20.3M</p>
        </div>

        <div className="bg-zinc-900 p-5 rounded-xl">
          <h3 className="text-gray-400">Traffic Alerts</h3>
          <p className="text-2xl font-bold text-red-400">
            12 Roads Busy
          </p>
        </div>

        <div className="bg-zinc-900 p-5 rounded-xl">
          <h3 className="text-gray-400">AQI</h3>
          <p className="text-2xl font-bold text-yellow-400">
            82
          </p>
        </div>

        <div className="bg-zinc-900 p-5 rounded-xl">
          <h3 className="text-gray-400">Load Shedding Areas</h3>
          <p className="text-2xl font-bold text-orange-400">
            8 Areas
          </p>
        </div>
      </div>

      <div className="bg-zinc-900 p-5 rounded-xl mt-6">
        <h3 className="text-cyan-400 mb-2">
          Karachi City Update
        </h3>

        <p>
          Traffic congestion reported on Shahrah-e-Faisal.
          AQI remains moderate across the city.
        </p>
      </div>
    </div>
  );
}