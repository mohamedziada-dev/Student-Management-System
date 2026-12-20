import { useNavigate } from "react-router-dom";
import courses from "../data/Courses";
import toast from "react-hot-toast";

export default function Courses() {
  const navigate = useNavigate();

  function CheckedEnroll() {
    const isLogedin = localStorage.getItem("token");

    if (isLogedin) {
      toast.success("Enrolled successfully");
    } else {
      toast.error("Must be logged in");
      return navigate("/login");
    }
  }

  return (
    <div className="mx-auto my-8 max-w-6xl px-4">
      {/* عنوان الصفحة */}
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-app-text transition-colors">
        Available Courses
      </h1>

      {/* شبكة الكروت */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((c) => (
          <div
            key={c.id}
            className="flex flex-col rounded-2xl border transition-all duration-300 bg-card-bg border-app-border text-app-text shadow-md hover:-translate-y-1 hover:shadow-xl p-6"
          >
            {/* أيقونة الكورس */}
            <div className="mb-4 text-4xl">{c.icon}</div>

            {/* عنوان ووصف الكورس */}
            <h3 className="text-xl font-bold text-app-text">
              {c.title}
            </h3>
            <p className="mt-2 text-sm text-muted-text flex-1">
              {c.desc}
            </p>

            {/* الـ Badges (Level & Hours) */}
            <div className="mt-5 flex gap-2 text-xs font-semibold">
              <span className="rounded-full px-3 py-1 bg-brand/10 text-brand border border-brand/20">
                {c.level}
              </span>
              <span className="rounded-full px-3 py-1 bg-app-bg text-muted-text border border-app-border">
                {c.hours} hrs
              </span>
            </div>

            {/* زر التسجيل */}
            <button
              onClick={CheckedEnroll}
              className="mt-6 w-full cursor-pointer rounded-lg bg-brand hover:bg-brand-hover py-2.5 text-center text-sm font-medium text-white shadow-sm active:scale-[0.98] transition-all"
            >
              Enroll
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}