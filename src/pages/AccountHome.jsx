import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../auth/AuthContext";
export default function AccountHome() {
 const { session } = useAuth();
 return <main className="min-h-screen bg-[#fff8e7] text-green-950"><Navbar/><section className="mx-auto max-w-xl p-8"><h1 className="text-3xl font-black">Your MowMatch account</h1><p className="mt-4">Signed in as {session?.user?.email}</p><Link className="button-primary mt-6" to="/#hero">Request lawn service</Link><p className="mt-4">Booking and professional dashboard features are still in development.</p></section></main>;
}
