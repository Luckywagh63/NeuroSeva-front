'use client';

import { useState, useRef, useEffect } from 'react';
import { Brain, Award } from 'lucide-react';
import { auth } from "@/lib/firebase"; // ✅ ADD THIS

export default function StroopTestPage() {
  const [gameState, setGameState] = useState('setup');

  // setup
  const [difficulty, setDifficulty] = useState('medium');
  const [gameTime, setGameTime] = useState(60);

  // game
  const [currentWord, setCurrentWord] = useState('');
  const [currentColor, setCurrentColor] = useState('');
  const [roundStartTime, setRoundStartTime] = useState(null);

  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState(0);
  const [reactionTimes, setReactionTimes] = useState([]);
  const [timeLeft, setTimeLeft] = useState(60);

  const timerRef = useRef(null);

  /* ================= DATA ================= */

  const colors = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];
  const words = ['RED', 'BLUE', 'GREEN', 'YELLOW', 'PURPLE', 'ORANGE'];

  const colorStyles = {
    red: 'text-red-600',
    blue: 'text-blue-600',
    green: 'text-green-600',
    yellow: 'text-yellow-500',
    purple: 'text-purple-600',
    orange: 'text-orange-500',
  };

  const difficultyConfig = {
    easy: { label: 'Easy', time: 90 },
    medium: { label: 'Medium', time: 60 },
    hard: { label: 'Hard', time: 45 },
    expert: { label: 'Expert', time: 30 },
  };

  /* ================= LOGIC ================= */

  const generateNewRound = () => {
    setCurrentWord(words[Math.floor(Math.random() * words.length)]);
    setCurrentColor(colors[Math.floor(Math.random() * colors.length)]);
    setRoundStartTime(Date.now());
  };

  /* ================= SAVE RESULT ================= */

  useEffect(() => {
    if (gameState === 'finished') {
      const totalAttempts = correctAnswers + wrongAnswers;

      const accuracy =
        totalAttempts > 0
          ? Number(((correctAnswers / totalAttempts) * 100).toFixed(1))
          : 0;

      const avgReaction =
        reactionTimes.length > 0
          ? Number(
              (
                reactionTimes.reduce((a, b) => a + b, 0) /
                reactionTimes.length
              ).toFixed(2)
            )
          : 0;

      const user = auth.currentUser;
      console.log("🧠 SAVING STROOP FOR UID:", user?.uid);

      if (user) {
        fetch('/api/store-test', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            uid: user.uid,              // ✅ REQUIRED
            game: 'stroop-test',
            difficulty,
            correctAnswers,
            wrongAnswers,
            accuracy,
            avgReactionTime: avgReaction,
            duration: difficultyConfig[difficulty].time,
          }),
        });
      }
    }
  }, [gameState]);
  /* ======================================== */

  /* ================= SETUP ================= */

  if (gameState === 'setup') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-teal-50 p-6">
        <div className="bg-white rounded-3xl shadow-xl p-10 max-w-xl w-full">
          <div className="text-center mb-8">
            <Brain className="w-12 h-12 mx-auto text-teal-600" />
            <h1 className="text-3xl font-bold mt-3">Stroop Test</h1>
            <p className="text-gray-500 mt-2">
              Select the <b>COLOR</b> of the word
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            {Object.entries(difficultyConfig).map(([key, lvl]) => (
              <button
                key={key}
                onClick={() => {
                  setDifficulty(key);
                  setGameTime(lvl.time);
                }}
                className={`p-4 rounded-xl border ${
                  difficulty === key
                    ? 'border-teal-500 bg-teal-50'
                    : 'border-gray-200'
                }`}
              >
                <div className="font-bold">{lvl.label}</div>
                <div className="text-xs text-gray-400">{lvl.time}s</div>
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              setGameState('playing');
              setCorrectAnswers(0);
              setWrongAnswers(0);
              setReactionTimes([]);
              setTimeLeft(gameTime);
              generateNewRound();

              timerRef.current = setInterval(() => {
                setTimeLeft(t => {
                  if (t <= 1) {
                    clearInterval(timerRef.current);
                    setGameState('finished');
                    return 0;
                  }
                  return t - 1;
                });
              }, 1000);
            }}
            className="w-full bg-gradient-to-r from-teal-500 to-blue-600 text-white py-4 rounded-xl font-bold"
          >
            Start Test
          </button>
        </div>
      </div>
    );
  }

  /* ================= PLAYING ================= */

  if (gameState === 'playing') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-teal-50 p-6">
        <div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-xl w-full">
          <div className="flex justify-between text-sm text-gray-500 mb-4">
            <span>Time: {timeLeft}s</span>
            <span>✔ {correctAnswers}</span>
            <span>✖ {wrongAnswers}</span>
          </div>

          <div className={`text-7xl font-black mb-8 ${colorStyles[currentColor]}`}>
            {currentWord}
          </div>

          <div className="grid grid-cols-3 gap-4">
            {colors.map(color => (
              <button
                key={color}
                onClick={() => {
                  const reaction = (Date.now() - roundStartTime) / 1000;
                  setReactionTimes(r => [...r, reaction]);

                  color === currentColor
                    ? setCorrectAnswers(v => v + 1)
                    : setWrongAnswers(v => v + 1);

                  generateNewRound();
                }}
                className="py-4 rounded-xl font-bold bg-gray-100 hover:bg-gray-200"
              >
                {color.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ================= FINISHED ================= */

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-teal-50 p-6">
      <div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-xl w-full">
        <Award className="w-14 h-14 mx-auto text-teal-600" />
        <h2 className="text-3xl font-bold mt-4">Test Completed</h2>

        <button
          onClick={() => setGameState('setup')}
          className="mt-6 bg-teal-600 text-white px-6 py-3 rounded-xl font-bold"
        >
          Restart Test
        </button>
      </div>
    </div>
  );
}
