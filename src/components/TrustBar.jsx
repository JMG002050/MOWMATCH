import { Link } from "react-router-dom";

import chickenSatisfaction from "../assets/chicken-satisfaction.png";
import chickenSchedule from "../assets/chicken-schedule.png";
import matchChicken from "../assets/match-chicken.png";

const trustItems = [
  {
    title: "Trusted pros",
    text: "Pros are reviewed before joining.",
    image: matchChicken,
  },
  {
    title: "On your schedule",
    text: "Book once or set recurring service.",
    image: chickenSchedule,
  },
  {
    title: "Satisfaction first",
    text: "Choose the pro that fits you best.",
    image: chickenSatisfaction,
  },
];

function TrustBar() {
  function handleQuoteClick() {
    window.dispatchEvent(new Event("highlight-quote-form"));
  }

  return (
    <section id="why" className="bg-[#FFF8E7] px-4 py-16 sm:px-5">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-black text-green-900 sm:text-4xl md:text-5xl">
          Why MowMatch?
        </h2>

        <div className="mt-10 grid gap-5 rounded-[2rem] bg-gradient-to-r from-green-900 via-green-800 to-green-600 p-6 text-white shadow-xl md:grid-cols-4 md:p-8">
          {trustItems.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl bg-white/10 p-5 text-center backdrop-blur-sm md:text-left"
            >
              <div className="mx-auto grid h-32 w-32 place-items-center overflow-hidden rounded-3xl bg-white/15 sm:h-36 sm:w-36 md:mx-0 md:h-28 md:w-28 lg:h-36 lg:w-36">
                <img
                  src={item.image}
                  alt={`${item.title} illustration`}
                  className="h-full w-full object-contain p-0.5"
                />
              </div>

              <h3 className="mt-4 text-xl font-black">{item.title}</h3>
              <p className="mt-2 text-sm font-medium leading-6 text-white/80">
                {item.text}
              </p>
            </div>
          ))}

          <div className="rounded-3xl bg-white p-6 text-center text-green-950 shadow-lg">
            <h3 className="text-2xl font-black leading-tight">
              Ready for a better lawn?
            </h3>

            <p className="mt-3 text-sm font-semibold leading-6 text-green-950/70">
              Get matched with local pros in minutes.
            </p>

            <Link
              to="/#hero"
              onClick={handleQuoteClick}
              className="mt-5 inline-block rounded-xl bg-yellow-300 px-8 py-4 font-black text-green-950 transition hover:bg-yellow-200"
            >
              See My Prices
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TrustBar;
