import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import {
  CreditCard,
  Lock,
  ShieldCheck,
} from "lucide-react";

import Navbar from "../components/Navbar";
import StepNavigation from "../components/StepNavigation";

import {
  confirmBooking,
  savePaymentMethod,
} from "../features/serviceRequest/serviceRequestSlice";
import { formatCardExpiry, formatCardNumber } from "../utils/formatters";
import { getDigits, validateCheckoutForm } from "../utils/validation";

function getFieldClass(error) {
  return `mt-2 w-full rounded-xl bg-green-50 px-4 py-4 text-sm font-semibold outline-none ring-1 placeholder:text-gray-400 focus:ring-2 ${
    error
      ? "ring-red-300 focus:ring-red-500"
      : "ring-green-100 focus:ring-green-600"
  }`;
}

function FieldError({ id, message }) {
  if (!message) return null;

  return (
    <p id={id} className="mt-2 text-sm font-bold text-red-600">
      {message}
    </p>
  );
}

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const request = useSelector((state) => state.serviceRequest);

  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [errors, setErrors] = useState({});

  if (!request.selectedPro) {
    return <Navigate to="/quotes" replace />;
  }

  if (!(request.phoneVerification?.isVerified || request.phoneVerified)) {
    return <Navigate to="/verify-phone" replace />;
  }

  function clearError(field) {
    setErrors((current) => {
      const nextErrors = { ...current };
      delete nextErrors[field];
      return nextErrors;
    });
  }

  function handleConfirmBooking(event) {
    event.preventDefault();

    const nextErrors = validateCheckoutForm({
      phoneVerified: request.phoneVerified,
      cardName,
      cardNumber,
      cardExpiry,
      cardCvc,
    });

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const cleanCardNumber = getDigits(cardNumber);
    const last4 = cleanCardNumber.slice(-4);

    setErrors({});
    dispatch(savePaymentMethod({ cardNumber: cleanCardNumber, last4 }));
    dispatch(confirmBooking());

    navigate("/dashboard");
  }

  return (
    <main className="min-h-screen bg-[#fff8e7] text-green-950">
      <Navbar />
      <StepNavigation />

      <section className="mx-auto max-w-3xl px-4 py-8">
        <div className="rounded-3xl bg-white p-5 shadow-lg ring-1 ring-green-100 sm:p-8">
          <p className="mb-2 text-xs font-black uppercase tracking-[0.2em] text-green-700">
            Step 4 of 4
          </p>

          <h1 className="text-3xl font-black leading-tight">
            Add payment information
          </h1>

          <p className="mt-3 text-sm font-semibold leading-6 text-green-950/70">
            Your phone is verified. Add a payment method to complete your lawn
            service booking.
          </p>

          <div className="mt-6 rounded-3xl bg-[#fffdf1] p-4 ring-1 ring-green-100">
            <div className="flex items-center gap-3">
              <img
                src={request.selectedPro.image}
                alt={request.selectedPro.name}
                className="h-14 w-14 rounded-2xl object-cover"
              />

              <div className="min-w-0 flex-1">
                <p className="text-xs font-black uppercase tracking-wide text-green-700">
                  Selected pro
                </p>

                <h2 className="font-black">{request.selectedPro.name}</h2>

                <p className="mt-1 text-sm font-bold text-green-900/70">
                  <span className="text-yellow-400">★★★★★</span>{" "}
                  {request.selectedPro.rating} ({request.selectedPro.reviews})
                </p>
              </div>

              <div className="text-right">
                <p className="text-xs font-bold text-green-900/60">From</p>
                <p className="text-2xl font-black">
                  {request.selectedPro.price}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-3xl bg-green-950 p-5 text-white">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-1 shrink-0 text-green-200" size={22} />

              <div>
                <h2 className="font-black">Booking details</h2>

                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="font-black text-green-200">Property</dt>
                    <dd className="font-semibold">
                      {request.address || "Your property"}
                    </dd>
                  </div>

                  <div>
                    <dt className="font-black text-green-200">Services</dt>
                    <dd className="font-semibold">
                      {request.services?.length
                        ? request.services.join(", ")
                        : "Lawn mowing"}
                    </dd>
                  </div>

                  <div>
                    <dt className="font-black text-green-200">Date</dt>
                    <dd className="font-semibold">
                      {request.selectedDate || "Flexible"}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleConfirmBooking}
            className="readable-form mt-6"
          >
            <section className="rounded-3xl bg-white p-5 ring-1 ring-green-100">
              <div className="mb-4 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-green-50 text-green-700">
                  <CreditCard size={22} />
                </div>

                <div>
                  <h2 className="font-black">Payment method</h2>
                  <p className="text-sm font-semibold text-green-950/60">
                    You will not be charged today.
                  </p>
                </div>
              </div>

              <div className="grid gap-3">
                <label className="block">
                  <span className="text-sm font-black">Name on card</span>
                  <input
                    type="text"
                    value={cardName}
                    onChange={(event) => {
                      setCardName(event.target.value);
                      clearError("cardName");
                    }}
                    autoComplete="cc-name"
                    placeholder="Full name"
                    aria-invalid={Boolean(errors.cardName)}
                    aria-describedby={
                      errors.cardName ? "cardName-error" : undefined
                    }
                    className={getFieldClass(errors.cardName)}
                  />
                  <FieldError id="cardName-error" message={errors.cardName} />
                </label>

                <label className="block">
                  <span className="text-sm font-black">Card number</span>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(event) => {
                      setCardNumber(formatCardNumber(event.target.value));
                      clearError("cardNumber");
                    }}
                    inputMode="numeric"
                    autoComplete="cc-number"
                    placeholder="4242 4242 4242 4242"
                    aria-invalid={Boolean(errors.cardNumber)}
                    aria-describedby={
                      errors.cardNumber ? "cardNumber-error" : undefined
                    }
                    className={getFieldClass(errors.cardNumber)}
                  />
                  <FieldError
                    id="cardNumber-error"
                    message={errors.cardNumber}
                  />
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-sm font-black">Exp.</span>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(event) => {
                        setCardExpiry(formatCardExpiry(event.target.value));
                        clearError("cardExpiry");
                      }}
                      inputMode="numeric"
                      autoComplete="cc-exp"
                      placeholder="MM/YY"
                      aria-invalid={Boolean(errors.cardExpiry)}
                      aria-describedby={
                        errors.cardExpiry ? "cardExpiry-error" : undefined
                      }
                      className={getFieldClass(errors.cardExpiry)}
                    />
                    <FieldError
                      id="cardExpiry-error"
                      message={errors.cardExpiry}
                    />
                  </label>

                  <label className="block">
                    <span className="text-sm font-black">CVC</span>
                    <input
                      type="text"
                      value={cardCvc}
                      onChange={(event) => {
                        setCardCvc(
                          event.target.value.replace(/\D/g, "").slice(0, 4)
                        );
                        clearError("cardCvc");
                      }}
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      placeholder="123"
                      aria-invalid={Boolean(errors.cardCvc)}
                      aria-describedby={
                        errors.cardCvc ? "cardCvc-error" : undefined
                      }
                      className={getFieldClass(errors.cardCvc)}
                    />
                    <FieldError id="cardCvc-error" message={errors.cardCvc} />
                  </label>
                </div>
              </div>

              <div className="mt-4 flex gap-2 rounded-2xl bg-[#fffdf1] p-4">
                <Lock className="shrink-0 text-green-700" size={20} />

                <p className="text-sm font-semibold leading-6 text-green-950/65">
                  Demo only. Later, this should use Stripe or another payment
                  provider. Never store full card numbers yourself.
                </p>
              </div>
            </section>

            <button
              type="submit"
              className="mt-6 w-full rounded-2xl bg-green-700 px-6 py-4 text-base font-black text-white shadow-lg transition hover:bg-green-800"
            >
              Confirm Booking
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Checkout;
