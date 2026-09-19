import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { CheckCircle2, CreditCard, Plus, Save, Trash2 } from "lucide-react";

import Navbar from "../components/Navbar";
import {
  addPaymentMethod,
  deletePaymentMethod,
  selectPaymentMethod,
} from "../features/serviceRequest/serviceRequestSlice";
import { formatCardNumber } from "../utils/formatters";

function getSavedCards(request) {
  const cards = Array.isArray(request.paymentMethods)
    ? request.paymentMethods
        .map((method) => {
          if (typeof method === "string") {
            return { brand: "Card", last4: method };
          }

          return {
            brand: method.brand || "Card",
            last4: method.last4,
          };
        })
        .filter((method) => method.last4)
    : [];

  if (
    request.paymentMethodLast4 &&
    !cards.some((method) => method.last4 === request.paymentMethodLast4)
  ) {
    cards.unshift({ brand: "Card", last4: request.paymentMethodLast4 });
  }

  return cards;
}

function PaymentMethods({ embedded = false }) {
  const dispatch = useDispatch();
  const request = useSelector((state) => state.serviceRequest);
  const [cardInput, setCardInput] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  if (!request.customerAccountCreated) {
    return <Navigate to="/" replace />;
  }

  if (!request.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const savedCards = getSavedCards(request);
  const selectedLast4 = request.paymentMethodLast4 || "";
  const hasMultipleCards = savedCards.length > 1;
  const needsCardSelection = savedCards.length > 0 && !selectedLast4;

  function handleAddCard(event) {
    event.preventDefault();

    const digits = cardInput.replace(/\D/g, "");

    if (digits.length < 4) {
      setError("Enter at least the last 4 digits for this demo update.");
      return;
    }

    dispatch(addPaymentMethod(digits.slice(-4)));
    setCardInput("");
    setError("");
    setMessage("Card added. Choose the card you want to use for service.");
  }

  function handleSelectCard(last4) {
    dispatch(selectPaymentMethod(last4));
    setMessage(`Card ending in ${last4} selected for service.`);
    setError("");
  }

  function handleDeleteCard(last4) {
    dispatch(deletePaymentMethod(last4));
    setMessage("Card removed. Select a card to keep service active.");
    setError("");
  }

  const content = (
      <section className={embedded ? "dashboard-route-content" : "mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8"}>
        <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-green-100 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-green-50 text-green-700">
              <CreditCard size={22} />
            </div>

            <div>
              <p className="text-xs font-black uppercase tracking-wide text-green-700">
                Payment Information
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-3xl bg-green-950 p-5 text-white shadow-sm">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-green-200">
              Card on file
            </p>

            <div className="mt-6 flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-2xl font-black tracking-[0.25em]">
                  {selectedLast4 ? `•••• ${selectedLast4}` : "No card"}
                </p>
                <p className="mt-2 text-sm font-semibold text-white/65">
                  {selectedLast4
                    ? `Card ending in ${selectedLast4}`
                    : "Add a card to keep service active."}
                </p>
              </div>

              {selectedLast4 && (
                <CheckCircle2 className="shrink-0 text-green-200" size={24} />
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsEditing((current) => !current);
              setMessage("");
              setError("");
            }}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-4 text-sm font-black text-white transition hover:bg-green-900 sm:w-fit"
          >
            <Save size={18} />
            {isEditing ? "Done editing" : selectedLast4 ? "Edit card" : "Add card"}
          </button>

          {isEditing && (
            <div className="mt-6 rounded-3xl bg-[#fffdf1] p-4 ring-1 ring-green-100">
              <p className="text-sm font-black text-green-950">
                Cards available for service
              </p>

              {(hasMultipleCards || needsCardSelection) && (
                <p className="mt-2 rounded-2xl bg-yellow-50 px-4 py-3 text-sm font-black leading-6 text-yellow-900 ring-1 ring-yellow-200">
                  Select the card you want to use. If no card is selected, the
                  service may be cancelled.
                </p>
              )}

              {savedCards.length > 0 && (
                <div className="mt-4 grid gap-3">
                  {savedCards.map((card) => {
                    const isSelected = selectedLast4 === card.last4;

                    return (
                      <div
                        key={card.last4}
                        className={`rounded-2xl p-4 ring-1 ${
                          isSelected
                            ? "bg-green-100 ring-green-300"
                            : "bg-white ring-green-100"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <label className="flex min-w-0 flex-1 items-center gap-3">
                            <input
                              type="radio"
                              name="selected-card"
                              checked={isSelected}
                              onChange={() => handleSelectCard(card.last4)}
                              className="h-4 w-4 accent-green-700"
                            />
                            <span className="min-w-0 font-black">
                              {card.brand} ending in {card.last4}
                            </span>
                          </label>

                          {hasMultipleCards && (
                            <button
                              type="button"
                              onClick={() => handleDeleteCard(card.last4)}
                              className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-white px-3 py-2 text-xs font-black text-red-700 transition hover:bg-red-100"
                            >
                              <Trash2 size={16} />
                              Delete
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <form
                onSubmit={handleAddCard}
                className="readable-form mt-5 grid gap-3"
              >
                <label className="block">
                  <span className="text-sm font-black">
                    Add another credit/debit card
                  </span>
                  <input
                    type="text"
                    value={cardInput}
                    onChange={(event) => {
                      setCardInput(formatCardNumber(event.target.value));
                      setMessage("");
                      setError("");
                    }}
                    inputMode="numeric"
                    autoComplete="cc-number"
                    placeholder="Card number or last 4"
                    className="mt-2 w-full rounded-xl bg-white px-4 py-4 text-sm font-semibold outline-none ring-1 ring-green-100 placeholder:text-gray-400 focus:ring-2 focus:ring-green-600"
                  />
                </label>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-4 text-sm font-black text-white transition hover:bg-green-900 sm:w-fit"
                >
                  <Plus size={18} />
                  Add card
                </button>
              </form>
            </div>
          )}

          {error && <p className="mt-3 text-sm font-bold text-red-600">{error}</p>}

          {message && (
            <p className="mt-3 rounded-2xl bg-green-50 px-4 py-3 text-sm font-black text-green-700">
              {message}
            </p>
          )}

          <p className="mt-4 text-xs font-semibold leading-5 text-green-950/60">
            Demo update only. The app saves card last four digits, not full card
            numbers.
          </p>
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

export default PaymentMethods;
