import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate } from "react-router-dom";
import { AlertCircle, CalendarDays, CreditCard, Home, MapPin } from "lucide-react";

import Navbar from "../components/Navbar";
import {
  verifyEmailAddress,
} from "../features/serviceRequest/serviceRequestSlice";

function Dashboard({ embedded = false }) {
  const dispatch = useDispatch();
  const request = useSelector((state) => state.serviceRequest);

  if (!request.customerAccountCreated) {
    return <Navigate to="/" replace />;
  }

  if (!request.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const firstName = request.fullName?.split(" ")[0] || "there";
  const latestBooking = request.bookings?.[request.bookings.length - 1];
  const displayedServices =
    latestBooking?.services?.length > 0
      ? latestBooking.services
      : request.services || [];
  const displayedProperty =
    latestBooking?.property?.address || request.address || "Property address";
  const displayedDate =
    latestBooking?.serviceDate || request.selectedDate || "Flexible";
  const displayedPrice =
    latestBooking?.price || Number(String(request.selectedPro?.price || "").replace(/[^\d.]/g, ""));

  function handleVerifyEmail() {
    dispatch(verifyEmailAddress());
  }

  const content = (
      <section className={embedded ? "dashboard-route-content" : "mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8"}>
        {!request.emailVerified && (
          <section className="mb-5 rounded-3xl bg-yellow-50 p-4 ring-1 ring-yellow-200 sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 shrink-0 text-yellow-700" size={22} />

                <div>
                  <p className="font-black text-yellow-950">Verify your email</p>
                  <p className="mt-1 text-sm font-semibold leading-6 text-yellow-950/70">
                    Please verify your email to keep your account secure.
                  </p>
                </div>
              </div>

              {request.email ? (
                <button
                  type="button"
                  onClick={handleVerifyEmail}
                  className="rounded-xl bg-green-700 px-4 py-3 text-sm font-black text-white transition hover:bg-green-900"
                >
                  Verify email
                </button>
              ) : (
                <Link
                  to="/dashboard/account"
                  className="rounded-xl bg-green-700 px-4 py-3 text-center text-sm font-black text-white transition hover:bg-green-900"
                >
                  Add email
                </Link>
              )}
            </div>
          </section>
        )}

        <section className="dashboard-confirmation-card" id="schedule">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-green-200">
                Service confirmed
              </p>

              <h1 className="mt-2 text-3xl font-black leading-tight sm:text-4xl">
                Your lawn service is confirmed, {firstName}
              </h1>

              <p className="mt-3 text-base font-semibold text-white/70">
                {request.selectedPro?.name || latestBooking?.provider?.name || "Your lawn pro"} is booked for your property.
              </p>
            </div>

            <span className="shrink-0 rounded-full bg-green-200 px-3 py-1 text-xs font-black text-green-950">
              Scheduled
            </span>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-4">
            <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">
              <CalendarDays className="text-green-200" size={22} />
              <p className="mt-3 text-xs font-black uppercase tracking-wide text-green-200">
                Service date
              </p>
              <p className="mt-1 font-black">
                {displayedDate}
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">
              <MapPin className="text-green-200" size={22} />
              <p className="mt-3 text-xs font-black uppercase tracking-wide text-green-200">
                Property
              </p>
              <p className="mt-1 line-clamp-2 text-sm font-black leading-5">
                {displayedProperty}
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">
              <Home className="text-green-200" size={22} />
              <p className="mt-3 text-xs font-black uppercase tracking-wide text-green-200">
                Service
              </p>
              <p className="mt-1 line-clamp-2 text-sm font-black leading-5">
                {displayedServices.length
                  ? displayedServices.join(", ")
                  : "Lawn mowing"}
              </p>
            </div>

            <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">
              <CreditCard className="text-green-200" size={22} />
              <p className="mt-3 text-xs font-black uppercase tracking-wide text-green-200">
                Total
              </p>
              <p className="mt-1 text-sm font-black leading-5">
                {displayedPrice ? `$${displayedPrice}` : "Confirmed"}
              </p>
            </div>
          </div>
        </section>

        {request.bookingConfirmed && request.paymentMethodLast4 && (
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/dashboard/my-pro"
              className="inline-flex items-center justify-center rounded-2xl bg-yellow-300 px-5 py-4 text-sm font-black text-green-950 transition hover:bg-yellow-400"
            >
              Message Your Pro
            </Link>
          </div>
        )}
      </section>
  );

  if (embedded) {
    return content;
  }

  return (
    <main className="min-h-screen bg-[#fff8e7] text-green-950">
      <Navbar />
      {content}
    </main>
  );
}

export default Dashboard;
