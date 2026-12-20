import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Toaster } from "react-hot-toast";

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen transition-colors duration-300 bg-app-bg text-app-text">
      <Navbar />
      <Toaster position="top-center" />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}