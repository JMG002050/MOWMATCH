import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { CheckCircle2, MessageSquareText, RefreshCw, ShieldCheck } from "lucide-react";

import Navbar from "../components/Navbar";
import StepNavigation from "../components/StepNavigation";
import {
  clearPhoneVerificationError,
  sendPhoneVerificationCode,
  verifyPhoneCode,
} from "../features/serviceRequest/serviceRequestSlice";
import {
  getResendSecondsRemaining,
  maskPhoneNumber,
} from "../utils/mockPhoneVerification";

function VerifyPhone() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const request = useSelector((state) => state.serviceRequest);
  const verification = request.phoneVerification || {};
  const isVerified = verification.isVerified || request.phoneVerified;
  const maskedPhone = useMemo(
    () => maskPhoneNumber(request.phone),
    [request.phone]
  );
  const [code, setCode] = useState("");
  const [secondsRemaining, setSecondsRemaining] = useState(() =>
    getResendSecondsRemaining(verification.sentAt)
  );

  useEffect(() => {
    if (!request.phone || isVerified || verification.codeSent) return;

    dispatch(sendPhoneVerificationCode());
  }, [dispatch, isVerified, request.phone, verification.codeSent]);

  useEffect(() => {
    function updateRemainingTime() {
      setSecondsRemaining(getResendSecondsRemaining(verification.sentAt));
    }

    updateRemainingTime();

    if (!verification.sentAt) return undefined;

    const timer = window.setInterval(updateRemainingTime, 1000);

    return () => window.clearInterval(timer);
  }, [verification.sentAt]);

  if (!request.selectedPro) {
    return <Navigate to="/quotes" replace />;
  }

  if (!request.phone) {
    return <Navigate to="/request-service" replace />;
  }

  function handleVerifyCode(event) {
    event.preventDefault();
    dispatch(verifyPhoneCode(code));
  }

  function handleResendCode() {
    if (secondsRemaining > 0) return;

    setCode("");
    dispatch(sendPhoneVerificationCode());
  }

  function handleProceedToPayment() {
    navigate("/checkout");
  }

  return (
    <main className="min-h-screen bg-[#fff8e7] text-green-950">
      <Navbar />
      <StepNavigation />

      <section className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <div className="rounded-3xl bg-white p-5 shadow-lg ring-1 ring-green-100 sm:p-8">
          <p className="mb-2 text-xs font-black uppercase tracking-[0.2em] text-green-700">
            Secure booking
          </p>

          <h1 className="text-3xl font-black leading-tight">
            Verify your phone
          </h1>

          <p className="mt-3 text-sm font-semibold leading-6 text-green-950/70">
            We text a six-digit code before collecting payment so your pro can
            safely coordinate arrival details after booking.
          </p>

          <div className="mt-6 rounded-3xl bg-green-50 p-5 ring-1 ring-green-100">
            <div className="flex items-start gap-3">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-green-700">
                {isVerified ? (
                  <CheckCircle2 size={22} />
                ) : (
                  <MessageSquareText size={22} />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <h2 className="font-black">Code sent to {maskedPhone}</h2>

                <p className="mt-1 text-sm font-semibold leading-6 text-green-950/65">
                  Enter the code from your text message to continue to payment.
                </p>

                {isVerified ? (
                  <div className="mt-4 rounded-2xl bg-white p-4 ring-1 ring-green-100">
                    <p className="font-black text-green-700">
                      Phone verified
                    </p>
                    <p className="mt-1 text-sm font-semibold text-green-950/65">
                      Payment is now available for this booking.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={handleVerifyCode}
                    noValidate
                    className="readable-form mt-4"
                  >
                    <label className="block">
                      <span className="text-sm font-black">
                        Verification code
                      </span>
                      <input
                        type="text"
                        value={code}
                        onChange={(event) => {
                          setCode(
                            event.target.value.replace(/\D/g, "").slice(0, 6)
                          );
                          dispatch(clearPhoneVerificationError());
                        }}
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        placeholder="Enter 6-digit code"
                        aria-invalid={Boolean(verification.error)}
                        aria-describedby={
                          verification.error ? "phone-code-error" : undefined
                        }
                        className={`mt-2 w-full rounded-xl bg-white px-4 py-4 text-sm font-semibold outline-none ring-1 placeholder:text-gray-400 focus:ring-2 ${
                          verification.error
                            ? "ring-red-300 focus:ring-red-500"
                            : "ring-green-100 focus:ring-green-600"
                        }`}
                      />
                    </label>

                    {verification.error && (
                      <p
                        id="phone-code-error"
                        className="mt-2 text-sm font-bold text-red-600"
                      >
                        {verification.error}
                      </p>
                    )}

                    <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
                      <button
                        type="submit"
                        className="rounded-xl bg-green-700 px-5 py-4 text-sm font-black text-white transition hover:bg-green-800"
                      >
                        Verify Code
                      </button>

                      <button
                        type="button"
                        onClick={handleResendCode}
                        disabled={secondsRemaining > 0}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-4 text-sm font-black text-green-700 ring-1 ring-green-100 transition hover:bg-green-50 disabled:cursor-not-allowed disabled:text-green-950/35"
                      >
                        <RefreshCw size={17} />
                        {secondsRemaining > 0
                          ? `Resend in ${secondsRemaining}s`
                          : "Resend Code"}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          <div className="mt-5 flex gap-2 rounded-2xl bg-[#fffdf1] p-4">
            <ShieldCheck className="shrink-0 text-green-700" size={20} />
            <p className="text-sm font-semibold leading-6 text-green-950/65">
              Payment and pro contact stay locked until this phone number is
              verified.
            </p>
          </div>

          <button
            type="button"
            onClick={handleProceedToPayment}
            disabled={!isVerified}
            className="mt-6 w-full rounded-2xl bg-green-700 px-6 py-4 text-base font-black text-white shadow-lg transition hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            Continue to Payment
          </button>
        </div>
      </section>
    </main>
  );
}

export default VerifyPhone;
