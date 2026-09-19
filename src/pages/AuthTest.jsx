import { useEffect, useState } from "react";

import {
  getCurrentUser,
  signIn,
  signOut,
  signUpCustomer,
  signUpPro,
} from "../lib/auth";

const emptySignupForm = {
  fullName: "",
  phone: "",
  email: "",
  password: "",
};

const emptyLoginForm = {
  email: "",
  password: "",
};

function getAuthMessage(error, successMessage, data) {
  if (error) return { type: "error", text: error.message };

  if (data?.user && !data.session) {
    return {
      type: "success",
      text: `${successMessage} Please check your email to confirm your account if required.`,
    };
  }

  return { type: "success", text: successMessage };
}

function AuthTest() {
  const [customerForm, setCustomerForm] = useState(emptySignupForm);
  const [proForm, setProForm] = useState(emptySignupForm);
  const [loginForm, setLoginForm] = useState(emptyLoginForm);
  const [currentUser, setCurrentUser] = useState(null);
  const [message, setMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  async function refreshCurrentUser() {
    const { user, error } = await getCurrentUser();

    if (error) {
      setMessage({ type: "error", text: error.message });
      return;
    }

    setCurrentUser(user);
  }

  useEffect(() => {
    let isMounted = true;

    getCurrentUser().then(({ user, error }) => {
      if (!isMounted) return;

      if (error) {
        setMessage({ type: "error", text: error.message });
        return;
      }

      setCurrentUser(user);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  function updateForm(setForm, field, value) {
    setForm((form) => ({
      ...form,
      [field]: value,
    }));
  }

  async function handleSignup(event, accountType) {
    event.preventDefault();
    setIsLoading(true);
    setMessage(null);

    const form = accountType === "pro" ? proForm : customerForm;
    const signup = accountType === "pro" ? signUpPro : signUpCustomer;
    const { data, error } = await signup(form);

    setMessage(
      getAuthMessage(
        error,
        accountType === "pro"
          ? "Pro signup successful."
          : "Customer signup successful.",
        data,
      ),
    );

    await refreshCurrentUser();
    setIsLoading(false);
  }

  async function handleLogin(event) {
    event.preventDefault();
    setIsLoading(true);
    setMessage(null);

    const { data, error } = await signIn(loginForm);

    setMessage(getAuthMessage(error, "Login successful.", data));
    await refreshCurrentUser();
    setIsLoading(false);
  }

  async function handleSignOut() {
    setIsLoading(true);
    setMessage(null);

    const { error } = await signOut();

    if (error) {
      setMessage({ type: "error", text: error.message });
    } else {
      setMessage({ type: "success", text: "Signed out." });
      setCurrentUser(null);
    }

    setIsLoading(false);
  }

  function renderSignupForm(title, buttonLabel, form, setForm, accountType) {
    return (
      <form
        onSubmit={(event) => handleSignup(event, accountType)}
        className="space-y-3 rounded border border-gray-200 bg-white p-4"
      >
        <h2 className="text-lg font-semibold">{title}</h2>
        <input
          className="w-full rounded border border-gray-300 px-3 py-2"
          placeholder="Full name"
          value={form.fullName}
          onChange={(event) => updateForm(setForm, "fullName", event.target.value)}
        />
        <input
          className="w-full rounded border border-gray-300 px-3 py-2"
          placeholder="Phone"
          type="tel"
          value={form.phone}
          onChange={(event) => updateForm(setForm, "phone", event.target.value)}
        />
        <input
          className="w-full rounded border border-gray-300 px-3 py-2"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(event) => updateForm(setForm, "email", event.target.value)}
        />
        <input
          className="w-full rounded border border-gray-300 px-3 py-2"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(event) => updateForm(setForm, "password", event.target.value)}
        />
        <button
          className="rounded bg-green-700 px-4 py-2 font-semibold text-white disabled:opacity-60"
          disabled={isLoading}
          type="submit"
        >
          {buttonLabel}
        </button>
      </form>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6 text-gray-950">
      <div className="mx-auto max-w-4xl space-y-6">
        <header>
          <h1 className="text-2xl font-bold">Supabase Auth Test</h1>
          <p className="mt-2 text-sm text-gray-600">
            Temporary development page for testing Customer and Pro signup.
          </p>
        </header>

        {message && (
          <p
            className={`rounded border p-3 text-sm ${
              message.type === "error"
                ? "border-red-200 bg-red-50 text-red-800"
                : "border-green-200 bg-green-50 text-green-800"
            }`}
          >
            {message.text}
          </p>
        )}

        <section className="rounded border border-gray-200 bg-white p-4">
          <h2 className="text-lg font-semibold">Session</h2>
          <div className="mt-3 space-y-1 text-sm">
            <p>Signed in: {currentUser ? "Yes" : "No"}</p>
            <p>Email: {currentUser?.email || "None"}</p>
            <p>User ID: {currentUser?.id || "None"}</p>
          </div>
          <button
            className="mt-4 rounded bg-gray-900 px-4 py-2 font-semibold text-white disabled:opacity-60"
            disabled={isLoading}
            onClick={handleSignOut}
            type="button"
          >
            Sign out
          </button>
        </section>

        <div className="grid gap-4 md:grid-cols-2">
          {renderSignupForm(
            "Customer signup",
            "Create Customer",
            customerForm,
            setCustomerForm,
            "customer",
          )}
          {renderSignupForm("Pro signup", "Create Pro", proForm, setProForm, "pro")}
        </div>

        <form
          onSubmit={handleLogin}
          className="space-y-3 rounded border border-gray-200 bg-white p-4"
        >
          <h2 className="text-lg font-semibold">Login</h2>
          <input
            className="w-full rounded border border-gray-300 px-3 py-2"
            placeholder="Email"
            type="email"
            value={loginForm.email}
            onChange={(event) =>
              updateForm(setLoginForm, "email", event.target.value)
            }
          />
          <input
            className="w-full rounded border border-gray-300 px-3 py-2"
            placeholder="Password"
            type="password"
            value={loginForm.password}
            onChange={(event) =>
              updateForm(setLoginForm, "password", event.target.value)
            }
          />
          <button
            className="rounded bg-green-700 px-4 py-2 font-semibold text-white disabled:opacity-60"
            disabled={isLoading}
            type="submit"
          >
            Log in
          </button>
        </form>
      </div>
    </main>
  );
}

export default AuthTest;
