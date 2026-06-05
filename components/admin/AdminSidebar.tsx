"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  Users,
  Receipt,
  LogOut,
  ChevronLeft,
} from "lucide-react";
import { signOut } from "@/app/admin/actions";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: Package },
  { id: "users", label: "Users", icon: Users },
  { id: "billing", label: "Billing", icon: Receipt },
] as const;

export type AdminTab = (typeof tabs)[number]["id"];

interface AdminSidebarProps {
  userEmail: string;
  collapsed?: boolean;
  onToggle?: () => void;
}

export function AdminSidebar({ userEmail, collapsed, onToggle }: AdminSidebarProps) {
  const searchParams = useSearchParams();
  const activeTab = (searchParams.get("tab") as AdminTab) || "dashboard";

  const handleSignOut = async () => {
    await signOut();
    window.location.href = "/";
  };

  return (
    <aside
      className={cn(
        "glass flex h-full flex-col border-r border-glass-border transition-all duration-300",
        collapsed ? "w-[72px]" : "w-64"
      )}
    >
      <div className="flex items-center justify-between border-b border-glass-border p-4">
        {!collapsed && (
          <Link
            href="/"
            className="font-[family-name:var(--font-cormorant)] text-xl italic text-text-primary"
          >
            SPEQS
          </Link>
        )}
        <button
          onClick={onToggle}
          className="cursor-pointer rounded-lg p-1.5 text-text-muted transition-colors hover:bg-glass-hover hover:text-text-primary"
          aria-label="Toggle sidebar"
        >
          <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
        </button>
      </div>

      {!collapsed && (
        <p className="px-4 pt-3 text-xs text-text-muted truncate">{userEmail}</p>
      )}

      <nav className="flex-1 space-y-1 p-3">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <Link
              key={tab.id}
              href={`/admin?tab=${tab.id}`}
              className={cn(
                "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                isActive
                  ? "text-text-primary"
                  : "text-text-muted hover:bg-glass-hover hover:text-text-primary"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="admin-nav-active"
                  className="absolute inset-0 rounded-xl border border-accent-1/30 bg-accent-1/10"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <Icon className="relative h-4 w-4 shrink-0" />
              {!collapsed && <span className="relative">{tab.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-glass-border p-3">
        <button
          onClick={handleSignOut}
          className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-text-muted transition-colors hover:bg-accent-3/10 hover:text-accent-3"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </aside>
  );
}
