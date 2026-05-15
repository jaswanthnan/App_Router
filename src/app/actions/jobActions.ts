"use server";

import { connectDB } from "@/lib/mongodb";
import Job from "@/models/Job";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createJobAction(prevState: any, formData: FormData) {
  try {
    await connectDB();

    await Job.create({
      title: formData.get("title"),
      company: formData.get("company"),
      location: formData.get("location"),
      type: formData.get("type"),
      experience: formData.get("experience"),
      salary: formData.get("salary"),
      skills: formData.get("skills"),
    });

    revalidatePath("/jobs");
    return { success: true, message: "Job added successfully!" };
  } catch (error: any) {
    return { success: false, message: error.message || "Failed to create job." };
  }
}

export async function deleteJobAction(id: string) {
  try {
    await connectDB();
    await Job.findByIdAndDelete(id);
    revalidatePath("/jobs");
    return { success: true };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function bulkDeleteJobsAction(ids: string[]) {
  try {
    await connectDB();
    await Job.deleteMany({ _id: { $in: ids } });
    revalidatePath("/jobs");
    return { success: true };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function updateJobAction(id: string, prevState: any, formData: FormData) {
  try {
    await connectDB();

    await Job.findByIdAndUpdate(id, {
      title: formData.get("title"),
      company: formData.get("company"),
      location: formData.get("location"),
      type: formData.get("type"),
      experience: formData.get("experience"),
      salary: formData.get("salary"),
      skills: formData.get("skills"),
    });

    revalidatePath("/jobs");
  } catch (error: any) {
    return { success: false, message: error.message };
  }

  redirect("/jobs");
}
