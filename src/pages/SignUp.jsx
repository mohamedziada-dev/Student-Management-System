import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function SignUp() {
  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
    confirmPass: "",
    age: "",
    address: "",
    phone: "",
  });

  const [hiddenPass, setHiddenPass] = useState(true);

  const [touched, setTouched] = useState({
    username: false,
    email: false,
    password: false,
    confirmPass: false,
    age: false,
    address: false,
    phone: false,
  });

  const [errors, setErrors] = useState({
    username: "",
    email: "",
    confirmPass: "",
    age: "",
    address: "",
    phone: "",
    submit: "",
  });

  const navigate = useNavigate();
  const rulesOfPassword = [
    { key: "minLength", value: "At least 8 characters" },
    { key: "hasUppercase", value: "At least one uppercase letter" },
    { key: "hasLowercase", value: "At least one lowercase letter" },
    { key: "hasNumber", value: "At least one number" },
  ];

  const errorPassword = {
    minLength: user.password.length < 8,
    hasUppercase: !/[A-Z]/.test(user.password),
    hasLowercase: !/[a-z]/.test(user.password),
    hasNumber: !/\d/.test(user.password),
  };

  const getFieldError = (name, value, currentUser = user) => {
    if (name === "username") {
      if (!value.trim()) return "Username is required";
      if (value.length < 3 || value.length > 25)
        return "Username must be between 3 and 25 characters";
    }

    if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value.trim()) return "Email is required";
      if (!emailRegex.test(value))
        return "Please enter a valid email address (e.g., user@domain.com)";
    }

    if (name === "age") {
      if (!value) return "Age is required";
      if (Number(value) < 15 || Number(value) > 45)
        return "Age must be between 15 and 45";
    }

    if (name === "address") {
      if (!value.trim()) return "Address is required";
    }

    if (name === "phone") {
      const phoneRegex = /^\d{11}$/;
      if (!value.trim()) return "Phone number is required";
      if (!phoneRegex.test(value))
        return "Phone number must be exactly 11 digits";
    }

    if (name === "confirmPassword" || name === "confirmPass") {
      if (!value) return "Confirm Password is required";
      if (value !== currentUser.password) return "Passwords do not match";
    }

    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const fieldKey = name === "confirmPassword" ? "confirmPass" : name;

    setUser((prev) => ({
      ...prev,
      [fieldKey]: value,
    }));

    setTouched((prev) => ({
      ...prev,
      [fieldKey]: true,
    }));

    setErrors((prev) => ({
      ...prev,
      [fieldKey]: getFieldError(name, value),
    }));

    if (name === "password" && user.confirmPass) {
      setErrors((prev) => ({
        ...prev,
        confirmPass: value !== user.confirmPass ? "Passwords do not match" : "",
      }));
    }
  };

  function handleSubmit(e) {
    e.preventDefault();

    setTouched({
      username: true,
      email: true,
      password: true,
      confirmPass: true,
      age: true,
      address: true,
      phone: true,
    });

    const newErrors = {
      username: getFieldError("username", user.username),
      email: getFieldError("email", user.email),
      age: getFieldError("age", user.age),
      address: getFieldError("address", user.address),
      phone: getFieldError("phone", user.phone),
      confirmPass: getFieldError("confirmPassword", user.confirmPass),
      submit: "",
    };

    const isPasswordValid = Object.values(errorPassword).every(
      (val) => val === false
    );

    const hasNoErrors =
      !newErrors.username &&
      !newErrors.email &&
      !newErrors.age &&
      !newErrors.address &&
      !newErrors.phone &&
      !newErrors.confirmPass;

    if (hasNoErrors && isPasswordValid) {
      localStorage.setItem("token", "user-auth-token-key");
      toast.success("Account created successfully!");
      navigate("/", { replace: true });
    } else {
      newErrors.submit = "Please fix all validation errors before submitting.";
      setErrors(newErrors);
      toast.error("Please fill in all fields correctly");
    }
  }

  return (
    <div className="mx-auto my-10 max-w-md rounded-3xl border transition-colors duration-300 bg-card-bg border-app-border text-app-text p-8 shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Sign Up</h2>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="cursor-pointer h-10 px-5 rounded-xl border border-app-border bg-app-bg font-medium text-app-text transition hover:bg-app-border active:scale-95"
        >
          Back
        </button>
      </div>

      <hr className="my-6 border-app-border" />

      <form onSubmit={handleSubmit}>
        {/* Username */}
        <div className="mb-5">
          <label className="mb-2 block text-sm font-medium text-muted-text">
            Username
          </label>
          <input
            name="username"
            placeholder="Username"
            value={user.username}
            onChange={handleChange}
            className="w-full rounded-xl border border-app-border bg-app-bg px-3.5 py-2.5 text-sm text-app-text focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
          />
          {touched.username && errors.username && (
            <p className="mt-1 text-sm text-red-500">{errors.username}</p>
          )}
        </div>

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

        {/* Age */}
        <div className="mb-5">
          <label className="mb-2 block text-sm font-medium text-muted-text">
            Age
          </label>
          <input
            name="age"
            type="number"
            placeholder="Age"
            value={user.age}
            onChange={handleChange}
            className="w-full rounded-xl border border-app-border bg-app-bg px-3.5 py-2.5 text-sm text-app-text focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
          />
          {touched.age && errors.age && (
            <p className="mt-1 text-sm text-red-500">{errors.age}</p>
          )}
        </div>

        {/* Address */}
        <div className="mb-5">
          <label className="mb-2 block text-sm font-medium text-muted-text">
            Address
          </label>
          <input
            name="address"
            placeholder="Address"
            value={user.address}
            onChange={handleChange}
            className="w-full rounded-xl border border-app-border bg-app-bg px-3.5 py-2.5 text-sm text-app-text focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
          />
          {touched.address && errors.address && (
            <p className="mt-1 text-sm text-red-500">{errors.address}</p>
          )}
        </div>

        {/* Phone Number */}
        <div className="mb-5">
          <label className="mb-2 block text-sm font-medium text-muted-text">
            Phone Number
          </label>
          <input
            name="phone"
            type="tel"
            placeholder="01XXXXXXXXX"
            maxLength={11}
            value={user.phone}
            onChange={handleChange}
            className="w-full rounded-xl border border-app-border bg-app-bg px-3.5 py-2.5 text-sm text-app-text focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
          />
          {touched.phone && errors.phone && (
            <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
          )}
        </div>

        {/* Password */}
        <div className="mb-5">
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

        {/* Confirm Password */}
        <div className="mb-6">
          <label className="mb-2 block text-sm font-medium text-muted-text">
            Confirm Password
          </label>
          <div className="relative">
            <input
              id="confirm-password-input"
              name="confirmPassword"
              type={hiddenPass ? "password" : "text"}
              placeholder="Confirm Password"
              value={user.confirmPass}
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
          {touched.confirmPass && errors.confirmPass && (
            <p className="mt-1 text-sm text-red-500">{errors.confirmPass}</p>
          )}
        </div>

        {/* General Form Error */}
        {errors.submit && (
          <p className="mb-4 text-sm font-medium text-red-500">{errors.submit}</p>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          className="cursor-pointer h-11 w-full rounded-xl bg-success font-medium text-white transition hover:opacity-90 active:scale-95"
        >
          Submit
        </button>
      </form>
    </div>
  );
}