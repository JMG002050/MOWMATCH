import { useSelector } from "react-redux";

import Navbar from "../components/Navbar";
import DashboardSidebar from "../components/dashboard/DashboardSidebar";

function CustomerDashboardLayout({ children }) {
  const request = useSelector((state) => state.serviceRequest);
  const firstName = request.fullName?.trim().split(" ")[0] || "Customer";

  return (
    <main className="dashboard-page-shell min-h-screen bg-[#fff8e7] text-green-950">
      <Navbar />

      <div className="dashboard-shell">
        <aside className="dashboard-sidebar" aria-label="Dashboard sections">
          <div className="dashboard-sidebar-card">
            <div className="dashboard-sidebar-header">
              <p className="dashboard-eyebrow">MowMatch</p>
              <h1>{firstName}'s dashboard</h1>
              <p>{request.email || request.phone || "Signed in"}</p>
            </div>

            <DashboardSidebar />
          </div>
        </aside>

        <section className="dashboard-content" aria-label="Selected dashboard section">
          {children}
        </section>
      </div>
    </main>
  );
}

export default CustomerDashboardLayout;
