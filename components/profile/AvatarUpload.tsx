"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Camera, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { updateAvatarUrl } from "@/app/profile/actions";
import { isValidImageUrl } from "@/lib/utils";

interface AvatarUploadProps {
  userId: string;
  avatarUrl: string | null;
  fullName: string | null;
  email: string;
  onUploaded: (url: string) => void;
}

function getInitials(fullName: string | null, email: string) {
  if (fullName?.trim()) {
    return fullName
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  }
  return email[0]?.toUpperCase() ?? "U";
}

export function AvatarUpload({
  userId,
  avatarUrl,
  fullName,
  email,
  onUploaded,
}: AvatarUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const displayUrl = preview ?? (isValidImageUrl(avatarUrl) ? avatarUrl : null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setError("Image must be under 2MB.");
      return;
    }

    setError(null);
    setUploading(true);
    setPreview(URL.createObjectURL(file));

    const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
    const path = `${userId}/avatar.${ext}`;
    const supabase = createClient();

    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(path, file, { upsert: true, contentType: file.type });

    if (uploadError) {
      setError(uploadError.message);
      setUploading(false);
      setPreview(null);
      return;
    }

    const { data: urlData } = supabase.storage.from("avatars").getPublicUrl(path);
    const publicUrl = `${urlData.publicUrl}?t=${Date.now()}`;

    const result = await updateAvatarUrl(publicUrl);
    setUploading(false);

    if (result.error) {
      setError(result.error);
      setPreview(null);
      return;
    }

    onUploaded(publicUrl);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-accent-1/40 bg-glass-bg shadow-[0_0_30px_rgba(124,110,255,0.2)]"
        >
          {displayUrl ? (
            <Image
              src={displayUrl}
              alt="Profile"
              fill
              className="object-cover"
              sizes="112px"
              unoptimized={displayUrl.startsWith("blob:")}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-accent-1/20">
              <span className="font-[family-name:var(--font-cormorant)] text-3xl text-accent-1">
                {getInitials(fullName, email)}
              </span>
            </div>
          )}

          {uploading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <Loader2 className="h-6 w-6 animate-spin text-white" />
            </div>
          )}
        </motion.div>

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="absolute -right-1 -bottom-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-glass-border bg-accent-1 text-white transition-transform hover:scale-110 disabled:opacity-50"
          aria-label="Change profile photo"
        >
          <Camera className="h-4 w-4" />
        </button>

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="hidden"
          onChange={handleFile}
        />
      </div>

      <p className="text-xs text-text-muted">JPG, PNG or WebP · Max 2MB</p>
      {error && <p className="text-xs text-accent-3">{error}</p>}
    </div>
  );
}
