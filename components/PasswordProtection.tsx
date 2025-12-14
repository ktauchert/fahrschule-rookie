"use client";

import { useState, useEffect } from "react";

const PREVIEW_PASSWORD =
  process.env.NEXT_PUBLIC_PREVIEW_PASSWORD || "rookie2024";
const STORAGE_KEY = "preview_access_granted";

/**
 * PasswordProtection Component
 *
 * Schützt die Preview-Umgebung mit einem einfachen Passwort.
 * Das Passwort wird im localStorage gespeichert.
 */
export function PasswordProtection({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  // Sync with external system (localStorage) on mount
  useEffect(() => {
    const hasAccess = localStorage.getItem(STORAGE_KEY);
    const unlocked = hasAccess === "true";

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsUnlocked(unlocked);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLoading(false);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (password === PREVIEW_PASSWORD) {
      localStorage.setItem(STORAGE_KEY, "true");
      setIsUnlocked(true);
      setError("");
    } else {
      setError("No gains for you! Wrong code, bro. Try again! 💪");
      setPassword("");
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-600 via-green-700 to-red-800 flex items-center justify-center">
        <div className="animate-pulse text-white text-xl">
          Loading gains... 🎅💪
        </div>
      </div>
    );
  }

  // Wenn freigeschaltet, zeige die eigentliche Seite
  if (isUnlocked) {
    return <>{children}</>;
  }

  // Passwort-Eingabe
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 via-green-700 to-red-800 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 max-w-md w-full">
        <div className="text-center mb-8">
          <div className="inline-block bg-red-50 p-4 rounded-full mb-4">
            <div className="text-5xl">🎅💪</div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Santa&apos;s Muscle Palace
          </h1>
          <p className="text-gray-600">Ho Ho Ho Your Way to Gains! 🎄</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              🎄 Access Code
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all outline-none"
              placeholder="Enter the secret gains code..."
              autoFocus
              autoComplete="off"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-red-600 to-green-600 hover:from-red-700 hover:to-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-lg hover:shadow-xl"
          >
            🎁 Pump It Up! 🎅
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            Jingle bells, jingle weights, jingle all the whey! 🔔
            <br />
            Where protein meets presents. Est. North Pole 2025.
          </p>
        </div>
      </div>
    </div>
  );
}
