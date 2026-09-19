import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2, ClipboardList, ShieldCheck } from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function BecomePro() {
  return (
    <main className="min-h-screen bg-[#fffdf1] text-green-950">
      <Navbar />

      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-black text-green-700 transition hover:text-green-900"
        >
          <ArrowLeft size={18} />
          Back home
        </Link>

        <div className="mt-6 rounded-3xl bg-white p-5 shadow-lg ring-1 ring-green-100 sm:p-8">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-green-700">
            For lawn care pros
          </p>

          <h1 className="mt-3 text-3xl font-black leading-tight sm:text-5xl">
            Grow your route with MowMatch
          </h1>

          <p className="mt-4 max-w-2xl text-base font-semibold leading-7 text-green-950/70">
            This pro signup area is ready for the next onboarding step. For now,
            customers stay on the normal booking flow and pros have a clear
            destination from the menu.
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {[
              [ClipboardList, "Review local requests"],
              [ShieldCheck, "Quote jobs that fit"],
              [CheckCircle2, "Build repeat customers"],
            ].map(([Icon, label]) => (
              <div
                key={label}
                className="rounded-2xl bg-green-50 p-4 ring-1 ring-green-100"
              >
                <Icon className="text-green-700" size={22} />
                <p className="mt-3 text-sm font-black text-green-950">
                  {label}
                </p>
              </div>
            ))}
          </div>

          <Link
            to="/"
            className="mt-7 inline-flex rounded-2xl bg-green-700 px-5 py-4 text-sm font-black text-white shadow-sm transition hover:bg-green-800"
          >
            Return to MowMatch
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default BecomePro;
