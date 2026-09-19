import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Lock, Phone, UserCheck } from "lucide-react";

import Navbar from "../components/Navbar";
import { loginCustomer } from "../features/serviceRequest/serviceRequestSlice";
import { formatPhoneNumber } from "../utils/formatters";

function getDigits(value) {
  return value.replace(/\D/g, "");
}

function Login() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const request = useSelector((state) => state.serviceRequest);

  const [identifier, setIdentifier] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const hasAccount = request.customerAccountCreated || request.bookingConfirmed;

  function handleIdentifierChange(event) {
    const value = event.target.value;

    if (value.includes("@") || /[a-zA-Z]/.test(value)) {
      setIdentifier(value.toLowerCase());
      return;
    }

    setIdentifier(formatPhoneNumber(value));
  }

  function handleLogin(event) {
    event.preventDefault();

    if (!hasAccount) {
      setError("No MowMatch account found yet. Start by getting prices.");
      return;
    }

    if (code.trim() !== "123456") {
      setError("Use demo code 123456 for now.");
      return;
    }

    const typedIdentifier = identifier.trim().toLowerCase();
    const savedEmail = (request.email || "").trim().toLowerCase();
    const savedPhoneDigits = getDigits(request.phone || "");
    const typedPhoneDigits = getDigits(typedIdentifier);

    const emailMatches = savedEmail && typedIdentifier === savedEmail;
    const phoneMatches =
      savedPhoneDigits && typedPhoneDigits === savedPhoneDigits;

    if (!emailMatches && !phoneMatches) {
      setError("That phone or email does not match your saved account.");
      return;
    }

    setError("");
    dispatch(loginCustomer());
    const destination = location.state?.from
      ? `${location.state.from.pathname || ""}${location.state.from.search || ""}${location.state.from.hash || ""}`
      : "/dashboard";

    navigate(destination, { replace: true });
  }

  return (
    <main className="min-h-screen bg-[#fff8e7] text-green-950">
      <Navbar />

      <section className="mx-auto flex max-w-xl px-4 py-10 sm:px-6">
        <form
          onSubmit={handleLogin}
          className="readable-form w-full rounded-3xl bg-white p-5 shadow-lg ring-1 ring-green-100 sm:p-8"
        >
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-green-50 text-green-700">
            <UserCheck size={30} />
          </div>

          <h1 className="mt-5 text-center text-3xl font-black">
            Log in to MowMatch
          </h1>

          <p className="mx-auto mt-3 max-w-sm text-center text-sm font-semibold leading-6 text-green-950/65">
            Use the phone number or email connected to your MowMatch booking.
          </p>

          <div className="mt-6 space-y-4">
            <label className="block">
              <span className="text-sm font-black">Phone or email</span>

              <div className="mt-2 flex items-center gap-3 rounded-2xl bg-green-50 px-4 py-4 ring-1 ring-green-100 focus-within:ring-2 focus-within:ring-green-600">
                <Phone size={20} className="shrink-0 text-green-700" />

                <input
                  type="text"
                  value={identifier}
                  onChange={handleIdentifierChange}
                  placeholder="(512) 430-8557 or email"
                  className="w-full bg-transparent text-sm font-semibold outline-none placeholder:text-gray-400"
                />
              </div>
            </label>

            <label className="block">
              <span className="text-sm font-black">Demo code</span>

              <div className="mt-2 flex items-center gap-3 rounded-2xl bg-green-50 px-4 py-4 ring-1 ring-green-100 focus-within:ring-2 focus-within:ring-green-600">
                <Lock size={20} className="shrink-0 text-green-700" />

                <input
                  type="text"
                  value={code}
                  onChange={(event) =>
                    setCode(event.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  placeholder="123456"
                  inputMode="numeric"
                  className="w-full bg-transparent text-sm font-semibold outline-none placeholder:text-gray-400"
                />
              </div>
            </label>
          </div>

          {error && (
            <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mt-6 w-full rounded-2xl bg-green-700 px-6 py-4 text-base font-black text-white shadow-lg transition hover:bg-green-800"
          >
            Log in
          </button>

          <p className="mt-5 text-center text-sm font-semibold text-green-950/65">
            New to MowMatch?{" "}
            <Link to="/#hero" className="font-black text-green-700 underline">
              See My Prices
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}

export default Login;
