"use server";

import { connectDB } from "@/lib/mongodb";
import Candidate from "@/models/Candidate";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createCandidateAction(prevState: any, formData: FormData) {
  try {
    await connectDB();
    const skillsString = formData.get("skills") as string;

    await Candidate.create({
      name: formData.get("name"),
      role: formData.get("role"),
      skills: skillsString ? skillsString.split(",").map(s => s.trim()) : [],
      experience: Number(formData.get("experience")),
      location: formData.get("location"),
      status: formData.get("status") || "Applied",
    });

    revalidatePath("/candidates");
  } catch (error: any) {
    return { success: false, message: error.message || "Failed to create candidate." };
  }

  // Redirect must be called outside try/catch
  redirect("/candidates");
}

export async function deleteCandidateAction(id: string) {
  try {
    await connectDB();
    await Candidate.findByIdAndDelete(id);
    revalidatePath("/candidates");
    return { success: true };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function bulkDeleteCandidatesAction(ids: string[]) {
  try {
    await connectDB();
    await Candidate.deleteMany({ _id: { $in: ids } });
    revalidatePath("/candidates");
    return { success: true };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function updateCandidateAction(id: string, prevState: any, formData: FormData) {
  try {
    await connectDB();
    const skillsString = formData.get("skills") as string;

    await Candidate.findByIdAndUpdate(id, {
      name: formData.get("name"),
      role: formData.get("role"),
      skills: skillsString ? skillsString.split(",").map(s => s.trim()) : [],
      experience: Number(formData.get("experience")),
      location: formData.get("location"),
      status: formData.get("status"),
    });

    revalidatePath("/candidates");
    revalidatePath(`/candidates/${id}`);
  } catch (error: any) {
    return { success: false, message: error.message };
  }

  redirect("/candidates");
}
