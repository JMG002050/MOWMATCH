import { Link } from "react-router-dom";
import { CheckCircle2, Home } from "lucide-react";

import Navbar from "../components/Navbar";
import StepNavigation from "../components/StepNavigation";

function RequestStatusPage() {
  return (
    <main className="min-h-screen bg-[#fffdf1] text-green-950">
      <Navbar />
      <StepNavigation />

      <section className="px-5 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <CheckCircle2 className="mx-auto text-green-700" size={72} />

          <h1 className="mt-6 text-4xl font-black">Request received</h1>

          <p className="mt-4 text-lg font-semibold leading-8 text-green-950/70">
            Your lawn care request is saved. We will text you when local pros
            start sending prices.
          </p>

          <Link
            to="/"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-6 py-4 font-black text-white transition hover:bg-green-800"
          >
            <Home size={20} />
            Back home
          </Link>
        </div>
      </section>
    </main>
  );
}

export default RequestStatusPage;
