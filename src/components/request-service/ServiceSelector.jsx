import { SERVICE_OPTIONS } from "../../data/services";
import FormError from "./FormError";

function ServiceSelector({ selectedServices, error, onToggleService }) {
  return (
    <fieldset className="mt-8">
      <legend className="text-lg font-black">What service do you need?</legend>

      <p className="mt-1 text-sm font-semibold text-green-950/60">
        Lawn mowing is selected by default. Tap to add or remove services.
      </p>

      <div
        className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4"
        aria-describedby={error ? "services-error" : undefined}
      >
        {SERVICE_OPTIONS.map((service) => {
          const isSelected = selectedServices.includes(service.name);

          return (
            <button
              key={service.name}
              type="button"
              onClick={() => onToggleService(service.name)}
              aria-pressed={isSelected}
              className={`relative rounded-2xl border p-3 text-left transition sm:p-4 md:p-3 ${
                isSelected
                  ? "border-green-800 bg-green-100 ring-4 ring-green-300 shadow-md"
                  : error
                    ? "border-red-300 bg-white hover:border-red-400"
                    : "border-green-100 bg-white hover:border-green-300"
              }`}
            >
              {isSelected && (
                <span className="absolute right-2 top-2 rounded-full bg-green-700 px-2 py-1 text-[10px] font-black text-white">
                  Selected
                </span>
              )}

              <span className="grid aspect-square w-full place-items-center rounded-xl bg-[#FFF8E7] md:aspect-[4/3]">
                <img
                  src={service.image}
                  alt=""
                  className="h-[96%] w-[96%] object-contain md:h-[84%] md:w-[84%]"
                />
              </span>

              <span className="mt-3 block text-sm font-black">
                {service.name}
              </span>
            </button>
          );
        })}
      </div>

      <FormError id="services-error" message={error} />
    </fieldset>
  );
}

export default ServiceSelector;
