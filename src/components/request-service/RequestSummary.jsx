function displayDogCount(count) {
  if (!count) return "Choose dog quantity";

  return `${count} ${Number(count) === 1 ? "dog" : "dogs"}`;
}

function RequestSummary({ formData }) {
  return (
    <section className="mt-8 rounded-2xl bg-green-950 p-5 text-white">
      <h2 className="font-black">Review</h2>

      <dl className="mt-4 space-y-3 text-sm">
        <div>
          <dt className="font-black text-green-200">Services</dt>
          <dd className="font-semibold">
            {formData.services.length > 0
              ? formData.services.join(", ")
              : "Choose at least one service"}
          </dd>
        </div>

        <div>
          <dt className="font-black text-green-200">Date</dt>
          <dd className="font-semibold">
            {formData.selectedDate || "Choose a date"}
          </dd>
        </div>

        <div>
          <dt className="font-black text-green-200">Pets</dt>
          <dd className="font-semibold">
            {formData.hasPets === "Dog in yard"
              ? `${displayDogCount(formData.dogCount)} - ${
                  formData.petWasteHelp || "Choose cleanup option"
                }`
              : formData.hasPets || "Choose pet option"}
          </dd>
        </div>
      </dl>
    </section>
  );
}

export default RequestSummary;
