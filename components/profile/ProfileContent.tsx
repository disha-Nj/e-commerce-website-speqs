"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Pencil,
  Save,
  X,
  Package,
  Mail,
  Calendar,
  LogOut,
  User,
  ShoppingBag,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import type { UserProfile } from "@/lib/profile-service";
import type { AdminOrder } from "@/lib/admin-service";
import type { ProfileFormData } from "@/app/profile/actions";
import { updateProfile, signOut } from "@/app/profile/actions";
import { formatPrice, formatDate, cn } from "@/lib/utils";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassInput } from "@/components/ui/GlassInput";
import { GlassButton } from "@/components/ui/GlassButton";
import { AvatarUpload } from "./AvatarUpload";

type ProfileTab = "overview" | "purchases";

interface ProfileContentProps {
  profile: UserProfile;
  orders: AdminOrder[];
  joinedDate: string;
}

function profileToForm(profile: UserProfile): ProfileFormData {
  return {
    fullName: profile.fullName ?? "",
    phone: profile.phone ?? "",
    bio: profile.bio ?? "",
    address: profile.address ?? "",
    city: profile.city ?? "",
    state: profile.state ?? "",
    zip: profile.zip ?? "",
    country: profile.country ?? "US",
  };
}

export function ProfileContent({ profile: initialProfile, orders, joinedDate }: ProfileContentProps) {
  const [profile, setProfile] = useState(initialProfile);
  const [activeTab, setActiveTab] = useState<ProfileTab>("overview");
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<ProfileFormData>(profileToForm(initialProfile));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  const update = (key: keyof ProfileFormData, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    setSuccess(false);
    const result = await updateProfile(form);
    setSaving(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    setProfile((prev) => ({
      ...prev,
      fullName: form.fullName || null,
      phone: form.phone || null,
      bio: form.bio || null,
      address: form.address || null,
      city: form.city || null,
      state: form.state || null,
      zip: form.zip || null,
      country: form.country || "US",
    }));
    setEditing(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const handleCancel = () => {
    setForm(profileToForm(profile));
    setEditing(false);
    setError(null);
  };

  const handleSignOut = async () => {
    await signOut();
    window.location.href = "/";
  };

  const totalSpent = orders
    .filter((o) => o.status === "paid")
    .reduce((sum, o) => sum + o.total, 0);

  const tabs: { id: ProfileTab; label: string; icon: typeof User }[] = [
    { id: "overview", label: "Overview", icon: User },
    { id: "purchases", label: "Purchase History", icon: ShoppingBag },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-[family-name:var(--font-cormorant)] text-4xl text-text-primary">
            My Profile
          </h1>
          <p className="mt-1 text-sm text-text-muted">Manage your account and orders</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {!editing && activeTab === "overview" && (
            <GlassButton type="button" variant="primary" onClick={() => setEditing(true)}>
              <Pencil className="h-4 w-4" />
              Edit Profile
            </GlassButton>
          )}
          {editing && (
            <>
              <GlassButton type="button" variant="ghost" onClick={handleCancel}>
                <X className="h-4 w-4" />
                Cancel
              </GlassButton>
              <GlassButton type="button" variant="primary" onClick={handleSave} disabled={saving}>
                <Save className="h-4 w-4" />
                {saving ? "Saving…" : "Save"}
              </GlassButton>
            </>
          )}
          <GlassButton type="button" variant="ghost" onClick={handleSignOut}>
            <LogOut className="h-4 w-4" />
            Log Out
          </GlassButton>
        </div>
      </div>

      {success && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-accent-2/30 bg-accent-2/10 px-4 py-2 text-sm text-accent-2"
        >
          Profile updated successfully.
        </motion.p>
      )}
      {error && (
        <p className="rounded-lg border border-accent-3/30 bg-accent-3/10 px-4 py-2 text-sm text-accent-3">
          {error}
        </p>
      )}

      <div className="flex gap-2 border-b border-glass-border pb-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setEditing(false); }}
              className={cn(
                "relative flex cursor-pointer items-center gap-2 px-4 py-2.5 text-sm transition-colors",
                activeTab === tab.id ? "text-text-primary" : "text-text-muted hover:text-text-primary"
              )}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="profile-tab"
                  className="absolute inset-x-0 -bottom-px h-0.5 bg-accent-1"
                />
              )}
              <Icon className="h-4 w-4" />
              {tab.label}
              {tab.id === "purchases" && orders.length > 0 && (
                <span className="rounded-full bg-accent-1/20 px-1.5 text-xs text-accent-1">
                  {orders.length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {activeTab === "overview" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <GlassCard className="flex flex-col items-center p-8 lg:col-span-1">
            <AvatarUpload
              userId={profile.id}
              avatarUrl={profile.avatarUrl}
              fullName={profile.fullName}
              email={profile.email}
              onUploaded={(url) => setProfile((p) => ({ ...p, avatarUrl: url }))}
            />
            <h2 className="mt-4 text-center font-[family-name:var(--font-cormorant)] text-2xl text-text-primary">
              {profile.fullName || "SPEQS Member"}
            </h2>
            <p className="text-sm text-text-muted">{profile.email}</p>
            <span
              className={cn(
                "mt-2 rounded-full border px-3 py-0.5 text-xs capitalize",
                profile.role === "admin"
                  ? "border-accent-1/30 bg-accent-1/20 text-accent-1"
                  : "border-glass-border text-text-muted"
              )}
            >
              {profile.role}
            </span>

            <div className="mt-6 w-full space-y-3 border-t border-glass-border pt-6 text-sm">
              <div className="flex items-center gap-2 text-text-muted">
                <Mail className="h-4 w-4 shrink-0" />
                <span className="truncate">{profile.email}</span>
              </div>
              <div className="flex items-center gap-2 text-text-muted">
                <Calendar className="h-4 w-4 shrink-0" />
                <span>Joined {joinedDate}</span>
              </div>
              <div className="flex items-center gap-2 text-text-muted">
                <Package className="h-4 w-4 shrink-0" />
                <span>{orders.length} orders · {formatPrice(totalSpent)} spent</span>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="space-y-5 p-8 lg:col-span-2">
            <h3 className="font-[family-name:var(--font-cormorant)] text-xl text-text-primary">
              Personal Details
            </h3>
            {editing ? (
              <>
                <GlassInput label="Full Name" value={form.fullName} onChange={(e) => update("fullName", e.target.value)} placeholder="Jane Doe" />
                <GlassInput label="Phone" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+1 (555) 000-0000" />
                <div>
                  <label className="mb-2 block text-sm text-text-muted">Bio</label>
                  <textarea
                    value={form.bio}
                    onChange={(e) => update("bio", e.target.value)}
                    rows={3}
                    className="glass w-full resize-none rounded-xl border-glass-border bg-glass-bg px-4 py-3 text-text-primary placeholder:text-text-muted/50 focus:border-accent-1/50 focus:outline-none"
                  />
                </div>
                <GlassInput label="Address" value={form.address} onChange={(e) => update("address", e.target.value)} />
                <div className="grid gap-4 sm:grid-cols-3">
                  <GlassInput label="City" value={form.city} onChange={(e) => update("city", e.target.value)} />
                  <GlassInput label="State" value={form.state} onChange={(e) => update("state", e.target.value)} />
                  <GlassInput label="ZIP" value={form.zip} onChange={(e) => update("zip", e.target.value)} />
                </div>
                <GlassInput label="Country" value={form.country} onChange={(e) => update("country", e.target.value)} />
              </>
            ) : (
              <dl className="grid gap-4 sm:grid-cols-2">
                {[
                  { label: "Full Name", value: profile.fullName },
                  { label: "Phone", value: profile.phone },
                  { label: "Bio", value: profile.bio, full: true },
                  { label: "Address", value: profile.address, full: true },
                  { label: "City", value: profile.city },
                  { label: "State", value: profile.state },
                  { label: "ZIP", value: profile.zip },
                  { label: "Country", value: profile.country },
                ].map((field) => (
                  <div key={field.label} className={field.full ? "sm:col-span-2" : ""}>
                    <dt className="text-xs tracking-wider text-text-muted uppercase">{field.label}</dt>
                    <dd className="mt-1 text-sm text-text-primary">{field.value || "—"}</dd>
                  </div>
                ))}
              </dl>
            )}
          </GlassCard>
        </div>
      )}

      {activeTab === "purchases" && (
        <GlassCard className="p-8">
          <h3 className="mb-2 font-[family-name:var(--font-cormorant)] text-xl text-text-primary">
            Purchase History
          </h3>
          <p className="mb-6 text-sm text-text-muted">
            {orders.length} order{orders.length !== 1 ? "s" : ""} · {formatPrice(totalSpent)} total spent
          </p>

          {orders.length === 0 ? (
            <div className="py-12 text-center">
              <ShoppingBag className="mx-auto mb-4 h-12 w-12 text-text-muted" />
              <p className="text-text-muted">No purchases yet.</p>
              <GlassButton type="button" variant="primary" className="mt-4" onClick={() => (window.location.href = "/shop")}>
                Browse Frames
              </GlassButton>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => {
                const isExpanded = expandedOrder === order.id;
                return (
                  <div key={order.id} className="rounded-xl border border-glass-border overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                      className="flex w-full cursor-pointer flex-wrap items-center justify-between gap-4 p-4 text-left hover:bg-glass-hover"
                    >
                      <div>
                        <p className="font-[family-name:var(--font-space-mono)] text-sm text-text-primary">
                          {order.invoiceNumber}
                        </p>
                        <p className="text-xs text-text-muted">
                          {formatDate(order.createdAt)} · {order.items.length} item(s)
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <p className="font-[family-name:var(--font-space-mono)] text-accent-1">
                            {formatPrice(order.total)}
                          </p>
                          <span className={cn("text-xs capitalize", order.status === "paid" ? "text-accent-2" : "text-accent-3")}>
                            {order.status}
                          </span>
                        </div>
                        {isExpanded ? <ChevronUp className="h-4 w-4 text-text-muted" /> : <ChevronDown className="h-4 w-4 text-text-muted" />}
                      </div>
                    </button>
                    {isExpanded && (
                      <div className="border-t border-glass-border bg-glass-bg/30 px-4 py-3">
                        <ul className="space-y-2">
                          {order.items.map((item) => (
                            <li key={item.id} className="flex justify-between text-sm">
                              <span className="text-text-muted">
                                {item.productName} × {item.quantity}
                                {item.color && (
                                  <span
                                    className="ml-2 inline-block h-2.5 w-2.5 rounded-full border border-glass-border align-middle"
                                    style={{ backgroundColor: item.color }}
                                  />
                                )}
                              </span>
                              <span className="font-[family-name:var(--font-space-mono)] text-text-primary">
                                {formatPrice(item.unitPrice * item.quantity)}
                              </span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-3 flex justify-between border-t border-glass-border pt-3 text-xs text-text-muted">
                          <span>Subtotal {formatPrice(order.subtotal)} · Shipping {order.shipping === 0 ? "Free" : formatPrice(order.shipping)}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </GlassCard>
      )}
    </div>
  );
}
