import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";

const apiBase = "https://us-central1-goalguessr.cloudfunctions.net";
// Turn on later after Auth is wired (predict requires a user token)
const ENABLE_PREDICT = false;

export default function SwipeDeck() {
  const [matches, setMatches] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  async function loadMatches(dateParam = "") {
    setLoading(true);
    setErr("");
    try {
      const url = `${apiBase}/todayMatches${dateParam ? `?date=${dateParam}` : ""}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setMatches(data.matches || []);
    } catch (e) {
      console.error("Failed to load matches", e);
      setErr(String(e?.message || e));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMatches(); // today by default
  }, []);

  const top = matches[0];
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useTransform(x, [-300, 300], [-20, 20]);

  async function recordChoice(choice) {
    if (!top) return;

    if (ENABLE_PREDICT) {
      try {
        await fetch(`${apiBase}/predict`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ matchId: top.id, choice }),
        });
      } catch {
        /* ignore until Auth is wired */
      }
    }

    setHistory((h) => [{ matchId: top.id, choice, time: Date.now() }, ...h]);
    setMatches((m) => m.slice(1));
  }

  function loadSample() {
    setMatches([
      { id: "1", home: "FC Barcelona", away: "Real Madrid", competition: "LaLiga", kickoff: new Date().toISOString() },
      { id: "2", home: "Man City", away: "Liverpool", competition: "Premier League", kickoff: new Date().toISOString() },
      { id: "3", home: "Bayern", away: "Dortmund", competition: "Bundesliga", kickoff: new Date().toISOString() },
    ]);
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <h2 className="text-xl font-bold mb-4">SwipeBet — Predict Today</h2>

      <div className="flex gap-2 mb-4">
        <button onClick={() => loadMatches()} className="px-3 py-1 bg-blue-100 rounded">Reload Today</button>
        <button onClick={loadSample} className="px-3 py-1 bg-gray-100 rounded">Load Sample Data</button>
      </div>

      {loading && <p>Loading matches...</p>}
      {err && <p className="text-red-500">{err}</p>}

      <div className="relative h-[520px]">
        {matches.length === 0 && !loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white rounded-2xl shadow p-6">
            <p className="mb-4 text-gray-700">No matches available.</p>
          </div>
        )}

        {matches.slice(0, 3).reverse().map((m, i) => {
          const isTop = i === 2;
          return (
            <motion.div
              key={m.id}
              style={isTop ? { x, y, rotate } : {}}
              drag={isTop ? "x" : false}
              dragConstraints={{ top: 0, bottom: 0, left: 0, right: 0 }}
              dragElastic={0.3}
              onDragEnd={(e, info) => {
                if (!isTop) return;
                const offset = info.offset.x;
                if (offset > 120) recordChoice("HOME");
                else if (offset < -120) recordChoice("AWAY");
                else if (Math.abs(info.offset.y) > 120) recordChoice("DRAW");
              }}
              className="absolute inset-0 m-4 rounded-2xl bg-white shadow-lg p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="text-sm text-gray-500">{m.competition}</div>
                  <div className="text-xs text-gray-400">{new Date(m.kickoff).toLocaleString()}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-center">
                    <div className="text-lg font-semibold">{m.home}</div>
                    <div className="text-sm text-gray-500">Home</div>
                  </div>
                  <div className="text-center text-gray-400">vs</div>
                  <div className="text-center">
                    <div className="text-lg font-semibold">{m.away}</div>
                    <div className="text-sm text-gray-500">Away</div>
                  </div>
                </div>
                <div className="mt-4 text-sm text-gray-600">Swipe right = Home, left = Away, vertical = Draw</div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <button onClick={() => recordChoice("AWAY")} className="px-3 py-2 bg-red-50 border border-red-200 rounded">Away</button>
                  <button onClick={() => recordChoice("DRAW")} className="px-3 py-2 bg-yellow-50 border border-yellow-200 rounded">Draw</button>
                  <button onClick={() => recordChoice("HOME")} className="px-3 py-2 bg-green-50 border border-green-200 rounded">Home</button>
                </div>
                <div className="text-xs text-gray-400">Predictions: {history.length}</div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
