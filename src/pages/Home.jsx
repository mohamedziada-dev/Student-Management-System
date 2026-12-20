import { Link } from "react-router-dom";
import courses from "../data/Courses";

const stats = [
  { value: 10 + "+", label: "Students" },
  { value: courses.length, label: "Courses" },
  { value: "100%", label: "Fun" },
];

export default function Home() {
  return (
    <div className="min-h-screen transition-colors duration-300 bg-app-bg text-app-text">
      
      {/* Hero Section */}
      <section
        className="relative h-150 bg-cover bg-center text-white py-24 px-4 shadow-md"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(15, 23, 42, 0.75), rgba(15, 23, 42, 0.85)), url('https://media.elbalad.news/2024/10/large/342/8/759.jpg')`,
        }}
      >
        <div className="mx-auto max-w-5xl text-center relative z-10">
          <h1 className="text-4xl font-extrabold md:text-6xl tracking-tight text-white">
            Students Management System 
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-200">
            تعرّف على الطلاب، واستكشف الكورسات المتاحة، وابدأ رحلة التعلم الآن.
          </p>

          <div className="mt-28 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/courses"
              className="rounded-full border-2 border-white/80 px-12 py-3.5 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-white/10"
            >
              Courses
            </Link>
            <Link
              to="/students"
              className="rounded-full bg-white px-12 py-3.5 font-semibold text-slate-900 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-slate-100 hover:shadow-xl"
            >
              Students
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="mx-auto -mt-12 max-w-4xl px-4 relative z-20">
        <div className="grid grid-cols-3 divide-x divide-app-border rounded-2xl bg-card-bg p-6 text-center shadow-xl border border-app-border transition-colors duration-300">
          {stats.map((s) => (
            <div key={s.label} className="px-2">
              <p className="text-3xl font-bold text-brand">
                {s.value}
              </p>
              <p className="text-sm font-medium text-muted-text mt-1">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-8 flex items-end justify-between border-b border-app-border pb-4">
          <h2 className="text-2xl md:text-3xl font-bold text-app-text">
            Featured Courses
          </h2>
          <Link
            to="/courses"
            className="font-semibold text-brand hover:text-brand-hover transition"
          >
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.slice(0, 3).map((c) => (
            <div
              key={c.id}
              className="flex flex-col justify-between rounded-2xl border transition-all duration-300 bg-card-bg border-app-border text-app-text shadow-sm hover:-translate-y-1.5 hover:shadow-xl p-6"
            >
              <div>
                <div className="mb-4 text-4xl">{c.icon}</div>
                <h3 className="text-xl font-bold text-app-text">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm text-muted-text leading-relaxed">
                  {c.desc}
                </p>
              </div>

              <div className="mt-6 flex gap-2 text-xs font-semibold">
                <span className="rounded-full px-3 py-1 bg-brand/10 text-brand border border-brand/20">
                  {c.level}
                </span>
                <span className="rounded-full px-3 py-1 bg-app-bg text-muted-text border border-app-border">
                  {c.hours} hrs
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}