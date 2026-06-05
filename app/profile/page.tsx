import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { fetchUserProfile, fetchUserOrders } from "@/lib/profile-service";
import { formatDate } from "@/lib/utils";
import { ProfileContent } from "@/components/profile/ProfileContent";

export const metadata = {
  title: "My Profile — SPEQS",
  description: "View and edit your SPEQS profile",
};

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login?redirect=/profile");

  let profile = await fetchUserProfile(user.id);

  if (!profile) {
    const { data: created } = await supabase
      .from("profiles")
      .upsert({
        id: user.id,
        email: user.email,
        role: user.email === process.env.ADMIN_EMAIL ? "admin" : "user",
      })
      .select()
      .single();

    if (created) {
      profile = {
        id: created.id,
        email: created.email ?? user.email ?? "",
        role: created.role,
        fullName: created.full_name,
        phone: created.phone,
        bio: created.bio,
        avatarUrl: created.avatar_url,
        address: created.address,
        city: created.city,
        state: created.state,
        zip: created.zip,
        country: created.country,
        createdAt: created.created_at,
        updatedAt: created.updated_at,
      };
    } else {
      redirect("/login?redirect=/profile");
    }
  }

  const orders = await fetchUserOrders(user.id);

  return (
    <div className="px-6 py-12">
      <ProfileContent
        profile={profile}
        orders={orders}
        joinedDate={formatDate(profile.createdAt)}
      />
    </div>
  );
}
