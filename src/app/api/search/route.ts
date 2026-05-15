import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Candidate from "@/models/Candidate";
import Job from "@/models/Job";

export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const searchParams = req.nextUrl.searchParams;
    const q = searchParams.get("q") || "";

    const candidates = await Candidate.find({
      $or: [
        { name: { $regex: q, $options: "i" } },
        { email: { $regex: q, $options: "i" } },
        { location: { $regex: q, $options: "i" } },
        { role: { $regex: q, $options: "i" } },
      ],
    }).limit(10);

    const jobs = await Job.find({
      $or: [
        { title: { $regex: q, $options: "i" } },
        { company: { $regex: q, $options: "i" } },
        { location: { $regex: q, $options: "i" } },
        { department: { $regex: q, $options: "i" } },
      ],
    }).limit(10);

    return NextResponse.json({
      success: true,
      data: {
        candidates,
        jobs,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Search failed" },
      { status: 500 }
    );
  }
}
