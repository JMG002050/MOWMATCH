import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

function getLoginState(location) {
  return {
    from: {
      pathname: location.pathname,
      search: location.search,
      hash: location.hash,
    },
  };
}

function getNextBookingStep(request, isPhoneVerified) {
  if (!request.selectedPro) return "/quotes";

  return isPhoneVerified ? "/checkout" : "/verify-phone";
}

function ProtectedRoute({
  children,
  requireAuth = true,
  requirePhoneVerified = false,
  requireSelectedPro = false,
  requireBookingConfirmed = false,
}) {
  const location = useLocation();
  const request = useSelector((state) => state.serviceRequest);
  const isAuthenticated =
    request.authentication?.isAuthenticated ?? request.isAuthenticated;
  const isPhoneVerified =
    request.phoneVerification?.isVerified ?? request.phoneVerified;

  if (
    requireAuth &&
    !isAuthenticated &&
    !(requirePhoneVerified && request.selectedPro && !isPhoneVerified)
  ) {
    return (
      <Navigate to="/login" replace state={getLoginState(location)} />
    );
  }

  if (requireSelectedPro && !request.selectedPro) {
    return <Navigate to="/quotes" replace />;
  }

  if (requirePhoneVerified && !isPhoneVerified) {
    return (
      <Navigate
        to={request.phone ? "/verify-phone" : "/request-service"}
        replace
        state={{ from: location }}
      />
    );
  }

  if (requireBookingConfirmed && !request.bookingConfirmed) {
    return (
      <Navigate
        to={getNextBookingStep(request, isPhoneVerified)}
        replace
        state={{ from: location }}
      />
    );
  }

  return children;
}

export default ProtectedRoute;
