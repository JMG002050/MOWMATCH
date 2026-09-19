import chickenDog from "../../assets/chicken-dog.png";
import chickenNoPets from "../../assets/chicken-nopets.png";
import FormError from "./FormError";

const DOG_COUNT_OPTIONS = [1, 2, 3, 4, 5, 6];
const MAX_DOG_COUNT = DOG_COUNT_OPTIONS[DOG_COUNT_OPTIONS.length - 1];

function PropertyQuestions({ formData, errors, onUpdateField, onChoosePets }) {
  return (
    <fieldset className="mt-8">
      <legend className="text-lg font-black">Are there pets in the yard?</legend>

      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          ["No pets", chickenNoPets],
          ["Dog in yard", chickenDog],
        ].map(([option, image]) => {
          const isSelected = formData.hasPets === option;

          return (
            <button
              key={option}
              type="button"
              onClick={() => onChoosePets(option)}
              aria-pressed={isSelected}
              aria-invalid={Boolean(errors.hasPets)}
              aria-describedby={errors.hasPets ? "hasPets-error" : undefined}
              className={`relative rounded-2xl border p-3 text-center transition sm:p-4 md:p-3 ${
                option === "No pets" ? "md:col-start-2" : ""
              } ${
                isSelected
                  ? "border-green-800 bg-green-100 ring-4 ring-green-300 shadow-md"
                  : errors.hasPets
                    ? "border-red-300 bg-white hover:border-red-400"
                    : "border-green-100 bg-white hover:border-green-300"
              }`}
            >
              {isSelected && (
                <span className="absolute right-2 top-2 rounded-full bg-green-700 px-2 py-1 text-[10px] font-black text-white">
                  Selected
                </span>
              )}

              <span className="mx-auto grid aspect-square w-full place-items-center rounded-xl bg-[#FFF8E7] md:aspect-[4/3]">
                <img
                  src={image}
                  alt=""
                  className="h-[96%] w-[96%] object-contain md:h-[84%] md:w-[84%]"
                />
              </span>

              <span className="mt-3 block font-black">{option}</span>
            </button>
          );
        })}
      </div>

      <FormError id="hasPets-error" message={errors.hasPets} />

      {formData.hasPets === "Dog in yard" && (
        <div className="mt-4 rounded-2xl bg-yellow-50 p-4 ring-1 ring-yellow-200">
          <div className="grid gap-4 md:grid-cols-[1fr_1.2fr]">
            <label className="block rounded-2xl bg-white p-4 ring-1 ring-yellow-200">
              <span className="text-sm font-black text-green-950">
                How many dogs?
              </span>

              <select
                value={formData.dogCount || ""}
                onChange={(event) =>
                  onUpdateField("dogCount", Number(event.target.value))
                }
                aria-invalid={Boolean(errors.dogCount)}
                aria-describedby={errors.dogCount ? "dogCount-error" : undefined}
                className={`mt-3 w-full rounded-xl bg-yellow-50 px-3 py-3 text-sm font-black text-green-950 outline-none ring-1 focus:ring-2 ${
                  errors.dogCount
                    ? "ring-red-300 focus:ring-red-500"
                    : "ring-yellow-200 focus:ring-green-600"
                }`}
              >
                <option value="" disabled>
                  Choose dog quantity
                </option>
                {DOG_COUNT_OPTIONS.map((count) => (
                  <option key={count} value={count}>
                    {count === MAX_DOG_COUNT
                      ? `${count} dogs`
                      : `${count} ${count === 1 ? "dog" : "dogs"}`}
                  </option>
                ))}
              </select>

              <FormError id="dogCount-error" message={errors.dogCount} />

              <p className="mt-2 text-xs font-semibold leading-5 text-green-950/60">
                Max {MAX_DOG_COUNT} dogs keeps requests realistic and helps pros
                prepare for the cleanup level.
              </p>
            </label>

            <div>
              <p className="font-black">Will the yard be clean?</p>

              <div
                className="mt-3 grid gap-3 sm:grid-cols-2 md:grid-cols-1"
                aria-describedby={
                  errors.petWasteHelp ? "petWasteHelp-error" : undefined
                }
              >
                {["Yard will be clean", "Needs pet waste cleanup"].map(
                  (option) => {
                    const isSelected = formData.petWasteHelp === option;

                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => onUpdateField("petWasteHelp", option)}
                        aria-pressed={isSelected}
                        aria-invalid={Boolean(errors.petWasteHelp)}
                        className={`relative rounded-xl border p-4 text-sm font-black transition ${
                          isSelected
                            ? "border-green-800 bg-green-100 ring-4 ring-green-300"
                            : errors.petWasteHelp
                              ? "border-red-300 bg-white"
                              : "border-yellow-200 bg-white"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  }
                )}
              </div>

              <FormError
                id="petWasteHelp-error"
                message={errors.petWasteHelp}
              />
            </div>
          </div>
        </div>
      )}
    </fieldset>
  );
}

export default PropertyQuestions;
