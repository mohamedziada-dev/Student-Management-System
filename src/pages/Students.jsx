import { Link, useNavigate } from "react-router-dom";
import useLoadData from "../hooks/useLoadData";
import { useEffect, useState } from "react";
import { api } from "../api/instance";
import DeleteModel from "../components/DeleteModel";
import { useStudents } from "../context/StudentsContext";

export default function Students() {
  const {
    data: axoisStudents,
    loading,
    error,
  } = useLoadData("https://dummyjson.com/users");

  const { students, setStudents } = useStudents([]);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const usersList = axoisStudents?.users || axoisStudents;
    if (Array.isArray(usersList)) {
      setStudents(usersList);
    }
  }, [axoisStudents, setStudents]);

  const handleOpenDeleteModal = (student) => {
    setStudentToDelete(student);
  };

  const confirmDelete = async () => {
    if (!studentToDelete) return;

    setIsDeleting(true);
    try {
      await api.delete(`/users/${studentToDelete.id}`);

      setStudents((prev) =>
        prev.filter((item) => item.id !== studentToDelete.id)
      );
      setStudentToDelete(null);
    } catch (err) {
      console.error("Failed to delete student:", err);
    } finally {
      setIsDeleting(false);
    }
  };

  if (error) {
    return (
      <p className="text-center mt-10 text-red-500 my-12 font-medium">
        {error}
      </p>
    );
  }

  return (
    <div className="mx-auto my-8 max-w-7xl px-4">
      <div className="flex flex-row items-center justify-between">
        <h2 className="text-3xl my-5 font-bold tracking-tight text-app-text">
          Students List :
        </h2>
        <div className="flex gap-4 flex-row">
          <Link
            to={"/add-student"}
            className="cursor-pointer h-10 flex items-center rounded-lg bg-success px-4 py-1.5 text-2xs font-medium text-white shadow-sm transition-all hover:opacity-90 active:scale-[0.98]"
          >
            Add student
          </Link>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="cursor-pointer h-11 px-6 rounded-xl border-3 border-app-border bg-app-bg font-medium text-app-text transition hover:bg-app-border active:scale-95"
          >
            Back
          </button>
        </div>
      </div>
      <hr className="border-app-border mb-10" />

      {loading ? (
        <div className="overflow-hidden rounded-2xl border border-app-border bg-card-bg shadow-md animate-pulse">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="flex items-center gap-4 border-b border-app-border px-4 py-4 last:border-b-0"
            >
              <div className="h-4 w-8 rounded bg-app-border"></div>
              <div className="h-4 w-1/5 rounded bg-app-border"></div>
              <div className="h-4 w-1/5 rounded bg-app-border"></div>
              <div className="h-4 flex-1 rounded bg-app-border"></div>
              <div className="h-8 w-20 rounded-lg bg-app-border"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="overflow-hidden rounded border border-app-border bg-card-bg shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full min-w-3xl text-left text-sm text-app-text">
              <thead className="bg-blue-700 text-base font-semibold tracking-wider text-white">
                <tr className="divide-x divide-app-border/60">
                  <th className="px-4 py-3">Number</th>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Username</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Address</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-app-border">
                {students.map((s, index) => (
                  <tr
                    key={s.id}
                    className="divide-x divide-app-border/60 transition-colors hover:bg-app-bg"
                  >
                    <td className="px-4 py-3 font-medium text-muted-text">
                      {index + 1}
                    </td>
                    <td className="px-4 py-3 font-medium text-muted-text">
                      {s.id}
                    </td>
                    <td className="px-4 py-3 font-semibold capitalize">
                      {s.firstName} {s.lastName}
                    </td>
                    <td className="px-4 py-3 text-muted-text">{s.username}</td>
                    <td className="px-4 py-3 text-muted-text">{s.email}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-muted-text">
                      {s.phone}
                    </td>
                    <td className="px-4 py-3 capitalize text-muted-text">
                      {s.address?.city}, {s.address?.state}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-evenly gap-3">
                        <Link
                          to={`/students/${s.id}`}
                          className="inline-flex items-center justify-center rounded-lg bg-brand px-4 py-1.5 text-xs font-medium text-white shadow-sm transition-all hover:bg-brand-hover active:scale-[0.98]"
                        >
                          Details
                        </Link>
                        <Link
                          to={`/students/${s.id}/edit`}
                          className="inline-flex items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/10 px-6 py-1.5 text-xs font-medium text-amber-600 transition-all hover:bg-amber-500 hover:text-white active:scale-[0.98] dark:text-amber-400 dark:hover:text-white"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleOpenDeleteModal(s)}
                          className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-danger px-4 py-1.5 text-xs font-medium text-white shadow-sm transition-all hover:bg-danger-hover active:scale-[0.98]"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteModel
        isOpen={Boolean(studentToDelete)}
        studentName={
          studentToDelete
            ? `${studentToDelete.firstName} ${studentToDelete.lastName}`
            : ""
        }
        onClose={() => setStudentToDelete(null)}
        onConfirm={confirmDelete}
        isLoading={isDeleting}
      />
    </div>
  );
}