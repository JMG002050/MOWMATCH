import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { signIn, signUpCustomer, signUpPro } from "../lib/auth";

export default function Login() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mode, setMode] = useState(location.state?.mode || "login");
  const [form, setForm] = useState({ email: "", password: "", fullName: "", phone: "" });
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const signup = mode !== "login";
  function field(name) { return { value: form[name], onChange: e => setForm(f => ({ ...f, [name]: e.target.value })) }; }
  async function submit(event) {
    event.preventDefault();
    setBusy(true); setError(""); setMessage("");
    try {
      const action = mode === "pro" ? signUpPro : signup ? signUpCustomer : signIn;
      const { data, error: authError } = await action({ ...form, email: form.email.trim() });
      if (authError) throw authError;
      if (!data.session) {
        setMessage("Check your email to confirm your account, then log in.");
        setMode("login"); setForm(f => ({ ...f, password: "" })); return;
      }
      const from = location.state?.from;
      const destination = from?.pathname?.startsWith("/") && !from.pathname.startsWith("//") && from.pathname !== "/login"
        ? from.pathname + (from.search || "") + (from.hash || "") : "/account";
      navigate(destination, { replace: true });
    } catch (err) { setError(err.message || "Authentication failed. Please try again."); }
    finally { setBusy(false); }
  }
  return <main className="min-h-screen bg-[#fff8e7] text-green-950">
    <Navbar />
    <section className="mx-auto flex max-w-xl px-4 py-10 sm:px-6">
      <form onSubmit={submit} className="readable-form w-full rounded-3xl bg-white p-5 shadow-lg ring-1 ring-green-100 sm:p-8">
        <h1 className="text-center text-3xl font-black">{signup ? "Create your MowMatch account" : "Log in to MowMatch"}</h1>
        <div className="mt-6 space-y-4">
          <label className="block">Account action<select className="mt-2 w-full rounded-xl bg-green-50 p-3" value={mode} disabled={busy} onChange={e => { setMode(e.target.value); setError(""); setMessage(""); }}><option value="login">Log in</option><option value="customer">Customer signup</option><option value="pro">Pro signup</option></select></label>
          {signup && <><label className="block">Full name<input className="mt-2 w-full rounded-xl bg-green-50 p-3" required autoComplete="name" {...field("fullName")} /></label><label className="block">Phone (optional)<input className="mt-2 w-full rounded-xl bg-green-50 p-3" type="tel" autoComplete="tel" {...field("phone")} /></label></>}
          <label className="block">Email<input className="mt-2 w-full rounded-xl bg-green-50 p-3" type="email" autoComplete="email" required {...field("email")} /></label>
          <label className="block">Password<input className="mt-2 w-full rounded-xl bg-green-50 p-3" type="password" autoComplete={signup ? "new-password" : "current-password"} required minLength={signup ? 8 : undefined} {...field("password")} /></label>
        </div>
        {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-red-700">{error}</p>}
        {message && <p role="status" className="mt-4 rounded-xl bg-green-50 p-3">{message}</p>}
        <button disabled={busy} className="button-primary mt-6 w-full" type="submit">{busy ? "Please wait..." : signup ? "Create account" : "Log in"}</button>
        <p className="mt-5 text-center"><Link to="/#hero" className="font-black text-green-700 underline">See My Prices</Link></p>
      </form>
    </section>
  </main>;
}
