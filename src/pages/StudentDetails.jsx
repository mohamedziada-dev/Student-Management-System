import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { api } from "../api/instance";

export default function StudentDetails() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/users/${id}`)
      .then((res) => {
        setStudent(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="text-center my-16 text-muted-text font-medium">
        Loading...
      </div>
    );
  }

  if (!student) {
    return (
      <div className="mx-auto my-16 text-center">
        <h2 className="text-2xl font-bold text-red-500">Student not found!</h2>
        <Link
          to="/students"
          className="mt-4 inline-block text-brand underline font-medium"
        >
          Back to Students
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto my-10 max-w-5xl px-4">
      <div className="flex flex-col md:flex-row items-center gap-8 rounded-2xl border transition-colors duration-300 bg-card-bg border-app-border text-app-text p-6 shadow-lg">
        {/* Profile Image */}
        <div className="w-full md:w-1/3">
          <img
            src={student.image}
            alt={`${student.firstName} ${student.lastName}`}
            className="h-72 w-full rounded-xl object-cover shadow-sm bg-app-bg"
          />
        </div>

        {/* Student Info */}
        <div className="flex w-full md:w-2/3 flex-col justify-center">
          <span className="text-sm font-semibold text-brand">
            ID: #{student.id}
          </span>
          <h1 className="mt-2 text-3xl font-bold capitalize text-app-text">
            {student.firstName} {student.lastName}
          </h1>
          <p className="mt-1 text-lg font-medium text-muted-text">
            Username: {student.username}
          </p>

          <div className="mt-4 space-y-2 border-t border-app-border pt-4 text-muted-text">
            <p>
              <strong className="text-app-text">Email:</strong> {student.email}
            </p>
            <p>
              <strong className="text-app-text">Phone:</strong> {student.phone}
            </p>
            <p>
              <strong className="text-app-text">Age:</strong> {student.age}
            </p>
            <p className="capitalize">
              <strong className="text-app-text">Gender:</strong> {student.gender}
            </p>
            <p>
              <strong className="text-app-text">State:</strong>{" "}
              {student.address?.state}
            </p>
            <p>
              <strong className="text-app-text">City:</strong>{" "}
              {student.address?.city}
            </p>
          </div>

          <div className="mt-6">
            <Link
              to="/students"
              className="inline-block rounded-lg bg-app-bg px-5 py-2.5 text-sm font-medium border border-app-border text-app-text transition hover:bg-app-border active:scale-95"
            >
              ← Back
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}