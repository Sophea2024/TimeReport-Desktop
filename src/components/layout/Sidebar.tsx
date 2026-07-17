import "./Sidebar.css";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Clock3,
  FileText,
  Settings,
  LogOut,
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <h2>TimeReport</h2>
      </div>

      <nav className="menu">
        <NavLink to="/" end className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/timetracking"
          className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
        >
          <Clock3 size={20} />
          <span>Zeiterfassung</span>
        </NavLink>

        <NavLink to="/reports" className={({ isActive }) => isActive ? "nav-link active" : "nav-link" }>
          <FileText size={20} />
          <span>Berichte</span>
        </NavLink>

        <NavLink to="/settings" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <Settings size={20} />
          <span>Einstellungen</span>
        </NavLink>
        <div className="logout">
          <LogOut size={20} />
          <span>Abmelden</span>
        </div>
      </nav>
    </aside>
  );
}

export default Sidebar;