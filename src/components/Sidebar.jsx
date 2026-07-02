import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-zinc-950 border-r border-zinc-800 p-5">

      <h1 className="text-cyan-400 text-2xl font-bold mb-8">
        Karachi Pulse
      </h1>

      <nav className="space-y-3">

        <NavLink to="/dashboard" className="block hover:text-cyan-400">
          🏠 Dashboard
        </NavLink>

        <NavLink to="/analytics" className="block hover:text-cyan-400">
          📊 Analytics
        </NavLink>

        <NavLink to="/traffic" className="block hover:text-cyan-400">
          🚦 Traffic
        </NavLink>

        <NavLink to="/loadshedding" className="block hover:text-cyan-400">
          ⚡ Load Shedding
        </NavLink>

        <NavLink to="/weather" className="block hover:text-cyan-400">
         🌤️ Weather
        </NavLink>

        <NavLink to="/profile" className="block hover:text-cyan-400">
          👤 Profile
        </NavLink>

        <NavLink to="/settings" className="block hover:text-cyan-400">
          ⚙️ Settings
        </NavLink>

      </nav>

    </div>
  );
}