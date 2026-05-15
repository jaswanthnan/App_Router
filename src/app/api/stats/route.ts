import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Candidate from "@/models/Candidate";
import Job from "@/models/Job";

export async function GET() {
  try {
    await connectDB();

    const totalCandidates = await Candidate.countDocuments();
    const totalJobs = await Job.countDocuments();
    const selectedCandidates = await Candidate.countDocuments({
      status: "Selected",
    });
    const activeJobs = await Job.countDocuments({
      status: "ACTIVE",
    });

    return NextResponse.json({
      success: true,
      data: {
        totalCandidates,
        totalJobs,
        selectedCandidates,
        activeJobs,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch stats" },
      { status: 500 }
    );
  }
}
