import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import CognitiveTest from "@/models/CognitiveTest";

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();
    console.log("📥 STORE TEST:", body);

    const { uid, game } = body;
    if (!uid || !game) {
      return NextResponse.json(
        { success: false, error: "UID or game missing" },
        { status: 400 }
      );
    }

    const test = await CognitiveTest.create(body);

    console.log("✅ TEST SAVED:", test._id.toString());

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("❌ STORE ERROR:", err);
    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}
