import { NavLink, useNavigate } from "react-router-dom";
import {
  CalendarDays,
  CreditCard,
  Home,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
  User,
} from "lucide-react";
import { useDispatch } from "react-redux";

import { signOutCustomer } from "../../features/serviceRequest/serviceRequestSlice";

const dashboardLinks = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard, end: true },
  { label: "My Pro", to: "/dashboard/my-pro", icon: ShieldCheck },
  { label: "My Schedule", to: "/dashboard/schedule", icon: CalendarDays },
  { label: "Properties", to: "/dashboard/properties", icon: Home },
  { label: "Payment", to: "/dashboard/payment", icon: CreditCard },
  { label: "My Account", to: "/dashboard/account", icon: User },
];

function DashboardSidebar({ variant = "sidebar" }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleSignOut() {
    dispatch(signOutCustomer());
    navigate("/", { replace: true });
  }

  return (
    <nav className={`dashboard-nav dashboard-nav-${variant}`} aria-label="Customer dashboard">
      <div className="dashboard-nav-list">
        {dashboardLinks.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `dashboard-nav-link${isActive ? " is-active" : ""}`
              }
            >
              <Icon size={20} aria-hidden="true" />
              <span>{link.label}</span>
            </NavLink>
          );
        })}
      </div>

      <button
        type="button"
        onClick={handleSignOut}
        className="dashboard-nav-link dashboard-nav-logout"
      >
        <LogOut size={20} aria-hidden="true" />
        <span>Logout</span>
      </button>
    </nav>
  );
}

export default DashboardSidebar;
