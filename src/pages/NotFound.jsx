import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center px-4">
      <h1 className="text-8xl font-extrabold text-brand">404</h1>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-app-text">
        Page Not Found
      </h2>
      <p className="mt-2 text-muted-text">
        عذراً، الصفحة التي تبحث عنها غير موجودة.
      </p>
      <button
        onClick={()=>navigate(-1)}
        className="mt-6 cursor-pointer w-1/5 rounded-xl bg-brand hover:bg-brand-hover px-6 py-3 font-medium text-white transition active:scale-95"
      >
        Back 
      </button>
    </div>
  );
}