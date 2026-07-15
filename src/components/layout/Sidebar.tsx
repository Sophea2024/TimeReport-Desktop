import "./Sidebar.css";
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

      <nav>
        <ul>
          <li>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </li>

          <li>
            <Clock3 size={20} />
            <span>Zeiterfassung</span>
          </li>

          <li>
            <FileText size={20} />
            <span>Berichte</span>
          </li>

          <li>
            <Settings size={20} />
            <span>Einstellungen</span>
          </li>

          <li className="logout">
            <LogOut size={20} />
            <span>Abmelden</span>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;