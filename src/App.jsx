import {
  createBrowserRouter,
  RouterProvider,
  useSearchParams,
} from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Students from "./pages/Students";
import Courses from "./pages/Courses";
import NotFound from "./pages/NotFound";
import Layout from "./pages/Layout";
import StudentDetails from "./pages/StudentDetails";
import ProtectedRoute from "./components/protectedRoute";
import SignUp from "./pages/SignUp";
import { useEffect, useState } from "react";
import { ThemeContext } from "./context/ThemeContext";
import AddStudent from "./pages/AddStudent";
import EditStudent from "./pages/EditStudent";
import { StudentsProvider } from "./context/StudentsContext";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "login", element: <Login /> },
      { path: "SignUp", element: <SignUp /> },
      { path: "students/:id", element: <StudentDetails /> },
      { path: "courses", element: <Courses /> },
      { path: "add-student", element: <AddStudent /> },
      {
        path: "students",
        element: (
          //<ProtectedRoute>
            <Students />
          //</ProtectedRoute>
        ),
      },
      {
        path: "students/:id/edit",
        element: (
          // <ProtectedRoute>
          <EditStudent />
          // </ProtectedRoute>
        ),
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function App() {
  // Dark Mode
  const [theme, setTheme] = useState("dark");
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <StudentsProvider>

        <RouterProvider router={router} />
        
      </StudentsProvider>
    </ThemeContext.Provider>
  );
}
