export default function Loadshedding() {
  const areas = [
    {
      area: "Gulshan-e-Iqbal",
      time: "2 PM - 4 PM",
    },
    {
      area: "Korangi",
      time: "5 PM - 7 PM",
    },
    {
      area: "Nazimabad",
      time: "No Load Shedding",
    },
    {
      area: "Malir",
      time: "8 PM - 10 PM",
    },
  ];

  return (
    <div>
      <h1 className="text-3xl text-cyan-400 mb-5">
        Load Shedding Schedule
      </h1>

      <table className="w-full bg-zinc-900 rounded-xl">
        <thead>
          <tr>
            <th className="p-3">Area</th>
            <th className="p-3">Schedule</th>
          </tr>
        </thead>

        <tbody>
          {areas.map((item, index) => (
            <tr key={index}>
              <td className="p-3">{item.area}</td>
              <td className="p-3">{item.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}