import mongoose from "mongoose";

const CognitiveTestSchema = new mongoose.Schema(
  {
    // 🔑 Firebase UID (NOT required yet to avoid crash)
    uid: {
      type: String,
      index: true,
    },

    game: {
      type: String,
      enum: ["memory-match", "stroop-test"],
      required: true,
    },

    difficulty: String,

    /* ===== Memory Match ===== */
    score: Number,
    moves: Number,
    timeTaken: Number,
    totalPairs: Number,

    /* ===== Stroop Test ===== */
    correctAnswers: Number,
    wrongAnswers: Number,
    accuracy: Number,
    avgReactionTime: Number,
    duration: Number,

    completedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.models.CognitiveTest ||
  mongoose.model("CognitiveTest", CognitiveTestSchema);
