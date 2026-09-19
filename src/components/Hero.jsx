import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  MapPin,
  User,
  Mail,
  Phone,
  ShieldCheck,
  Zap,
  Lock,
} from "lucide-react";

import { saveLeadInfo } from "../features/serviceRequest/serviceRequestSlice";
import { formatFullName, formatPhoneNumber } from "../utils/formatters";

import desktopHero from "../assets/desktop-hero.png";
import ipadHero from "../assets/ipad-hero.png";
import phoneHero from "../assets/phone-hero.png";

function Hero() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const [address, setAddress] = useState("");
  const [showDetails, setShowDetails] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [isFormHighlighted, setIsFormHighlighted] = useState(false);

  useEffect(() => {
    let highlightTimer;
    let focusTimer;

    function highlightForm() {
      document.getElementById("hero")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      setIsFormHighlighted(true);
      window.clearTimeout(highlightTimer);
      window.clearTimeout(focusTimer);

      focusTimer = window.setTimeout(() => {
        document
          .getElementById("hero-address-input")
          ?.focus({ preventScroll: true });
      }, 450);

      highlightTimer = window.setTimeout(() => {
        setIsFormHighlighted(false);
      }, 1700);
    }

    window.addEventListener("highlight-quote-form", highlightForm);

    if (location.hash === "#hero") {
      window.setTimeout(highlightForm, 150);
    }

    return () => {
      window.clearTimeout(highlightTimer);
      window.clearTimeout(focusTimer);
      window.removeEventListener("highlight-quote-form", highlightForm);
    };
  }, [location.hash]);

  function handleSubmit(e) {
    e.preventDefault();

    if (!address.trim()) return;

    if (!showDetails) {
      setShowDetails(true);
      return;
    }

    if (!fullName.trim() || !phone.trim()) return;

    dispatch(
      saveLeadInfo({
        address,
        fullName,
        phone,
        email,
      })
    );

    navigate("/request-service");
  }

  return (
    <section id="hero" className="relative isolate overflow-hidden bg-[#d9f0a3]">
      <picture className="absolute inset-0 -z-20 block h-full w-full">
        <source media="(min-width: 1024px)" srcSet={desktopHero} />
        <source media="(min-width: 768px)" srcSet={ipadHero} />
<img
  src={phoneHero}
  alt=""
  className="h-full w-full object-cover object-[center_48%] md:object-center lg:object-[center_85%]"
/>
      </picture>

{/* Mobile readability overlay */}
<div
  className="
    absolute inset-0 -z-10
    bg-gradient-to-b
    from-[#fffdf1]
    via-[#fffdf1]/95
    via-[30%]
    to-transparent
    to-[52%]
    md:hidden
  "
/>

      {/* Tablet/Desktop readability overlay */}
      <div
        className="
          absolute inset-0 -z-10 hidden md:block
          md:bg-gradient-to-r md:from-[#fffdf1]/80 md:via-[#fffdf1]/35 md:to-transparent
          lg:from-[#fffdf1]/45 lg:via-[#fffdf1]/10 lg:to-transparent
        "
      />

      <div className="mx-auto flex min-h-[760px] max-w-7xl flex-col justify-between px-4 pb-8 pt-8 sm:min-h-[900px] sm:px-6 sm:pb-10 sm:pt-12 md:min-h-[650px] md:px-8 md:py-16 lg:min-h-[680px] lg:px-10 xl:px-5">
        <div className="max-w-[620px] pt-1">
          <h1 className="max-w-xl text-[clamp(2.75rem,12vw,4rem)] font-black leading-[0.95] tracking-tight text-green-950 md:text-6xl lg:text-7xl">
            Yard work <br />
            made <span className="text-green-700">easy.</span>
          </h1>

          <p className="mt-3 max-w-[340px] text-sm font-black leading-6 text-green-950/90 sm:max-w-md sm:text-lg sm:leading-8">
            Get matched with trusted local pros, compare quotes, and book in
            minutes.
          </p>
        </div>

        <div className="mt-auto w-full max-w-[620px] pt-0 md:pt-8">
          <form
            id="quote-form"
            onSubmit={handleSubmit}
            className={`readable-form scroll-mt-28 rounded-2xl bg-white p-3 shadow-lg ring-2 transition duration-300 focus-within:ring-green-600 ${
              isFormHighlighted
                ? "hero-cta-glow ring-green-500 shadow-green-700/20"
                : "ring-green-100"
            }`}
          >
            <div className="flex min-w-0 items-center gap-3 px-2 sm:px-3">
              <MapPin className="shrink-0 text-green-700" />

              <input
                id="hero-address-input"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter house address"
                aria-label="Property address"
                className="min-w-0 w-full bg-transparent px-4 py-4 text-sm font-semibold outline-none placeholder:text-gray-400 sm:text-base rounded-xl"
              />
            </div>

            <div
              className={`grid overflow-hidden transition-all duration-500 ease-out ${
                showDetails
                  ? "mt-3 max-h-[330px] opacity-100"
                  : "mt-0 max-h-0 opacity-0"
              }`}
            >
              <div className="border-t border-green-100 pt-3">
                <div className="mb-3 flex items-center justify-between px-1 text-xs font-black uppercase tracking-wide text-green-700">
                  <span>Step 1 of 4</span>
                  <span>●○○○</span>
                </div>

                <div className="grid gap-3">
                  <div className="flex items-center gap-3 rounded-xl bg-green-50 px-3">
                    <User className="shrink-0 text-green-700" size={20} />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) =>
                        setFullName(formatFullName(e.target.value))
                      }
                      placeholder="Full name"
                      aria-label="Full name"
                      className="w-full bg-transparent py-4 text-sm font-semibold outline-none placeholder:text-gray-400 sm:text-base rounded-xl px-4"
                    />
                  </div>

                  <div className="flex items-center gap-3 rounded-xl bg-green-50 px-3">
                    <Phone className="shrink-0 text-green-700" size={20} />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) =>
                        setPhone(formatPhoneNumber(e.target.value))
                      }
                      placeholder=" Mobile phone"
                      aria-label="Mobile phone"
                      className="w-full bg-transparent text-sm font-semibold outline-none placeholder:text-gray-400 sm:text-base rounded-xl px-4"
                    />
                  </div>

                  <div className="flex items-center gap-3 rounded-xl bg-green-50 px-3">
                    <Mail className="shrink-0 text-green-700" size={20} />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder=" Email"
                      aria-label="Email"
                      className="w-full bg-transparent py-4 text-sm font-semibold outline-none placeholder:text-gray-400 sm:text-base rounded-xl px-4"
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-3 block w-full rounded-xl bg-green-700 px-5 py-4 text-center text-sm font-black text-white transition hover:bg-green-800 sm:text-base"
            >
              See My Prices
            </button>
          </form>

          <div className="mt-4 grid grid-cols-3 gap-1 rounded-2xl bg-white px-2 py-7 text-center text-[10px] font-bold leading-tight shadow-sm min-[360px]:text-xs sm:px-3 sm:text-sm">
            <div className="flex flex-col items-center gap-1">
              <ShieldCheck className="text-green-700" size={20} />
              No commitment
            </div>

            <div className="flex flex-col items-center gap-1">
              <Zap className="text-green-700" size={20} />
              Fast quotes
            </div>

            <div className="flex flex-col items-center gap-1">
              <Lock className="text-green-700" size={20} />
              Secure &amp; safe
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
