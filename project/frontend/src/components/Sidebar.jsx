import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/flood", label: "Flood Prediction" },
  { to: "/earthquake", label: "Earthquake" },
  { to: "/wildfire", label: "Wildfire" },
  { to: "/satellite", label: "Satellite Analysis" },
  { to: "/social-media", label: "Social Media" },
  { to: "/resource", label: "Resource Allocation" },
  { to: "/route", label: "Route Optimization" },
  { to: "/chatbot", label: "Citizen Chatbot" },
  { to: "/gis", label: "GIS Map" },
];

export default function Sidebar() {
  return (
    <aside className="w-56 bg-slate-800 text-slate-200 min-h-[calc(100vh-3.5rem)] p-4">
      <nav className="flex flex-col gap-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/"}
            className={({ isActive }) =>
              `px-3 py-2 rounded-md text-sm transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "hover:bg-slate-700 text-slate-300"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
