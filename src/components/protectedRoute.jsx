import { useEffect } from "react";
import toast from "react-hot-toast";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const isLogedin = localStorage.getItem("token"); 

  useEffect(() => {
    if (!isLogedin) {
      toast.error("Must be logged in");
    }
  }, [isLogedin]);

  if (!isLogedin) {
    
    return <Navigate to="/login"/>;
  }

  return children;
}