import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Candidate from "@/models/Candidate";

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();

    const candidate = await Candidate.findById(params.id);

    if (!candidate) {
      return NextResponse.json(
        { success: false, message: "Candidate not found" },
        { status: 404 }
      );
    }

    const summary = `
${candidate.name} is a candidate for ${candidate.role} from ${candidate.location}.
Skills: ${candidate.skills?.join(", ") || "None listed"}.
Experience: ${candidate.experience} years.
Current status: ${candidate.status}.
    `.trim();

    candidate.aiSummary = summary;
    await candidate.save();

    return NextResponse.json({
      success: true,
      message: "AI summary generated successfully",
      data: candidate,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to generate summary" },
      { status: 500 }
    );
  }
}
