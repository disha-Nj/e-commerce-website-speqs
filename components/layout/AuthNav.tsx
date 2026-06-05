"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { User, Shield } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { User as SupabaseUser } from "@supabase/supabase-js";

export function AuthNav() {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();

    const loadProfile = async (userId: string) => {
      const { data } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", userId)
        .single();
      setRole(data?.role ?? "user");
    };

    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      if (data.user) loadProfile(data.user.id);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) loadProfile(session.user.id);
      else setRole(null);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (!user) {
    return (
      <Link
        href="/login"
        className="flex items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-text-primary"
      >
        <User className="h-4 w-4" />
        <span className="hidden sm:inline">Login</span>
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <Link
        href="/profile"
        className="flex items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-accent-2"
      >
        <User className="h-4 w-4" />
        <span className="hidden sm:inline">Profile</span>
      </Link>
      {role === "admin" && (
        <Link
          href="/admin"
          className="flex items-center gap-1.5 text-sm text-accent-1 transition-colors hover:text-accent-2"
        >
          <Shield className="h-4 w-4" />
          <span className="hidden sm:inline">Admin</span>
        </Link>
      )}
    </div>
  );
}
