import { useLocation, useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

const stepData = {
  "/request-service": {
    step: 2,
    total: 4,
    label: "Select your services",
    backLabel: "Back home",
    backPath: "/",
  },
  "/quotes": {
    step: 3,
    total: 4,
    label: "Choose your pro",
    backLabel: "Back",
    backPath: "/request-service",
  },
  "/checkout": {
    step: 4,
    total: 4,
    label: "Confirm booking",
    backLabel: "Back",
    backPath: "/quotes",
  },
  "/request-status": {
    step: 4,
    total: 4,
    label: "Request status",
    backLabel: "Back",
    backPath: "/quotes",
  },
};

function StepNavigation() {
  const location = useLocation();
  const navigate = useNavigate();

  const currentStep = stepData[location.pathname];

  if (!currentStep) return null;

  const progress = `${(currentStep.step / currentStep.total) * 100}%`;

  return (
    <section className="sticky top-16 z-40 border-b border-green-100 bg-[#fffdf1]/95 px-4 py-3 backdrop-blur">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate(currentStep.backPath)}
            className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-black text-green-800 shadow-sm ring-1 ring-green-100 transition hover:bg-green-50"
          >
            <ChevronLeft size={18} />
            {currentStep.backLabel}
          </button>

          <div className="text-right">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-green-700">
              Step {currentStep.step} of {currentStep.total}
            </p>

            <p className="mt-0.5 text-sm font-black text-green-950">
              {currentStep.label}
            </p>
          </div>
        </div>

        <div className="mt-3 h-2 overflow-hidden rounded-full bg-green-100">
          <div
            className="h-full rounded-full bg-yellow-300 transition-all duration-300"
            style={{ width: progress }}
          />
        </div>
      </div>
    </section>
  );
}

export default StepNavigation;
