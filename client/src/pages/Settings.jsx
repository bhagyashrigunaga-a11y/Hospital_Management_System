import React from "react";
import { useTheme } from "../context/ThemeContext";
import { PanelCard } from '../components/Cards';
import { PrimaryButton, SecondaryButton } from '../components/Buttons';

export default function Settings() {
  const { theme, toggleTheme } = useTheme();
  return (
    <div className="space-y-6">
      <PanelCard title="Preferences">
        <div className="space-y-4">
       <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
  <div className="flex items-center justify-between">
    <div>
      <p className="font-semibold">Theme</p>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Current Theme: <strong>{theme}</strong>
      </p>
    </div>

    <button
      onClick={toggleTheme}
      className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
    >
      {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </button>
  </div>
</div>
          <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
            <p className="font-semibold">Notifications</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Configure reminders and alerts for hospital tasks.</p>
          </div>
          <div className="flex gap-3">
            <PrimaryButton>Save Preferences</PrimaryButton>
            <SecondaryButton>Reset</SecondaryButton>
          </div>
        </div>
      </PanelCard>
    </div>
  );
}
