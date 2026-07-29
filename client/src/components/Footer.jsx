import React from "react";

export default function Footer() {
  return (
    <footer className="mt-8 border-t border-slate-200 bg-white px-6 py-4 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
      <div className="flex flex-col items-center justify-between gap-2 md:flex-row">

        <p>
          © {new Date().getFullYear()} Hospital Management System
        </p>

        <p>
          Healthcare Management Platform
        </p>

        <p className="text-xs">
          Version 1.0
        </p>

      </div>
    </footer>
  );
}