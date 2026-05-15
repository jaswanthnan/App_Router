import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Candidate from "@/models/Candidate";

export async function POST(request: Request) {
  try {
    await connectDB();
    const { ids } = await request.json();
    if (!Array.isArray(ids)) return NextResponse.json({ error: "Invalid array of IDs" }, { status: 400 });
    
    await Candidate.deleteMany({ _id: { $in: ids } });
    return NextResponse.json({ message: "Deleted successfully" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
