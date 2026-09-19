import { supabase } from "./supabase";

export function signUpCustomer({ email, password, fullName, phone }) {
  return supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        phone,
        role: "customer",
      },
    },
  });
}

export function signUpPro({ email, password, fullName, phone }) {
  return supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        phone,
        role: "pro",
      },
    },
  });
}

export function signIn({ email, password }) {
  return supabase.auth.signInWithPassword({
    email,
    password,
  });
}

export function signOut() {
  return supabase.auth.signOut();
}

export async function getCurrentUser() {
  const { data, error } = await supabase.auth.getUser();

  return {
    user: data?.user || null,
    error,
  };
}
