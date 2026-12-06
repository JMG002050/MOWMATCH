import { lazy, Suspense } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import HomePage from "./pages/Home";
import RequestServicePage from "./pages/RequestService";
import RequestStatusPage from "./pages/RequestStatusPage";
import QuotesWaiting from "./pages/QuotesWaiting";
import VerifyPhone from "./pages/VerifyPhone";
import Checkout from "./pages/Checkout";
import Dashboard from "./pages/Dashboard";
import MyAccount from "./pages/MyAccount";
import MyLawnPro from "./pages/MyLawnPro";
import MySchedule from "./pages/MySchedule";
import PaymentMethods from "./pages/PaymentMethods";
import Properties from "./pages/Properties";
import ProtectedRoute from "./components/ProtectedRoute";
import ScrollToTop from "./components/ScrollToTop";
import AccountHome from "./pages/AccountHome";
import Login from "./pages/Login";
import BecomePro from "./pages/BecomePro";
import CustomerDashboardLayout from "./layouts/CustomerDashboardLayout";

const AuthTest = lazy(() => import("./pages/AuthTest"));

function protect(page, options) {
  return <ProtectedRoute {...options}>{page}</ProtectedRoute>;
}

function dashboardPage(page) {
  return protect(
    <CustomerDashboardLayout>{page}</CustomerDashboardLayout>,
    { requireBookingConfirmed: true }
  );
}

function App() {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />

      <div key={location.pathname} className="route-transition">
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/account" element={protect(<AccountHome />)} />
          <Route
            path="/auth-test"
            element={
              <Suspense fallback={<main className="p-6">Loading...</main>}>
                {import.meta.env.DEV ? <AuthTest /> : <Navigate to="/login" replace />}
              </Suspense>
            }
          />
          <Route path="/become-a-pro" element={<BecomePro />} />
          <Route path="/request-service" element={<RequestServicePage />} />
          <Route path="/quotes" element={<QuotesWaiting />} />
          <Route
            path="/verify-phone"
            element={protect(<VerifyPhone />, {
              requireAuth: false,
              requireSelectedPro: true,
            })}
          />
          <Route
            path="/checkout"
            element={protect(<Checkout />, {
              requireSelectedPro: true,
              requirePhoneVerified: true,
            })}
          />
          <Route
            path="/dashboard"
            element={dashboardPage(<Dashboard embedded />)}
          />
          <Route
            path="/dashboard/schedule"
            element={dashboardPage(<MySchedule embedded />)}
          />
          <Route
            path="/dashboard/account"
            element={dashboardPage(<MyAccount embedded />)}
          />
          <Route
            path="/dashboard/properties"
            element={dashboardPage(<Properties embedded />)}
          />
          <Route
            path="/dashboard/payment"
            element={dashboardPage(<PaymentMethods embedded />)}
          />
          <Route
            path="/dashboard/pro"
            element={dashboardPage(<MyLawnPro embedded />)}
          />
          <Route
            path="/dashboard/my-pro"
            element={dashboardPage(<MyLawnPro embedded />)}
          />
          <Route path="/request-status" element={<RequestStatusPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
