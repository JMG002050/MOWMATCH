import { formatFullName, formatPhoneNumber } from "../../utils/formatters";
import FormError from "./FormError";

const contactFields = [
  ["address", "Address", "Property address", "text"],
  ["fullName", "Full name", "Full name", "text"],
  ["phone", "Mobile phone", "Mobile phone", "tel"],
  ["email", "Email optional", "Email optional", "email"],
];

function ContactSummary({
  formData,
  errors,
  isEditing,
  onToggleEditing,
  onUpdateField,
}) {
  function handleFieldChange(field, value) {
    if (field === "fullName") {
      onUpdateField(field, formatFullName(value));
      return;
    }

    if (field === "phone") {
      onUpdateField(field, formatPhoneNumber(value));
      return;
    }

    onUpdateField(field, value);
  }

  return (
    <section className="mt-6 rounded-2xl bg-green-50 p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-wide text-green-700">
            Property
          </p>

          <p className="mt-1 font-black">
            {formData.address || "Address needed"}
          </p>

          <p className="mt-2 space-y-1 text-sm font-semibold text-green-950/60">
            <span className="block">{formData.fullName || "Name needed"}</span>
            <span className="block">{formData.phone || "Phone needed"}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleEditing}
          className="shrink-0 rounded-full bg-white px-3 py-2 text-xs font-black text-green-700 shadow-sm ring-1 ring-green-100 transition hover:bg-green-50"
        >
          {isEditing ? "Done" : "Edit"}
        </button>
      </div>

      {isEditing && (
        <div className="mt-4 g rid gap-3">
          {contactFields.map(([field, label, placeholder, type]) => {
            const errorId = `${field}-error`;
            const hasError = Boolean(errors[field]);

            return (
              <label key={field} className="block">
                <span className="text-sm font-black">{label}</span>
                <input
                  type={type}
                  value={formData[field] || ""}
                  onChange={(event) =>
                    handleFieldChange(field, event.target.value)
                  }
                  placeholder={placeholder}
                  aria-invalid={hasError}
                  aria-describedby={hasError ? errorId : undefined}
                  className={`mt-2 w-full rounded-xl bg-white px-3 py-3 text-sm font-semibold outline-none ring-1 placeholder:text-gray-400 focus:ring-2 ${
                    hasError
                      ? "ring-red-300 focus:ring-red-500"
                      : "ring-green-100 focus:ring-green-600"
                  }`}
                />
                <FormError id={errorId} message={errors[field]} />
              </label>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default ContactSummary;
