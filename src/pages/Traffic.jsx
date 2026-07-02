export default function Traffic() {
  const roads = [
    {
      road: "Shahrah-e-Faisal",
      status: "Heavy Traffic",
    },
    {
      road: "University Road",
      status: "Moderate",
    },
    {
      road: "Korangi Road",
      status: "Clear",
    },
    {
      road: "II Chundrigar Road",
      status: "Heavy",
    },
  ];

  return (
    <div>
      <h1 className="text-3xl text-cyan-400 mb-5">
        Traffic Monitor
      </h1>

      <div className="space-y-3">
        {roads.map((item, index) => (
          <div
            key={index}
            className="bg-zinc-900 p-4 rounded-xl"
          >
            <h3>{item.road}</h3>
            <p className="text-gray-400">{item.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}