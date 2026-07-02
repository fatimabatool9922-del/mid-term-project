export default function Analytics() {
  return (
    <div>
      <h1 className="text-3xl text-cyan-400 mb-5">
        Analytics
      </h1>

      <div className="grid md:grid-cols-3 gap-4">

        <div className="bg-zinc-900 p-5 rounded-xl">
          Monthly Visitors
          <h2 className="text-2xl">45,000</h2>
        </div>

        <div className="bg-zinc-900 p-5 rounded-xl">
          Traffic Reports
          <h2 className="text-2xl">1,200</h2>
        </div>

        <div className="bg-zinc-900 p-5 rounded-xl">
          Active Alerts
          <h2 className="text-2xl">42</h2>
        </div>

      </div>
    </div>
  );
}