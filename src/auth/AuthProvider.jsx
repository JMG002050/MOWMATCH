import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { supabase } from "../lib/supabase";

export default function AuthProvider({ children }) {
  const [auth, setAuth] = useState({ session: null, loading: true });
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuth({ session, loading: false });
    });
    return () => subscription.unsubscribe();
  }, []);
  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}
