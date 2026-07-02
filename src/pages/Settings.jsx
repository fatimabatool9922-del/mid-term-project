export default function Settings() {
  return (
    <div>
      <h1 className="text-3xl text-cyan-400 mb-5">
        Settings
      </h1>

      <div className="bg-zinc-900 p-6 rounded-xl space-y-4">

        <p><strong>Theme:</strong> Dark</p>

        <p><strong>Notifications:</strong> ON</p>

        <p><strong>Language:</strong> English</p>

        <p><strong>Location:</strong> Karachi, Pakistan</p>

        <p><strong>Traffic Alerts:</strong> Enabled</p>

        <p><strong>Load Shedding Alerts:</strong> Enabled</p>

        <p><strong>Email Updates:</strong> Enabled</p>

        <p><strong>Dashboard Refresh:</strong> Every 5 Minutes</p>

        <p><strong>Account Status:</strong> Active</p>

        <button className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-lg text-black font-semibold">
          Save Changes
        </button>

      </div>
    </div>
  );
}