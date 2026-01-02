"use client";
import { useState, useEffect } from "react";
import { Brain, Trophy, RefreshCw } from "lucide-react";
import { auth } from "@/lib/firebase";

export default function MemoryMatchGame() {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [difficulty, setDifficulty] = useState(4);

  // 🔐 Firebase user (IMPORTANT)
  const [firebaseUser, setFirebaseUser] = useState(null);

  const symbols = ["🎯", "🧠", "⚡", "💎", "🌟", "🎨", "🚀", "🎪"];

  /* ================= AUTH LISTENER ================= */
  useEffect(() => {
    const unsub = auth.onAuthStateChanged((user) => {
      if (!user) {
        window.location.href = "/login";
      } else {
        setFirebaseUser(user);
      }
    });
    return () => unsub();
  }, []);
  /* ================================================= */

  useEffect(() => {
    initializeGame();
  }, [difficulty]);

  useEffect(() => {
    let interval;
    if (!gameOver && cards.length > 0) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameOver, cards]);

  const initializeGame = () => {
    const totalCards = difficulty * difficulty;
    const pairs = totalCards / 2;
    const selectedSymbols = symbols.slice(0, pairs);
    const cardPairs = [...selectedSymbols, ...selectedSymbols];

    const shuffled = cardPairs.sort(() => Math.random() - 0.5);

    setCards(shuffled.map((symbol, index) => ({ id: index, symbol })));
    setFlipped([]);
    setMatched([]);
    setScore(0);
    setMoves(0);
    setTime(0);
    setGameOver(false);
  };

  const handleCardClick = (cardId) => {
    if (
      flipped.length === 2 ||
      flipped.includes(cardId) ||
      matched.includes(cardId)
    )
      return;

    const newFlipped = [...flipped, cardId];
    setFlipped(newFlipped);
    setMoves((prev) => prev + 1);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      const card1 = cards.find((c) => c.id === first);
      const card2 = cards.find((c) => c.id === second);

      if (card1.symbol === card2.symbol) {
        setMatched((prev) => [...prev, first, second]);
        setScore((prev) => prev + 10);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  };

  /* ================= SAVE RESULT TO MONGODB ================= */
  useEffect(() => {
    if (
      matched.length === cards.length &&
      cards.length > 0 &&
      firebaseUser
    ) {
      setGameOver(true);

      const finalScore =
        score + Math.max(0, 100 - moves) + Math.max(0, 100 - time);

      setScore(finalScore);

      console.log("✅ SAVING MEMORY MATCH FOR UID:", firebaseUser.uid);

      fetch("/api/store-test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          uid: firebaseUser.uid,
          game: "memory-match",
          difficulty: `${difficulty}x${difficulty}`,
          score: finalScore,
          moves,
          timeTaken: time,
          totalPairs: matched.length / 2,
        }),
      });
    }
  }, [matched, firebaseUser]);
  /* ========================================================= */

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 p-4">
      <div className="max-w-4xl mx-auto py-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Brain className="w-10 h-10 text-teal-600" />
            <h1 className="text-4xl font-bold text-gray-900">
              Memory Match
            </h1>
          </div>
          <p className="text-gray-600">
            Test your short-term memory recall
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <Stat title="Score" value={score} color="text-teal-600" />
          <Stat title="Moves" value={moves} color="text-blue-600" />
          <Stat title="Time" value={formatTime(time)} color="text-purple-600" />
          <Stat
            title="Pairs"
            value={matched.length / 2}
            color="text-orange-600"
          />
        </div>

        {/* Game Board */}
        <div
          className="grid gap-3 mb-6 mx-auto"
          style={{
            gridTemplateColumns: `repeat(${difficulty}, 1fr)`,
            maxWidth: `${difficulty * 100}px`,
          }}
        >
          {cards.map((card) => {
            const isFlipped = flipped.includes(card.id);
            const isMatched = matched.includes(card.id);

            return (
              <button
                key={card.id}
                onClick={() => handleCardClick(card.id)}
                disabled={isFlipped || isMatched || gameOver}
                className={`aspect-square rounded-xl font-bold text-4xl transition-all
                  ${
                    isFlipped || isMatched
                      ? "bg-gradient-to-br from-teal-400 to-blue-500 text-white scale-105"
                      : "bg-white hover:bg-gray-50 text-gray-400"
                  }
                  ${isMatched ? "opacity-50" : ""}
                `}
              >
                {isFlipped || isMatched ? card.symbol : "?"}
              </button>
            );
          })}
        </div>

        {/* Game Over */}
        {gameOver && (
          <div className="bg-gradient-to-r from-teal-500 to-blue-600 rounded-2xl p-8 text-white text-center shadow-xl mb-6">
            <Trophy className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-2">
              Congratulations!
            </h2>
            <div className="text-4xl font-bold mb-6">{score}</div>
            <button
              onClick={initializeGame}
              className="bg-white text-teal-600 rounded-xl px-8 py-3 font-bold flex items-center gap-2 mx-auto"
            >
              <RefreshCw className="w-5 h-5" />
              Play Again
            </button>
          </div>
        )}

        {/* Controls */}
        <div className="flex justify-center gap-4">
          <select
            value={difficulty}
            onChange={(e) =>
              setDifficulty(parseInt(e.target.value))
            }
            disabled={!gameOver && cards.length > 0}
            className="px-4 py-2 border-2 rounded-xl"
          >
            <option value={4}>Easy (4x4)</option>
            <option value={6}>Medium (6x6)</option>
            <option value={8}>Hard (8x8)</option>
          </select>

          <button
            onClick={initializeGame}
            className="px-6 py-2 bg-gray-100 rounded-xl flex items-center gap-2"
          >
            <RefreshCw className="w-5 h-5" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

/* Small stat component */
function Stat({ title, value, color }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-md text-center">
      <div className={`text-2xl font-bold ${color}`}>
        {value}
      </div>
      <div className="text-sm text-gray-600">{title}</div>
    </div>
  );
}
