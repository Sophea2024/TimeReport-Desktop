import "./Sidebar.css";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import {
  LayoutDashboard,
  Clock3,
  FileText,
  Settings,
  LogOut,
} from "lucide-react";

function Sidebar() {
  const menuItems = [
    {
      path: "/",
      name: "Dashboard",
      icon: <LayoutDashboard size={21} />
    },
    {
      path: "/timetracking",
      name: "Zeiterfassung",
      icon: <Clock3 size={21} />
    },
    {
      path: "/reports",
      name: "Berichte",
      icon: <FileText size={21} />
    },
    {
      path: "/settings",
      name: "Einstellungen",
      icon: <Settings size={21} />
    }
  ];

  const Navigate = useNavigate();
  const { logout } = useAuth();

  function handleLogout() {
    logout();
    Navigate("/login");
  }

  return (
    <aside className="sidebar">
      <div className="logo">
        <h2>
          Time<span>Report</span>
        </h2>
        <small>Arbeitszeit Management</small>
      </div>

      <nav className="menu">
        {menuItems.map((item)=>(
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({isActive}) =>
              isActive 
              ? "nav-link active"
              : "nav-link"
            }
          >

            {item.icon}
            <span>
              {item.name}
            </span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user">
          <div className="avatar">
            U
          </div>

          <div>
            <strong>User</strong>
            <small>Mitarbeiter</small>
          </div>
        </div>

        <button className="logout" onClick={handleLogout}>
          <LogOut size={20}/>
          <span>
            Abmelden
          </span>
        </button>
      </div>
    </aside>
  );
}


export default Sidebar;