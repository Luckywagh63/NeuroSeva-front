'use client';

import { Brain, Zap, Mic, Camera } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function GamesPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center p-8">
      <div className="max-w-6xl w-full">
        <h1 className="text-4xl font-black text-center mb-4">
          Cognitive Games
        </h1>
        <p className="text-center text-gray-500 mb-12">
          Choose a test to assess different cognitive abilities
        </p>

        <div className="grid md:grid-cols-4 gap-8">
          {/* Stroop */}
          <GameCard
            icon={<Zap className="w-12 h-12 text-orange-500" />}
            title="Stroop Test"
            desc="Attention & processing speed"
            onClick={() => router.push('/games/stroop')}
          />

          {/* Memory */}
          <GameCard
            icon={<Brain className="w-12 h-12 text-pink-500" />}
            title="Memory Match"
            desc="Short-term memory & recall"
            onClick={() => router.push('/games/memory-match')}
          />

          {/* Speech */}
          <GameCard
            icon={<Mic className="w-12 h-12 text-purple-500" />}
            title="Speech Analysis"
            desc="Voice-based cognitive markers"
            onClick={() => router.push('/speech')}
          />

          {/* Face */}
          <GameCard
            icon={<Camera className="w-12 h-12 text-gray-700" />}
            title="Facial Analysis"
            desc="Facial expression assessment"
            onClick={() => router.push('/face')}
          />
        </div>
      </div>
    </div>
  );
}

/* ================= CARD ================= */

function GameCard({ icon, title, desc, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition text-left"
    >
      <div className="mb-6">{icon}</div>
      <h3 className="text-xl font-bold mb-1">{title}</h3>
      <p className="text-sm text-gray-500">{desc}</p>
    </button>
  );
}
