import Navbar from "../components/Navbar";
import StepNavigation from "../components/StepNavigation";

import { useNavigate } from "react-router-dom";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  CalendarCheck,
  ChevronDown,
  ChevronUp,
  HelpCircle,
} from "lucide-react";

import {
  saveSelectedPro,
  updateServiceRequest,
} from "../features/serviceRequest/serviceRequestSlice";
import { formatFullName, formatPhoneNumber } from "../utils/formatters";

const samplePros = [
  {
    id: 1,
    name: "Chris Lawn Care",
    rating: 4.9,
    reviews: 128,
    price: "$45",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    badge: "Fast responder",
  },
  {
    id: 2,
    name: "Green Yard Pros",
    rating: 4.8,
    reviews: 94,
    price: "$52",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    badge: "Top rated",
  },
  {
    id: 3,
    name: "Austin Mow Team",
    rating: 4.7,
    reviews: 76,
    price: "$49",
    image: "https://randomuser.me/api/portraits/women/28.jpg",
    badge: "Local pro",
  },
];

const faqs = [
  {
    question: "When do I pay?",
    answer:
      "You choose your pro first. Payment happens after you hire the pro you like.",
  },
  {
    question: "How do pros know what to quote?",
    answer:
      "Pros review your address, service type, date, and yard details before sending a price.",
  },
  {
    question: "Can I choose my pro?",
    answer:
      "Yes. You can compare prices, ratings, and profiles before hiring anyone.",
  },
  {
    question: "Can I edit my request?",
    answer:
      "Yes. Tap edit request details to update your address, contact info, services, pets, or date.",
  },
];

