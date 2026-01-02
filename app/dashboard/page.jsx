"use client";

import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import {
  Brain,
  Activity,
  Timer,
  BarChart3,
  LogOut,
} from "lucide-react";

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  /* ================= AUTH ================= */

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (!u) {
        window.location.href = "/login";
      } else {
        setUser(u);
        fetchTests(u.uid);
      }
    });

    return () => unsub();
  }, []);

  /* ================= FETCH DATA ================= */

  async function fetchTests(uid) {
    setLoading(true);

    try {
      const res = await fetch("/api/get-tests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uid }),
      });

      const data = await res.json();

      if (data.success) {
        setTests(data.tests || []);
      } else {
        setTests([]);
      }
    } catch (err) {
      console.error("FETCH ERROR:", err);
      setTests([]);
    } finally {
      setLoading(false);
    }
  }

  /* ================= CALCULATIONS ================= */

  const memoryTests = tests.filter(t => t.game === "memory-match");
  const stroopTests = tests.filter(t => t.game === "stroop-test");

  const latestMemory = memoryTests[0];
  const latestStroop = stroopTests[0];

  const avgReaction =
    stroopTests.length > 0
      ? (
          stroopTests.reduce(
            (a, b) => a + (b.avgReactionTime || 0),
            0
          ) / stroopTests.length
        ).toFixed(2)
      : "—";

  /* ================= UI ================= */

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading dashboard…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 p-6">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-gray-600">
              Welcome, {user?.displayName || user?.email}
            </p>
          </div>

          <button
            onClick={() => signOut(auth)}
            className="flex items-center gap-2 bg-red-100 text-red-600 px-4 py-2 rounded-xl"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <StatCard icon={<Brain />} title="Total Tests" value={tests.length} />
          <StatCard
            icon={<Activity />}
            title="Memory Score"
            value={latestMemory?.score ?? "—"}
          />
          <StatCard
            icon={<BarChart3 />}
            title="Stroop Accuracy"
            value={latestStroop ? `${latestStroop.accuracy}%` : "—"}
          />
          <StatCard
            icon={<Timer />}
            title="Avg Reaction (s)"
            value={avgReaction}
          />
        </div>

        {/* HISTORY */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-bold mb-4">Test History</h2>

          {tests.length === 0 ? (
            <p className="text-gray-500">
              No game data found yet. Play a game to see results here.
            </p>
          ) : (
            <div className="space-y-3">
              {tests.map((t) => (
                <div
                  key={t._id}
                  className="border rounded-xl p-4 flex justify-between"
                >
                  <div>
                    <p className="font-semibold capitalize">
                      {t.game.replace("-", " ")}
                    </p>
                    <p className="text-sm text-gray-500">
                      {new Date(t.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <div className="text-right text-sm">
                    {t.game === "memory-match" && (
                      <p>Score: <b>{t.score}</b></p>
                    )}
                    {t.game === "stroop-test" && (
                      <p>Accuracy: <b>{t.accuracy}%</b></p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

/* ================= COMPONENT ================= */

function StatCard({ icon, title, value }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow flex items-center gap-4">
      <div className="p-3 bg-teal-100 rounded-xl text-teal-600">
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-xl font-bold">{value}</p>
      </div>
    </div>
  );
}
