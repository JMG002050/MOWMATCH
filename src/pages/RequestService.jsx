import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import Navbar from "../components/Navbar";
import StepNavigation from "../components/StepNavigation";
import ContactSummary from "../components/request-service/ContactSummary";
import DateSelector from "../components/request-service/DateSelector";
import PropertyQuestions from "../components/request-service/PropertyQuestions";
import RequestSummary from "../components/request-service/RequestSummary";
import ServiceSelector from "../components/request-service/ServiceSelector";
import { updateServiceRequest } from "../features/serviceRequest/serviceRequestSlice";
import { validateServiceRequestForm } from "../utils/validation";

function formatDate(date) {
  return date.toISOString().split("T")[0];
}

function getCalendarDays() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const year = today.getFullYear();
  const month = today.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);

  const days = [];

  for (let i = 0; i < firstDayOfMonth.getDay(); i += 1) {
    days.push(null);
  }

  for (let day = 1; day <= lastDayOfMonth.getDate(); day += 1) {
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

function RequestServicePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const savedRequest = useSelector((state) => state.serviceRequest);

  const calendarDays = useMemo(() => getCalendarDays(), []);
  const monthLabel = useMemo(() => {
    return new Date().toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
  }, []);

  const [isContactEditing, setIsContactEditing] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    ...savedRequest,
    services:
      savedRequest.services && savedRequest.services.length > 0
        ? savedRequest.services
        : ["Lawn mowing"],
    selectedDate: savedRequest.selectedDate || "",
    hasPets: savedRequest.hasPets || "",
    dogCount: savedRequest.dogCount || "",
    petWasteHelp: savedRequest.petWasteHelp || "",
  });

  function clearErrors(fields) {
    setErrors((current) => {
      const nextErrors = { ...current };

      fields.forEach((field) => {
        delete nextErrors[field];
      });

      return nextErrors;
    });
  }

  function updateField(field, value) {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
    clearErrors([field]);
  }

  function toggleService(serviceName) {
    setFormData((current) => {
      const alreadySelected = current.services.includes(serviceName);

      if (alreadySelected) {
        return {
          ...current,
          services: current.services.filter(
            (service) => service !== serviceName
          ),
        };
      }

      return {
        ...current,
        services: [...current.services, serviceName],
      };
    });
    clearErrors(["services"]);
  }

  function choosePets(option) {
    setFormData((current) => ({
      ...current,
      hasPets: option,
      dogCount: option === "Dog in yard" ? current.dogCount || "" : "",
      petWasteHelp: option === "No pets" ? "" : current.petWasteHelp,
    }));
    clearErrors(["hasPets", "dogCount", "petWasteHelp"]);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validateServiceRequestForm(formData);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setIsContactEditing(true);
      return;
    }

    dispatch(updateServiceRequest(formData));
    navigate("/quotes");
  }

  return (
    <main className="min-h-screen bg-[#fffdf1] text-green-950">
      <Navbar />
      <StepNavigation />

      <section className="px-4 py-8 sm:px-6 md:py-12">
        <div className="mx-auto max-w-3xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-black text-green-700 transition hover:text-green-900"
          >
            <ArrowLeft size={18} />
            Back
          </Link>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="readable-form mt-6 rounded-3xl bg-white p-5 shadow-lg ring-1 ring-green-100 sm:p-8"
          >
            <h1 className="text-3xl font-black sm:text-4xl">
              Select your services
            </h1>

            <p className="mt-3 text-base font-semibold leading-7 text-green-950/65">
              A few quick taps help local pros give you better pricing.
            </p>

            <ContactSummary
              formData={formData}
              errors={errors}
              isEditing={isContactEditing}
              onToggleEditing={() =>
                setIsContactEditing((current) => !current)
              }
              onUpdateField={updateField}
            />

            <ServiceSelector
              selectedServices={formData.services}
              error={errors.services}
              onToggleService={toggleService}
            />

            <DateSelector
              calendarDays={calendarDays}
              monthLabel={monthLabel}
              selectedDate={formData.selectedDate}
              error={errors.selectedDate}
              onSelectDate={(value) => updateField("selectedDate", value)}
            />

            <PropertyQuestions
              formData={formData}
              errors={errors}
              onUpdateField={updateField}
              onChoosePets={choosePets}
            />

            <RequestSummary formData={formData} />

            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-green-700 px-6 py-4 font-black text-white transition hover:bg-green-800"
            >
              See My Prices
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default RequestServicePage;
