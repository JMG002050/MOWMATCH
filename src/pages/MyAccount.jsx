import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  AlertCircle,
  Mail,
  MapPin,
  Phone,
  Save,
  User,
  UserCheck,
  X,
} from "lucide-react";

import Navbar from "../components/Navbar";
import {
  updateAccountDetails,
  verifyEmailAddress,
} from "../features/serviceRequest/serviceRequestSlice";
import { formatFullName, formatPhoneNumber } from "../utils/formatters";

function getPhoneDigits(phone) {
  return phone.replace(/\D/g, "");
}

function isValidEmail(email) {
  if (!email) return true;

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function MyAccount({ embedded = false }) {
  const dispatch = useDispatch();
  const request = useSelector((state) => state.serviceRequest);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: request.fullName || "",
    phone: request.phone || "",
    email: request.email || "",
    address: request.address || "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  if (!request.customerAccountCreated) {
    return <Navigate to="/" replace />;
  }

  if (!request.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const phoneNeedsVerification = Boolean(
    request.phone && !request.phoneVerified
  );
  const emailNeedsVerification = Boolean(
    request.email && !request.emailVerified
  );

  function updateField(field, value) {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
    setMessage("");
    setError("");
  }

  function handleCancel() {
    setFormData({
      fullName: request.fullName || "",
      phone: request.phone || "",
      email: request.email || "",
      address: request.address || "",
    });
    setIsEditing(false);
    setMessage("");
    setError("");
  }

  function handleSave(event) {
    event.preventDefault();

    const nextFullName = formData.fullName.trim();
    const nextPhone = formatPhoneNumber(formData.phone);
    const nextEmail = formData.email.trim().toLowerCase();
    const nextAddress = formData.address.trim();

    if (!nextFullName) {
      setError("Enter your full name.");
      return;
    }

    if (getPhoneDigits(nextPhone).length !== 10) {
      setError("Enter a valid 10-digit phone number.");
      return;
    }

    if (!isValidEmail(nextEmail)) {
      setError("Enter a valid email address.");
      return;
    }

    if (!nextAddress) {
      setError("Enter your main property address.");
      return;
    }

    dispatch(
      updateAccountDetails({
        fullName: nextFullName,
        phone: nextPhone,
        email: nextEmail,
        address: nextAddress,
      })
    );

    setFormData({
      fullName: nextFullName,
      phone: nextPhone,
      email: nextEmail,
      address: nextAddress,
    });
    setIsEditing(false);
    setMessage("Account information saved.");
  }

  function handleConfirmEmail() {
    dispatch(verifyEmailAddress());
    setMessage("Email confirmed for this demo flow.");
  }

  const content = (
      <section className={embedded ? "dashboard-route-content" : "mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8"}>
        <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-green-100 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-green-50 text-green-700">
                <UserCheck size={22} />
              </div>

              <div>
                <p className="text-xs font-black uppercase tracking-wide text-green-700">
                  My Account
                </p>
                <h1 className="text-xl font-black">Account information</h1>
              </div>
            </div>

            <Link
              to="/dashboard/payment"
              className="rounded-full bg-green-50 px-3 py-2 text-xs font-black text-green-700 transition hover:bg-green-700 hover:text-white"
            >
              Payment is managed separately
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              [User, "Full name", request.fullName || "Not added"],
              [Phone, "Phone", request.phone || "Not added"],
              [Mail, "Email", request.email || "Not added"],
              [MapPin, "Main property", request.address || "Not added"],
            ].map(([Icon, label, value]) => (
              <div
                key={label}
                className="rounded-2xl bg-[#fffdf1] p-4 ring-1 ring-green-100"
              >
                <div className="flex items-center gap-2">
                  <Icon size={17} className="text-green-700" />
                  <p className="text-xs font-black uppercase tracking-wide text-green-700">
                    {label}
                  </p>
                </div>

                <p className="mt-1 break-words text-sm font-bold text-green-950/75">
                  {value}
                </p>
              </div>
            ))}
          </div>

          {(phoneNeedsVerification || emailNeedsVerification) && (
            <div className="mt-4 rounded-2xl bg-yellow-50 p-4 ring-1 ring-yellow-200">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 shrink-0 text-yellow-700" size={20} />
                <div>
                  <p className="text-sm font-black text-yellow-950">
                    Verification needed
                  </p>
                  <div className="mt-1 space-y-1 text-sm font-semibold leading-6 text-yellow-950/70">
                    {phoneNeedsVerification && (
                      <p>Phone number needs verification.</p>
                    )}
                    {emailNeedsVerification && <p>Email needs verification.</p>}
                  </div>
                </div>
              </div>

              {emailNeedsVerification && (
                <button
                  type="button"
                  onClick={handleConfirmEmail}
                  className="mt-3 rounded-xl bg-green-700 px-4 py-3 text-sm font-black text-white transition hover:bg-green-900"
                >
                  Confirm email
                </button>
              )}
            </div>
          )}

          {!isEditing ? (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-4 text-sm font-black text-white transition hover:bg-green-900"
            >
              Edit account information
            </button>
          ) : (
            <form
              onSubmit={handleSave}
              className="readable-form mt-5 grid gap-3"
            >
              <label className="block">
                <span className="text-sm font-black">Full name</span>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(event) =>
                    updateField("fullName", formatFullName(event.target.value))
                  }
                  className="mt-2 w-full rounded-xl bg-green-50 px-4 py-4 text-sm font-semibold outline-none ring-1 ring-green-100 placeholder:text-gray-400 focus:ring-2 focus:ring-green-600"
                />
              </label>

              <label className="block">
                <span className="text-sm font-black">Phone number</span>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(event) =>
                    updateField("phone", formatPhoneNumber(event.target.value))
                  }
                  className="mt-2 w-full rounded-xl bg-green-50 px-4 py-4 text-sm font-semibold outline-none ring-1 ring-green-100 placeholder:text-gray-400 focus:ring-2 focus:ring-green-600"
                />
              </label>

              <label className="block">
                <span className="text-sm font-black">Email</span>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  className="mt-2 w-full rounded-xl bg-green-50 px-4 py-4 text-sm font-semibold outline-none ring-1 ring-green-100 placeholder:text-gray-400 focus:ring-2 focus:ring-green-600"
                />
              </label>

              <label className="block">
                <span className="text-sm font-black">Main property</span>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(event) => updateField("address", event.target.value)}
                  className="mt-2 w-full rounded-xl bg-green-50 px-4 py-4 text-sm font-semibold outline-none ring-1 ring-green-100 placeholder:text-gray-400 focus:ring-2 focus:ring-green-600"
                />
              </label>

              <div className="flex flex-wrap gap-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-4 text-sm font-black text-white transition hover:bg-green-900"
                >
                  <Save size={18} />
                  Save changes
                </button>

                <button
                  type="button"
                  onClick={handleCancel}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-green-200 bg-white px-5 py-4 text-sm font-black text-green-800 transition hover:border-green-700 hover:bg-green-700 hover:text-white"
                >
                  <X size={18} />
                  Cancel
                </button>
              </div>
            </form>
          )}

          {error && <p className="mt-3 text-sm font-bold text-red-600">{error}</p>}

          {message && (
            <p className="mt-3 rounded-2xl bg-green-50 px-4 py-3 text-sm font-black text-green-700">
              {message}
            </p>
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

export default MyAccount;
