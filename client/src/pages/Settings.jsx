import React, { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { PanelCard } from '../components/Cards';
import { PrimaryButton, SecondaryButton } from '../components/Buttons';

export default function Settings() {
  const { theme, toggleTheme } = useTheme();
  const [notifications, setNotifications] = useState({
  appointments: true,
  billing: true,
  laboratory: false,
  inventory: false,
});

const [language, setLanguage] = useState("English");
const [autoLogout, setAutoLogout] = useState("30 Minutes");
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
  <p className="mb-3 font-semibold">Notifications</p>

  <div className="space-y-3">

    <label className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={notifications.appointments}
        onChange={() =>
          setNotifications({
            ...notifications,
            appointments: !notifications.appointments,
          })
        }
      />
      Appointment Notifications
    </label>

    <label className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={notifications.billing}
        onChange={() =>
          setNotifications({
            ...notifications,
            billing: !notifications.billing,
          })
        }
      />
      Billing Notifications
    </label>

    <label className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={notifications.laboratory}
        onChange={() =>
          setNotifications({
            ...notifications,
            laboratory: !notifications.laboratory,
          })
        }
      />
      Laboratory Notifications
    </label>

    <label className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={notifications.inventory}
        onChange={() =>
          setNotifications({
            ...notifications,
            inventory: !notifications.inventory,
          })
        }
      />
      Inventory Alerts
    </label>

  </div>
</div>
<div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
  <p className="font-semibold">Language</p>

  <select
    value={language}
    onChange={(e) => setLanguage(e.target.value)}
    className="mt-3 w-full rounded-lg border p-2 text-black"
  >
    <option>English</option>
    <option>Kannada</option>
    <option>Hindi</option>
  </select>
</div>
<div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
  <p className="font-semibold">Auto Logout</p>

  <select
    value={autoLogout}
    onChange={(e) => setAutoLogout(e.target.value)}
    className="mt-3 w-full rounded-lg border p-2 text-black"
  >
    <option>15 Minutes</option>
    <option>30 Minutes</option>
    <option>1 Hour</option>
  </select>
</div>
          <div className="flex gap-3">
           <PrimaryButton
  onClick={() => alert("Preferences Saved Successfully")}
>
  Save Preferences
</PrimaryButton>

<SecondaryButton
  onClick={() => {
    setLanguage("English");
    setAutoLogout("30 Minutes");

    setNotifications({
      appointments: true,
      billing: true,
      laboratory: false,
      inventory: false,
    });
  }}
>
  Reset
</SecondaryButton>
          </div>
        </div>
      </PanelCard>
    </div>
  );
}
