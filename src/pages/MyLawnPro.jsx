import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { CalendarDays, DollarSign, Home, MessageCircle, Phone, Plus, Search, ShieldCheck, Star } from "lucide-react";

import Navbar from "../components/Navbar";
import { SERVICE_OPTIONS } from "../data/services";
import {
  clearSelectedPro,
  saveProReview,
  updateServiceRequest,
} from "../features/serviceRequest/serviceRequestSlice";

function MyLawnPro({ embedded = false }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const request = useSelector((state) => state.serviceRequest);
  const [showServicePicker, setShowServicePicker] = useState(false);
  const [selectedServices, setSelectedServices] = useState(
    request.services?.length ? request.services : ["Lawn mowing"]
  );
  const [reviewRating, setReviewRating] = useState(
    request.proReview?.rating || 0
  );
  const [message, setMessage] = useState("");
  const latestBooking = request.bookings?.[request.bookings.length - 1];
  const contactAllowed = Boolean(
    (request.phoneVerification?.isVerified || request.phoneVerified) &&
      request.paymentMethodLast4 &&
      request.bookingConfirmed
  );
  const confirmedDate =
    latestBooking?.serviceDate || request.selectedDate || "Flexible";
  const confirmedPrice =
    latestBooking?.price ||
    Number(String(request.selectedPro?.price || "").replace(/[^\d.]/g, ""));
  const propertyAddress =
    latestBooking?.property?.address || request.address || "Unavailable";

  if (!request.customerAccountCreated) {
    return <Navigate to="/" replace />;
  }

  if (!request.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  function toggleService(serviceName) {
    setSelectedServices((current) => {
      if (current.includes(serviceName)) {
        return current.filter((service) => service !== serviceName);
      }

      return [...current, serviceName];
    });
    setMessage("");
  }

  function handleSaveServices() {
    if (selectedServices.length === 0) {
      setMessage("Choose at least one service.");
      return;
    }

    dispatch(updateServiceRequest({ services: selectedServices }));
    setShowServicePicker(false);
    setMessage("Service request updated.");
  }

  function handleReviewSubmit() {
    if (!reviewRating) {
      setMessage("Choose a rating from 1 to 5 stars.");
      return;
    }

    dispatch(
      saveProReview({
        proId: request.selectedPro?.id,
        proName: request.selectedPro?.name,
        rating: reviewRating,
      })
    );
    setMessage(`Review saved: ${reviewRating} stars.`);
  }

  function handleFindNewProvider() {
    dispatch(clearSelectedPro());
    navigate("/quotes");
  }

  const content = (
      <section className={embedded ? "dashboard-route-content" : "mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8"}>
        <section className="rounded-3xl bg-white p-5 shadow-md ring-1 ring-green-100 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-green-50 text-green-700">
                <ShieldCheck size={22} />
              </div>

              <div>
                <p className="text-xs font-black uppercase tracking-wide text-green-700">
                  My Pro
                </p>
                <h1 className="text-xl font-black">
                  {request.selectedPro?.name || "Your lawn pro"}
                </h1>
              </div>
            </div>

            {request.selectedPro && (
              <div className="text-right">
                <p className="text-xs font-bold text-green-900/60">From</p>
                <p className="text-2xl font-black">
                  {request.selectedPro.price || "$--"}
                </p>
              </div>
            )}
          </div>

          {request.selectedPro ? (
            <>
              <div className="flex flex-col gap-4 rounded-3xl bg-[#fffdf1] p-4 ring-1 ring-green-100 sm:flex-row sm:items-center">
                <img
                  src={request.selectedPro.image}
                  alt={request.selectedPro.name || "My Lawn Pro"}
                  className="h-20 w-20 rounded-2xl object-cover"
                />

                <div className="min-w-0 flex-1">
                  <p className="truncate font-black">
                    {request.selectedPro.name || "My Lawn Pro"}
                  </p>

                  <p className="mt-1 text-sm font-bold text-green-900/70">
                    <span className="text-yellow-400">★★★★★</span>{" "}
                    {request.selectedPro.rating || "4.9"} (
                    {request.selectedPro.reviews || "100"})
                  </p>

                  <p className="mt-2 inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-black text-green-800">
                    {request.selectedPro.badge || "Trusted pro"}
                  </p>

                  <p className="mt-3 text-sm font-semibold leading-6 text-green-950/65">
                    Mock provider profile for your confirmed MowMatch booking.
                    Contact actions become available after phone verification,
                    payment, and booking confirmation.
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  [Home, "Property served", propertyAddress],
                  [CalendarDays, "Confirmed date", confirmedDate],
                  [DollarSign, "Confirmed price", confirmedPrice ? `$${confirmedPrice}` : "Unavailable"],
                  [ShieldCheck, "Booking status", request.bookingConfirmed ? "Confirmed" : "Not confirmed"],
                  [CalendarDays, "Service frequency", request.serviceFrequency || "Just this time"],
                  [ShieldCheck, "Services", request.services?.length ? request.services.join(", ") : "Lawn mowing"],
                ].map(([Icon, label, value]) => (
                  <div
                    key={label}
                    className="rounded-2xl bg-green-50 p-4 ring-1 ring-green-100"
                  >
                    <div className="flex items-center gap-2 text-green-700">
                      <Icon size={18} aria-hidden="true" />
                      <p className="text-xs font-black uppercase tracking-wide">
                        {label}
                      </p>
                    </div>
                    <p className="mt-2 text-sm font-bold leading-6 text-green-950/75">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-[2fr_1fr]">
                <button
                  type="button"
                  disabled={!contactAllowed}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-green-700 px-4 py-4 text-sm font-black text-white transition hover:bg-green-900 disabled:cursor-not-allowed disabled:bg-gray-300"
                >
                  <MessageCircle size={18} />
                  Message Your Pro
                </button>

                <button
                  type="button"
                  disabled={!contactAllowed}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-green-200 px-4 py-4 text-sm font-black text-green-800 transition hover:border-green-700 hover:bg-green-700 hover:text-white disabled:cursor-not-allowed disabled:border-gray-200 disabled:text-gray-400"
                >
                  <Phone size={18} />
                  Contact Your Pro
                </button>
              </div>

              {!contactAllowed && (
                <p className="mt-3 rounded-2xl bg-yellow-50 px-4 py-3 text-sm font-black leading-6 text-yellow-950 ring-1 ring-yellow-200">
                  Contact is locked until phone verification, payment, and
                  booking confirmation are complete.
                </p>
              )}

              <section className="mt-5 rounded-3xl bg-green-50 p-4 ring-1 ring-green-100">
                <h2 className="font-black">Leave a review</h2>
                <div className="mt-3 flex gap-2">
                  {[1, 2, 3, 4, 5].map((rating) => {
                    const isSelected = reviewRating >= rating;

                    return (
                      <button
                        key={rating}
                        type="button"
                        onClick={() => {
                          setReviewRating(rating);
                          setMessage("");
                        }}
                        aria-label={`${rating} star review`}
                        className={`grid h-11 w-11 place-items-center rounded-xl transition ${
                          isSelected
                            ? "bg-yellow-300 text-green-950"
                            : "bg-white text-green-700 ring-1 ring-green-100"
                        }`}
                      >
                        <Star
                          size={22}
                          fill={isSelected ? "currentColor" : "none"}
                        />
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleReviewSubmit}
                  className="mt-4 rounded-xl bg-green-700 px-5 py-3 text-sm font-black text-white transition hover:bg-green-900"
                >
                  Save review
                </button>
              </section>
            </>
          ) : (
            <div className="rounded-3xl bg-[#fffdf1] p-5 text-center ring-1 ring-green-100">
              <Search className="mx-auto text-green-700" size={34} />
              <p className="mt-3 font-black">
                You have not hired a lawn professional yet.
              </p>
              <p className="mt-2 text-sm font-semibold leading-6 text-green-950/65">
                You can request more services while we help you find the right
                provider.
              </p>
              <Link
                to="/request-service"
                className="mt-4 inline-flex items-center justify-center rounded-2xl bg-green-700 px-5 py-4 text-sm font-black text-white transition hover:bg-green-900"
              >
                Start a service request
              </Link>
            </div>
          )}

          <section className="mt-5">
            <button
              type="button"
              onClick={() => {
                setShowServicePicker((current) => !current);
                setMessage("");
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-green-700 px-5 py-4 text-sm font-black text-white transition hover:bg-green-900 sm:w-auto"
            >
              <Plus size={18} />
              Request more services
            </button>

            {showServicePicker && (
              <div className="mt-4 rounded-3xl bg-green-50 p-4 ring-1 ring-green-100">
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {SERVICE_OPTIONS.map((service) => {
                    const isSelected = selectedServices.includes(service.name);

                    return (
                      <button
                        key={service.name}
                        type="button"
                        onClick={() => toggleService(service.name)}
                        className={`relative rounded-2xl border p-3 text-left transition ${
                          isSelected
                            ? "border-green-800 bg-green-100 ring-4 ring-green-300 shadow-md"
                            : "border-green-100 bg-white hover:border-green-700 hover:bg-green-700 hover:text-white"
                        }`}
                      >
                        <span className="grid aspect-square w-full place-items-center rounded-xl bg-[#FFF8E7]">
                          <img
                            src={service.image}
                            alt=""
                            className="h-[86%] w-[86%] object-contain"
                          />
                        </span>

                        <span className="mt-3 block text-sm font-black">
                          {service.name}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleSaveServices}
                  className="mt-4 rounded-xl bg-green-700 px-5 py-3 text-sm font-black text-white transition hover:bg-green-900"
                >
                  Save services
                </button>
              </div>
            )}
          </section>

          {message && (
            <p className="mt-4 rounded-2xl bg-green-50 px-4 py-3 text-sm font-black text-green-700">
              {message}
            </p>
          )}

          {request.selectedPro && (
            <button
              type="button"
              onClick={handleFindNewProvider}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-red-200 bg-white px-4 py-4 text-sm font-black text-red-700 transition hover:bg-red-100 sm:w-auto"
            >
              <Search size={18} />
              Find a new Provider
            </button>
          )}
        </section>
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

export default MyLawnPro;
