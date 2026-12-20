import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { api } from "../api/instance";

const initialForm = {
  firstName: "",
  lastName: "",
  username: "",
  email: "",
  phone: "",
  age: "",
  gender: "",
  state: "",
  city: "",
  image: "https://dummyjson.com/icon/emilys/128",
};

const getFieldError = (name, value) => {
  const v = String(value ?? "").trim();

  if (name === "firstName") {
    if (!v) return "First name is required";
    if (v.length < 2 || v.length > 25)
      return "First name must be between 2 and 25 characters";
  }

  if (name === "lastName") {
    if (!v) return "Last name is required";
    if (v.length < 2 || v.length > 25)
      return "Last name must be between 2 and 25 characters";
  }

  if (name === "username") {
    if (!v) return "Username is required";
    if (v.length < 3 || v.length > 25)
      return "Username must be between 3 and 25 characters";
  }

  if (name === "email") {
    if (!v) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
      return "Please enter a valid email address (e.g., user@domain.com)";
  }

  if (name === "phone") {
    if (!v) return "Phone number is required";
    if (!/^\d{11}$/.test(v)) return "Phone number must be exactly 11 digits";
  }

  if (name === "age") {
    if (!v) return "Age is required";
    if (Number(v) < 15 || Number(v) > 80)
      return "Age must be between 15 and 80";
  }

  if (name === "gender" && !v) return "Gender is required";
  if (name === "state" && !v) return "State is required";
  if (name === "city" && !v) return "City is required";

  return "";
};

export default function AddStudent() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: getFieldError(name, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const keys = Object.keys(form);
    const newErrors = Object.fromEntries(
      keys.map((key) => [key, getFieldError(key, form[key])])
    );
    setErrors(newErrors);
    setTouched(Object.fromEntries(keys.map((key) => [key, true])));

    if (Object.values(newErrors).some(Boolean)) {
      return toast.error("Please fill in all fields correctly");
    }

    try {
      setSubmitting(true);
      await api.post("/users/add", {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        username: form.username.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        age: Number(form.age),
        gender: form.gender,
        image: form.image.trim(),
        address: {
          state: form.state.trim(),
          city: form.city.trim(),
        },
      });
      toast.success("Student added successfully!");
      navigate("/students", { replace: true });
    } catch (err) {
      toast.error("Something went wrong, please try again");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (name) =>
    `w-full rounded-xl border bg-app-bg px-3.5 py-2.5 text-sm text-app-text focus:outline-none focus:ring-1 ${
      touched[name] && errors[name]
        ? "border-red-500 focus:border-red-500 focus:ring-red-500"
        : "border-app-border focus:border-brand focus:ring-brand"
    }`;

  const renderField = (name, label, placeholder, extra = {}) => (
    <div className="mb-5">
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-muted-text"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        placeholder={placeholder}
        value={form[name]}
        onChange={handleChange}
        className={inputClass(name)}
        {...extra}
      />
      {touched[name] && errors[name] && (
        <p className="mt-1 text-sm text-red-500">{errors[name]}</p>
      )}
    </div>
  );

  return (
    <div className="mx-auto my-10 max-w-2xl rounded-3xl border border-app-border bg-card-bg p-8 text-app-text shadow-md transition-colors duration-300">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-3xl font-bold">Add Student</h2>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="h-10 cursor-pointer rounded-xl border border-app-border bg-app-bg px-5 font-medium text-app-text transition hover:bg-app-border active:scale-95"
        >
          Back
        </button>
      </div>

      <hr className="my-6 border-app-border" />

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 gap-x-5 md:grid-cols-2">
          {renderField("firstName", "First Name", "First name")}
          {renderField("lastName", "Last Name", "Last name")}
          {renderField("username", "Username", "Username")}
          {renderField("email", "Email", "Email address", { type: "email" })}
          {renderField("phone", "Phone Number", "01XXXXXXXXX", {
            type: "tel",
            maxLength: 11,
          })}
          {renderField("age", "Age", "Age", { type: "number" })}

          {/* Gender Select */}
          <div className="mb-5">
            <label
              htmlFor="gender"
              className="mb-2 block text-sm font-medium text-muted-text"
            >
              Gender
            </label>
            <select
              id="gender"
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className={inputClass("gender")}
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
            {touched.gender && errors.gender && (
              <p className="mt-1 text-sm text-red-500">{errors.gender}</p>
            )}
          </div>

          {renderField("image", "Image URL", "https://...")}
        </div>

        <h3 className="mb-4 mt-2 text-sm font-semibold uppercase tracking-wider text-muted-text">
          Address
        </h3>

        <div className="grid grid-cols-1 gap-x-5 md:grid-cols-2">
          {renderField("state", "State", "State")}
          {renderField("city", "City", "City")}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mt-2 h-11 w-full cursor-pointer rounded-xl bg-success font-medium text-white transition hover:opacity-90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Adding..." : "Add Student"}
        </button>
      </form>
    </div>
  );
}