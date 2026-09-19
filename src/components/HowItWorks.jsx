import { CalendarCheck } from "lucide-react";

import card from "../assets/card.png";
import clipboard from "../assets/clipboard.png";
import house from "../assets/house.png";
import matchChicken from "../assets/match-chicken.png";
import text from "../assets/text.png";

const steps = [
  {
    number: 1,
    title: "Add your property",
    text: "Enter your address and a few quick details about your lawn.",
    image: house,
    imageClass: "max-h-[120px] max-w-[95%]",
  },
  {
    number: 2,
    title: "Request service",
    text: "Choose what you need and tell us when you need it done.",
    image: clipboard,
    imageClass: "max-h-[120px] max-w-[95%]",
  },
  {
    number: 3,
    title: "Get quotes instantly",
    text: "Nearby pros send competitive quotes based on your request.",
    image: text,
    imageClass: "max-h-[115px] max-w-[90%]",
  },
  {
    number: 4,
    title: "Hire your best match",
    text: "Compare ratings, reviews, and prices before choosing.",
    image: matchChicken,
    imageClass: "max-h-[110px] max-w-[85%]",
  },
  {
    number: 5,
    title: "Pay securely",
    text: "Add payment details and pay safely through MowMatch.",
    image: card,
    imageClass: "max-h-[115px] max-w-[90%]",
  },
  {
    number: 6,
    title: "Enjoy peace of mind",
    text: "You and your pro share the same service schedule, so you can always see when your next lawn service is coming up.",
    Icon: CalendarCheck,
  },
];

function HowItWorks() {
  return (
    <section id="how" className="bg-[#FFF8E7] px-4 py-14 sm:px-5 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-black text-green-900 sm:text-4xl md:text-5xl">
          How MowMatch Works
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-5">
          {steps.map((step) => (
            <article
              key={step.number}
              className="relative flex min-h-[275px] flex-col items-center rounded-3xl border border-green-100 bg-white/85 px-3 py-5 shadow-sm sm:min-h-[300px] sm:px-5 md:min-h-[350px]"
            >
              <div className="absolute left-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-green-700 text-sm font-black text-white sm:left-4 sm:top-4 sm:h-9 sm:w-9 sm:text-base">
                {step.number}
              </div>

              <div className="mt-7 flex h-[120px] w-full shrink-0 items-center justify-center md:mt-8 md:h-[150px]">
                {step.Icon ? (
                  <div className="grid h-24 w-24 place-items-center rounded-3xl bg-green-50 text-green-700 ring-1 ring-green-100 sm:h-28 sm:w-28 md:h-32 md:w-32">
                    <step.Icon size={64} strokeWidth={2.25} aria-hidden="true" />
                  </div>
                ) : (
                  <img
                    src={step.image}
                    alt=""
                    className={`object-contain ${step.imageClass}`}
                  />
                )}
              </div>

              <h3 className="mt-3 text-center text-base font-black leading-tight text-green-950 sm:text-lg md:mt-4 md:text-xl">
                {step.title}
              </h3>

              <p className="mt-2 text-center text-xs font-medium leading-5 text-green-950/75 sm:text-sm sm:leading-6 md:mt-3">
                {step.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
