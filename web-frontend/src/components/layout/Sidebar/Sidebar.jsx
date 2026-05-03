import { NavLink } from 'react-router-dom';
import { useWarehouse } from '../../../context/WarehouseContext';
import { useAuth } from '../../../context/AuthContext';
import {
  LayoutDashboard, ScanSearch, Package, Bell, BarChart3,
  Map, ClipboardList, ChevronLeft, ChevronRight, LogOut, Settings, Zap
} from 'lucide-react';
import logo from "../../../assets/logo.png";
import './Sidebar.css';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard', roles: null },
  { path: '/detection', icon: ScanSearch, label: 'Pest Simulator', roles: null },
  { path: '/ai-detection', icon: Zap, label: 'AI Detection', roles: null },
  { path: '/inventory', icon: Package, label: 'Inventory', roles: null },
  { path: '/alerts', icon: Bell, label: 'Alerts', roles: null },
  { path: '/analytics', icon: BarChart3, label: 'Analytics', roles: ['admin', 'manager'] },
  { path: '/zones', icon: Map, label: 'Zones', roles: null },
  { path: '/activity', icon: ClipboardList, label: 'Activity Log', roles: ['admin', 'manager'] },
  { path: '/settings', icon: Settings, label: 'Settings', roles: null },
];

function Sidebar() {
  const { state, dispatch } = useWarehouse();
  const { user, logout } = useAuth();

  const collapsed = state?.sidebarCollapsed ?? false;

  const visibleItems = navItems.filter((item) => {
    if (!item.roles) return true;
    return item.roles.includes(user?.role);
  });

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>

      {/* LOGO */}
      <div className="sidebar-logo">
        <img src={logo} alt="logo" className="logo-img" />
        {!collapsed && (
          <div className="sidebar-logo-text">
            <span className="sidebar-logo-title">SmartWH</span>
            <span className="sidebar-logo-subtitle">Pest Detection</span>
          </div>
        )}
      </div>

      {/* NAV */}
      <nav className="sidebar-nav">
        {visibleItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-nav-item ${isActive ? 'active' : ''}`
            }
          >
            <div className="sidebar-nav-icon">
              <item.icon size={20} />
            </div>
            {!collapsed && (
              <span className="sidebar-nav-label">{item.label}</span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* FOOTER */}
      <div className="sidebar-footer">

        {/* USER ROW */}
        <div className="sidebar-user">
          <div className="sidebar-avatar">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>

          {!collapsed && (
            <>
              <div className="sidebar-user-info">
                <span className="sidebar-user-name">{user?.name || 'User'}</span>
                <span className="sidebar-user-role">{user?.role || 'user'}</span>
              </div>
              <button className="sidebar-logout" onClick={logout} title="Logout">
                <LogOut size={16} />
              </button>
            </>
          )}
        </div>

        {/* TOGGLE */}
        <button
          className="sidebar-toggle"
          onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>

      </div>
    </aside>
  );
}

export default Sidebar;