function QuotesWaiting() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const request = useSelector((state) => state.serviceRequest);

  const [openFaq, setOpenFaq] = useState(0);
  const [isContactEditing, setIsContactEditing] = useState(false);
  const [formData, setFormData] = useState(request);

  function updateField(field, value) {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function toggleContactEditing() {
    if (isContactEditing) {
      dispatch(updateServiceRequest(formData));
    }

    setIsContactEditing((current) => !current);
  }

  function handleHireClick(pro) {
    dispatch(saveSelectedPro(pro));
    navigate("/verify-phone");
  }

  return (
    <main className="min-h-screen bg-[#fff8e7] text-green-950">
      <Navbar />
      <StepNavigation />

      <section className="mx-auto max-w-3xl px-4 py-8">
        <div className="rounded-3xl bg-white p-5 shadow-lg ring-1 ring-green-100">
          <p className="mb-2 text-xs font-black uppercase tracking-[0.2em] text-green-700">
            MowMatch
          </p>

          <h1 className="text-3xl font-black leading-tight">
            Your lawn care quotes are on the way
          </h1>

          <p className="mt-3 text-sm font-semibold leading-6 text-green-950/70">
            Local pros are reviewing your lawn details. Compare quotes, view
            profiles, and hire your best match.
          </p>

          <div className="mt-6 rounded-2xl bg-green-50 p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-wide text-green-700">
                  Property
                </p>

                <p className="mt-1 font-black">
                  {formData.address || "Address needed"}
                </p>

                <p className="mt-1 text-sm font-semibold text-green-950/60">
                  <span className="block sm:inline">
                    {formData.fullName || "Name needed"}
                  </span>
                  <span className="hidden sm:inline"> • </span>
                  <span className="block sm:inline">
                    {formData.phone || "Phone needed"}
                  </span>
                </p>
              </div>

              <button
                type="button"
                onClick={toggleContactEditing}
                className="shrink-0 rounded-full bg-white px-3 py-2 text-xs font-black text-green-700 shadow-sm ring-1 ring-green-100 transition hover:bg-green-50"
              >
                {isContactEditing ? "Done" : "Edit"}
              </button>
            </div>

            {isContactEditing && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  ["address", "Address", "Property address", "text"],
                  ["fullName", "Full name", "Full name", "text"],
                  ["phone", "Mobile phone", "Mobile phone", "tel"],
                  ["email", "Email optional", "Email optional", "email"],
                ].map(([field, label, placeholder, type]) => (
                  <label key={field} className="block">
                    <span className="text-sm font-black">{label}</span>
                    <input
                      required={field !== "email"}
                      type={type}
                      value={formData[field] || ""}
                      onChange={(event) => {
                        const value = event.target.value;

                        if (field === "fullName") {
                          updateField(field, formatFullName(value));
                          return;
                        }

                        if (field === "phone") {
                          updateField(field, formatPhoneNumber(value));
                          return;
                        }

                        updateField(field, value);
                      }}
                      placeholder={placeholder}
                      className="mt-2 w-full rounded-xl bg-white px-3 py-3 text-sm font-semibold outline-none ring-1 ring-green-100 placeholder:text-gray-400 focus:ring-2 focus:ring-green-600"
                    />
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        <section className="mt-8">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-black">Choose your pro</h2>
            </div>

            <p className="text-xs font-bold text-green-800/70">
              {samplePros.length} found
            </p>
          </div>

          <div className="grid gap-4">
            {samplePros.map((pro) => (
              <article
                key={pro.id}
                className="rounded-3xl bg-white p-4 shadow-md ring-1 ring-green-100"
              >
                <div className="flex gap-4">
                  <img
                    src={pro.image}
                    alt={pro.name}
                    className="h-14 w-14 rounded-2xl object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base font-black">{pro.name}</h3>

                        <div className="mt-1 flex flex-wrap items-center gap-1 text-sm font-bold text-green-900/70">
                          <span className="text-yellow-400">★★★★★</span>
                          <span>{pro.rating}</span>
                          <span>({pro.reviews})</span>
                        </div>

                        <p className="mt-2 inline-block rounded-full bg-green-50 px-3 py-1 text-[11px] font-black text-green-700">
                          {pro.badge}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-xs font-bold text-green-900/60">
                          From
                        </p>
                        <p className="text-xl font-black">{pro.price}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-[3fr_1fr] gap-2">
                  <button
                    type="button"
                    onClick={() => handleHireClick(pro)}
                    className="rounded-2xl bg-green-700 px-4 py-4 text-base font-black text-white shadow-lg transition hover:bg-green-800"
                  >
                    Hire Pro
                  </button>

                  <button
                    type="button"
                    className="rounded-2xl border border-green-200 px-3 py-4 text-sm font-black text-green-800 transition hover:bg-green-50"
                  >
                    Profile
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-green-100">
          <div className="mb-3 flex items-center gap-2">
            <CalendarCheck className="text-green-700" size={20} />
            <h2 className="font-black">Your request summary</h2>
          </div>

          <dl className="space-y-3 text-sm">
            <div>
              <dt className="font-black text-green-700">Services</dt>
              <dd className="font-semibold text-green-950/70">
                {request.services?.length
                  ? request.services.join(", ")
                  : "Lawn mowing"}
              </dd>
            </div>

            <div>
              <dt className="font-black text-green-700">Date</dt>
              <dd className="font-semibold text-green-950/70">
                {request.selectedDate || "Flexible"}
              </dd>
            </div>

            <div>
              <dt className="font-black text-green-700">Pets</dt>
              <dd className="font-semibold text-green-950/70">
                {request.hasPets === "Dog in yard"
                  ? `${request.dogCount || "Unknown"} ${
                      Number(request.dogCount) === 1 ? "dog" : "dogs"
                    } • ${
                      request.petWasteHelp || "Cleanup option not selected"
                    }`
                  : request.hasPets || "Not selected"}
              </dd>
            </div>
          </dl>
        </section>

        <section className="mt-8 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-green-100">
          <div className="mb-3 flex items-center gap-2">
            <HelpCircle className="text-green-700" size={20} />
            <h2 className="font-black">Frequently asked questions</h2>
          </div>

          <div className="divide-y divide-green-100">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div key={faq.question} className="py-3">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm font-black">{faq.question}</span>

                    {isOpen ? (
                      <ChevronUp className="shrink-0 text-green-700" />
                    ) : (
                      <ChevronDown className="shrink-0 text-green-700" />
                    )}
                  </button>

                  {isOpen && (
                    <p className="mt-2 text-sm font-semibold leading-6 text-green-950/65">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </section>

    </main>
  );
}

export default QuotesWaiting;
