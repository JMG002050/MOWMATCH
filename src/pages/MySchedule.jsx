import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { CalendarDays, Repeat } from "lucide-react";

import Navbar from "../components/Navbar";
import {
  cancelScheduleChangeRequest,
  requestScheduleChange,
  saveServiceFrequency,
} from "../features/serviceRequest/serviceRequestSlice";

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const frequencyOptions = ["Weekly", "Biweekly", "Every month", "Just this time"];

function parseDateValue(value) {
  if (!value) return null;

  const [year, month, day] = value.split("-").map(Number);

  if (!year || !month || !day) return null;

  const date = new Date(year, month - 1, day);
  date.setHours(0, 0, 0, 0);

  return date;
}

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatDisplayDate(value) {
  const date = parseDateValue(value);

  if (!date) return "Flexible";

  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function getCalendarDays(selectedDateValue) {
  const baseDate = parseDateValue(selectedDateValue) || new Date();
  baseDate.setHours(0, 0, 0, 0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const year = baseDate.getFullYear();
  const month = baseDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const days = [];

  for (let i = 0; i < firstDayOfMonth.getDay(); i++) {
    days.push(null);
  }

  for (let day = 1; day <= lastDayOfMonth.getDate(); day++) {
    const date = new Date(year, month, day);
    date.setHours(0, 0, 0, 0);

    days.push({
      day,
      value: formatDate(date),
      disabled: date < today,
    });
  }

  return days;
}

function getMowingServiceDates(selectedDateValue, frequency) {
  const selectedDate = parseDateValue(selectedDateValue);

  if (!selectedDate) return [];

  const intervalDays =
    frequency === "Weekly" ? 7 : frequency === "Biweekly" ? 14 : null;

  if (!intervalDays) return [selectedDateValue];

  const serviceDates = [];
  const serviceDate = new Date(selectedDate);
  const selectedMonth = selectedDate.getMonth();

  while (serviceDate.getMonth() === selectedMonth) {
    serviceDates.push(formatDate(serviceDate));
    serviceDate.setDate(serviceDate.getDate() + intervalDays);
  }

  return serviceDates;
}

function MySchedule({ embedded = false }) {
  const dispatch = useDispatch();
  const request = useSelector((state) => state.serviceRequest);
  const [isRequestingChange, setIsRequestingChange] = useState(false);
  const [requestedDate, setRequestedDate] = useState("");

  const selectedFrequency = request.serviceFrequency || "Just this time";
  const hasLawnMowing = request.services?.includes("Lawn mowing");
  const scheduleRequest = request.scheduleChangeRequest || {};
  const latestBooking = request.bookings?.[request.bookings.length - 1];
  const confirmedDate =
    latestBooking?.serviceDate || request.selectedDate || "";
  const proName =
    request.selectedPro?.name || latestBooking?.provider?.name || "Your lawn pro";
  const calendarDays = useMemo(
    () => getCalendarDays(confirmedDate),
    [confirmedDate]
  );
  const monthLabel = useMemo(() => {
    const date = parseDateValue(confirmedDate) || new Date();

    return date.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
  }, [confirmedDate]);
  const serviceDateValues = hasLawnMowing
    ? getMowingServiceDates(confirmedDate, selectedFrequency)
    : confirmedDate
      ? [confirmedDate]
      : [];

  if (!request.customerAccountCreated) {
    return <Navigate to="/" replace />;
  }

  if (!request.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  function handleDateClick(dateValue) {
    setRequestedDate(dateValue);
  }

  function handleSubmitChangeRequest() {
    if (!requestedDate) return;

    dispatch(requestScheduleChange(requestedDate));
    setIsRequestingChange(false);
  }

  function handleCancelPendingRequest() {
    dispatch(cancelScheduleChangeRequest());
    setRequestedDate("");
  }

  const content = (
      <section className={embedded ? "dashboard-route-content" : "mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8"}>
        <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-green-100 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-green-50 text-green-700">
              <CalendarDays size={22} />
            </div>

            <div>
              <p className="text-xs font-black uppercase tracking-wide text-green-700">
                My Schedule
              </p>
              <h1 className="text-xl font-black">
                Current schedule
              </h1>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-[#fffdf1] p-4 ring-1 ring-green-100">
              <p className="text-sm font-black text-green-700">
                Confirmed date
              </p>
              <p className="mt-1 text-lg font-black">
                {formatDisplayDate(confirmedDate)}
              </p>
            </div>
            <div className="rounded-2xl bg-[#fffdf1] p-4 ring-1 ring-green-100">
              <p className="text-sm font-black text-green-700">
                Schedule status
              </p>
              <p className="mt-1 text-lg font-black">
                {scheduleRequest.status === "pending"
                  ? "Pending pro confirmation"
                  : "Confirmed"}
              </p>
              <p className="mt-1 text-sm font-semibold text-green-950/65">
                {proName}
              </p>
            </div>
          </div>

          {scheduleRequest.status === "pending" && (
            <div className="mt-5 rounded-2xl bg-yellow-50 p-4 ring-1 ring-yellow-200">
              <p className="font-black text-yellow-950">
                Requested date: {formatDisplayDate(scheduleRequest.requestedDate)}
              </p>
              <p className="mt-2 text-sm font-semibold leading-6 text-yellow-950/75">
                This date is a request and is not confirmed yet. Contact your
                lawn professional to make sure they are available. Your
                original service date remains active until approval.
              </p>
              <button
                type="button"
                onClick={handleCancelPendingRequest}
                className="mt-3 rounded-xl border border-yellow-700 bg-white px-4 py-3 text-sm font-black text-yellow-950 transition hover:bg-yellow-100"
              >
                Cancel pending request
              </button>
            </div>
          )}

          <div className="service-calendar-card mt-5 rounded-2xl bg-green-50 p-4">
            <div className="service-calendar-title mb-4 text-center text-lg font-black">
              {monthLabel}
            </div>

            <div className="service-calendar-grid mx-auto grid grid-cols-7 gap-2 text-center">
              {weekDays.map((day) => (
                <div
                  key={day}
                  className="text-xs font-black uppercase text-green-700"
                >
                  {day}
                </div>
              ))}

              {calendarDays.map((date, index) => {
                if (!date) return <div key={`empty-${index}`} />;

                const isServiceDate = serviceDateValues.includes(date.value);
                const isRequestedDate = requestedDate === date.value;
                const dateStyle =
                  isServiceDate
                    ? "bg-green-700 text-white ring-4 ring-green-300"
                    : isRequestedDate
                      ? "bg-yellow-300 text-green-950 ring-4 ring-yellow-100"
                      : "bg-white text-green-950 hover:bg-green-700 hover:text-white";

                return (
                  <button
                    key={date.value}
                    type="button"
                    disabled={!isRequestingChange || date.disabled}
                    onClick={() => handleDateClick(date.value)}
                    aria-label={
                      isServiceDate
                        ? `Service scheduled for ${date.value}`
                        : `Choose ${date.value}`
                    }
                    className={`service-calendar-day grid aspect-square place-items-center rounded-full text-sm font-black transition ${dateStyle} ${
                      !isRequestingChange || date.disabled ? "cursor-default opacity-70" : ""
                    }`}
                  >
                    {date.day}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap gap-3 text-xs font-black text-green-900/70">
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-green-700" />
                Service day
              </span>
            </div>
          </div>

          {!isRequestingChange ? (
            <button
              type="button"
              onClick={() => {
                setIsRequestingChange(true);
                setRequestedDate("");
              }}
              className="mt-5 rounded-xl bg-green-700 px-5 py-4 text-sm font-black text-white transition hover:bg-green-900"
            >
              Request Different Date
            </button>
          ) : (
            <div className="mt-5 rounded-2xl bg-[#fffdf1] p-4 ring-1 ring-green-100">
              <p className="font-black">Review schedule change request</p>
              <p className="mt-2 text-sm font-semibold leading-6 text-green-950/70">
                Requested date:{" "}
                <span className="font-black">
                  {requestedDate ? formatDisplayDate(requestedDate) : "Select a future date"}
                </span>
              </p>
              <p className="mt-2 text-sm font-semibold leading-6 text-green-950/70">
                This date is a request and is not confirmed yet. Contact your
                lawn professional to make sure they are available.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleSubmitChangeRequest}
                  disabled={!requestedDate}
                  className="rounded-xl bg-green-700 px-5 py-3 text-sm font-black text-white transition hover:bg-green-900 disabled:cursor-not-allowed disabled:bg-gray-300"
                >
                  Submit Change Request
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsRequestingChange(false);
                    setRequestedDate("");
                  }}
                  className="rounded-xl border border-green-200 bg-white px-5 py-3 text-sm font-black text-green-800 transition hover:border-green-700 hover:bg-green-700 hover:text-white"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {hasLawnMowing ? (
            <section className="mt-5">
              <div className="mb-3 flex items-center gap-2">
                <Repeat size={18} className="text-green-700" />
                <h2 className="font-black">Mowing frequency</h2>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {frequencyOptions.map((frequency) => {
                  const isSelected = selectedFrequency === frequency;

                  return (
                    <button
                      key={frequency}
                      type="button"
                      onClick={() => dispatch(saveServiceFrequency(frequency))}
                      className={`rounded-xl border px-4 py-3 text-sm font-black transition ${
                        isSelected
                          ? "border-green-800 bg-green-700 text-white ring-4 ring-green-300"
                          : "border-green-100 bg-white hover:border-green-700 hover:bg-green-700 hover:text-white"
                      }`}
                    >
                      {frequency}
                    </button>
                  );
                })}
              </div>
            </section>
          ) : (
            <div className="mt-5 rounded-2xl bg-[#fffdf1] p-4 ring-1 ring-green-100">
              <p className="text-sm font-black text-green-700">
                Expected visit date
              </p>
              <p className="mt-1 text-sm font-bold text-green-950/75">
                {formatDisplayDate(confirmedDate)}
              </p>
              <p className="mt-2 text-xs font-semibold leading-5 text-green-950/60">
                Tap a date on the calendar to choose the expected visit for
                non-mowing services.
              </p>
            </div>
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

export default MySchedule;
