export default function DashboardCard({
  title,
  value,
  change,
}) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
      <h3 className="text-zinc-400">{title}</h3>

      <div className="mt-3 text-3xl font-bold">
        {value}
      </div>

      <p className="text-green-400 mt-2">
        {change}
      </p>
    </div>
  );
}