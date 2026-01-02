import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import CognitiveTest from "@/models/CognitiveTest";

export async function POST(req) {
  try {
    await connectDB();

    const { uid } = await req.json();
    console.log("📥 FETCH TESTS UID:", uid);

    const tests = await CognitiveTest.find({ uid })
      .sort({ createdAt: -1 })
      .lean();

    console.log("📦 TEST COUNT:", tests.length);

    return NextResponse.json({
      success: true,
      tests,
    });
  } catch (err) {
    console.error("❌ FETCH ERROR:", err);
    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}
