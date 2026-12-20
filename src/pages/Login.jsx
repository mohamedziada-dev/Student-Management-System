import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [hiddenPass, setHiddenPass] = useState(true);
  const navigate = useNavigate();

  const rulesOfPassword = [
    { key: "length", value: "8 to 25 characters" },
    { key: "characterUppercase", value: "Uppercase letter" },
    { key: "characterLowercase", value: "Lowercase letter" },
    { key: "numbers", value: "At least one number" },
    { key: "symbols", value: "At least one symbol" },
  ];

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    submit: "",
  });

  const [touched, setTouched] = useState({
    email: false,
    password: false,
  });

  const [errorPassword, setErrorPass] = useState({
    length: true,
    characterUppercase: true,
    characterLowercase: true,
    numbers: true,
    symbols: true,
  });

  const getFieldError = (name, value) => {
    if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value.trim()) return "Email is required";
      if (!emailRegex.test(value))
        return "Please enter a valid email address (e.g., user@domain.com)";
    }
    return "";
  };

  const validateField = (name, value) => {
    let newErrors = { ...errors };

    if (name === "password") {
      setErrorPass({
        length: value.length < 8 || value.length > 25,
        characterUppercase: !/[A-Z]/.test(value),
        characterLowercase: !/[a-z]/.test(value),
        numbers: !/[0-9]/.test(value),
        symbols: !/[^A-Za-z0-9]/.test(value),
      });
    } else {
      newErrors[name] = getFieldError(name, value);
    }

    setErrors(newErrors);
  };

  function handleChange(e) {
    const { name, value } = e.target;

    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    validateField(name, value);
  }

  function handleSubmit(e) {
    e.preventDefault();

    setTouched({
      email: true,
      password: true,
    });

    const emailError = getFieldError("email", user.email);

    const currentPassError = {
      length: user.password.length < 8 || user.password.length > 25,
      characterUppercase: !/[A-Z]/.test(user.password),
      characterLowercase: !/[a-z]/.test(user.password),
      numbers: !/[0-9]/.test(user.password),
      symbols: !/[^A-Za-z0-9]/.test(user.password),
    };
    setErrorPass(currentPassError);

    const isPasswordValid = Object.values(currentPassError).every(
      (val) => val === false
    );

    if (!emailError && isPasswordValid) {
      localStorage.setItem("token", "user-auth-token-key");
      setErrors({ email: "", submit: "" });
      toast.success("Logged in successfully!");
      navigate(-1 , { replace: true });
    } else {
      setErrors((prev) => ({
        ...prev,
        email: emailError,
        submit: "Please make sure all fields are valid before submitting.",
      }));
      toast.error("Invalid login credentials");
    }
  }

  return (
    <div className="mx-auto my-10 max-w-md rounded-3xl border transition-colors duration-300 bg-card-bg border-app-border text-app-text p-8 shadow-md">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-3xl font-bold">Login</h2>
        <Link
          to="/SignUp"
          className="flex justify-center items-center h-10 w-28 rounded-xl bg-brand hover:bg-brand-hover font-medium text-white transition active:scale-95"
        >
          Sign up
        </Link>
      </div>

      <hr className="my-6 border-app-border" />

      <form onSubmit={handleSubmit}>
        {/* Email */}
        <div className="mb-5">
          <label className="mb-2 block text-sm font-medium text-muted-text">
            Email
          </label>
          <input
            name="email"
            type="email"
            placeholder="Email address"
            value={user.email}
            onChange={handleChange}
            className="w-full rounded-xl border border-app-border bg-app-bg px-3.5 py-2.5 text-sm text-app-text focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
          />
          {touched.email && errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="mb-2 block text-sm font-medium text-muted-text">
            Password
          </label>
          <div className="relative">
            <input
              id="password-input"
              name="password"
              type={hiddenPass ? "password" : "text"}
              placeholder="Password"
              value={user.password}
              onChange={handleChange}
              className="w-full rounded-xl border border-app-border bg-app-bg px-3.5 py-2.5 pr-10 text-sm text-app-text focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
            />
            <button
              type="button"
              onClick={() => setHiddenPass((prev) => !prev)}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-muted-text hover:text-app-text focus:outline-none"
            >
              {hiddenPass ? "🔒" : "🔓"}
            </button>
          </div>
          {touched.password && (
            <div className="mt-2 space-y-1">
              {rulesOfPassword.map(({ key, value }) => (
                <p
                  key={key}
                  className={`text-xs font-medium ${
                    errorPassword[key] ? "text-red-500" : "text-emerald-500"
                  }`}
                >
                  {errorPassword[key] ? "✗" : "✓"} {value}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* General Form Error */}
        {errors.submit && (
          <p className="mb-4 text-sm font-medium text-red-500">{errors.submit}</p>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            className="cursor-pointer h-11 w-full rounded-xl bg-success font-medium text-white transition hover:opacity-90 active:scale-95"
          >
            Submit
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="cursor-pointer h-11 px-6 rounded-xl border border-app-border bg-app-bg font-medium text-app-text transition hover:bg-app-border active:scale-95"
          >
            Back
          </button>
        </div>
      </form>
    </div>
  );
}