"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export interface ProfileFormData {
  fullName: string;
  phone: string;
  bio: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  avatarUrl?: string;
}

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");
  return { supabase, user };
}

export async function updateProfile(data: ProfileFormData) {
  try {
    const { supabase, user } = await requireUser();

    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: data.fullName || null,
        phone: data.phone || null,
        bio: data.bio || null,
        address: data.address || null,
        city: data.city || null,
        state: data.state || null,
        zip: data.zip || null,
        country: data.country || "US",
        ...(data.avatarUrl !== undefined && { avatar_url: data.avatarUrl || null }),
      })
      .eq("id", user.id);

    if (error) return { error: error.message };

    revalidatePath("/profile");
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to update profile" };
  }
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/");
}

export async function updateAvatarUrl(avatarUrl: string) {
  try {
    const { supabase, user } = await requireUser();

    const { error } = await supabase
      .from("profiles")
      .update({ avatar_url: avatarUrl })
      .eq("id", user.id);

    if (error) return { error: error.message };

    revalidatePath("/profile");
    return { success: true };
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to update avatar" };
  }
}
