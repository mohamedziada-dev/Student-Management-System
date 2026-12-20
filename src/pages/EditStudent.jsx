import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { api } from "../api/instance";
import useLoadData from "../hooks/useLoadData";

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
    if (!/^[\d\s()+\-.x]{7,25}$/i.test(v))
      return "Please enter a valid phone number";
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

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data: student,
    loading,
    error,
  } = useLoadData(`https://dummyjson.com/users/${id}`);

  const [form, setForm] = useState(null);
  const [initialForm, setInitialForm] = useState(null);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!student?.id) return;

    const values = {
      firstName: student.firstName || "",
      lastName: student.lastName || "",
      username: student.username || "",
      email: student.email || "",
      phone: student.phone || "",
      age: student.age || "",
      gender: student.gender || "",
      state: student.address?.state || "",
      city: student.address?.city || "",
      image: student.image || "",
    };
    setForm(values);
    setInitialForm(values);
  }, [student]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: getFieldError(name, value) }));
  };

  const hasChanges =
    form && initialForm && JSON.stringify(form) !== JSON.stringify(initialForm);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    Object.keys(form).forEach((key) => {
      newErrors[key] = getFieldError(key, form[key]);
    });

    setErrors(newErrors);
    setTouched(Object.fromEntries(Object.keys(form).map((key) => [key, true])));

    if (Object.values(newErrors).some(Boolean)) {
      toast.error("Please fix the highlighted fields");
      return;
    }

    const payload = {
      ...student,
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      username: form.username.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      age: Number(form.age),
      gender: form.gender,
      image: form.image.trim(),
      address: {
        ...student.address,
        state: form.state.trim(),
        city: form.city.trim(),
      },
    };

    try {
      setSubmitting(true);
      await api.patch(`/users/${id}`, payload);
      toast.success("Student updated successfully!");
      navigate("/students", { replace: true });
    } catch (err) {
      console.error(err);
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

  if (loading) {
    return (
      <div className="my-16 text-center font-medium text-muted-text">
        Loading...
      </div>
    );
  }

  if (error || !student?.id) {
    return (
      <div className="mx-auto my-16 text-center">
        <h2 className="text-2xl font-bold text-red-500">Student not found!</h2>
        <Link
          to="/students"
          className="mt-4 inline-block font-medium text-brand underline"
        >
          Back to Students
        </Link>
      </div>
    );
  }

  if (!form) return null;

  return (
    <div className="mx-auto my-10 max-w-2xl rounded-3xl border border-app-border bg-card-bg p-8 text-app-text shadow-md transition-colors duration-300">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-3xl font-bold">Edit Student</h2>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="h-10 cursor-pointer rounded-xl border border-app-border bg-app-bg px-5 font-medium text-app-text transition hover:bg-app-border active:scale-95"
        >
          Back
        </button>
      </div>

      {/* Student summary */}
      <div className="flex items-center gap-4 rounded-2xl border border-app-border bg-app-bg p-4">
        <img
          src={form.image || student.image}
          alt={`${initialForm.firstName} ${initialForm.lastName}`}
          className="h-24 w-24 rounded-xl object-cover shadow-sm"
        />
        <div>
          <span className="text-sm font-semibold text-brand">
            ID: #{student.id}
          </span>
          <p className="text-lg font-semibold capitalize">
            {initialForm.firstName} {initialForm.lastName}
          </p>
        </div>
      </div>

      <hr className="my-6 border-app-border" />

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 gap-x-5 md:grid-cols-2">
          {renderField("firstName", "First Name", "First name")}
          {renderField("lastName", "Last Name", "Last name")}
          {renderField("username", "Username", "Username")}
          {renderField("email", "Email", "Email address", { type: "email" })}
          {renderField("phone", "Phone Number", "Phone number", {
            type: "tel",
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

        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/students"
            className="flex h-11 flex-1 items-center justify-center rounded-xl border border-app-border bg-app-bg font-medium text-app-text transition hover:bg-app-border active:scale-95"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={submitting || !hasChanges}
            className="h-11 flex-1 cursor-pointer rounded-xl bg-success font-medium text-white transition hover:opacity-90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}