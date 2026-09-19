import FormError from "./FormError";

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function DateSelector({
  calendarDays,
  monthLabel,
  selectedDate,
  error,
  onSelectDate,
}) {
  return (
    <fieldset className="mt-8">
      <legend className="text-lg font-black">Pick a service date</legend>

      <div className="service-calendar-card mt-4 rounded-2xl bg-green-50 p-4">
        <div className="service-calendar-title mb-4 text-center text-lg font-black">
          {monthLabel}
        </div>

        <div
          className="service-calendar-grid mx-auto grid grid-cols-7 gap-2 text-center"
          aria-describedby={error ? "selectedDate-error" : undefined}
        >
          {weekDays.map((day) => (
            <div key={day} className="text-xs font-black uppercase text-green-700">
              {day}
            </div>
          ))}

          {calendarDays.map((date, index) => {
            if (!date) return <div key={`empty-${index}`} />;

            const isSelected = selectedDate === date.value;

            return (
              <button
                key={date.value}
                type="button"
                disabled={date.disabled}
                onClick={() => onSelectDate(date.value)}
                aria-pressed={isSelected}
                aria-invalid={Boolean(error)}
                className={`service-calendar-day aspect-square rounded-xl text-sm font-black transition ${
                  isSelected
                    ? "bg-green-700 text-white ring-4 ring-green-300"
                    : date.disabled
                      ? "cursor-not-allowed bg-white/50 text-gray-300"
                      : error
                        ? "bg-white text-green-950 ring-2 ring-red-300 hover:bg-green-100"
                        : "bg-white text-green-950 hover:bg-green-100"
                }`}
              >
                {date.day}
              </button>
            );
          })}
        </div>
      </div>

      <FormError id="selectedDate-error" message={error} />
    </fieldset>
  );
}

export default DateSelector;
