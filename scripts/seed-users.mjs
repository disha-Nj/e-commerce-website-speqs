import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { createClient } from "@supabase/supabase-js";

const __dirname = dirname(fileURLToPath(import.meta.url));

function loadEnv() {
  const envPath = join(__dirname, "..", ".env.local");
  const content = readFileSync(envPath, "utf-8");
  const env = {};
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    env[trimmed.slice(0, eq).trim()] = trimmed.slice(eq + 1).trim();
  }
  return env;
}

const USERS = [
  { email: "admin@gmail.com", password: "123456", role: "admin" },
  { email: "user@gmail.com", password: "123456", role: "user" },
];

async function seedUser(supabase, { email, password, role }) {
  const { data: existing } = await supabase.auth.admin.listUsers();
  const found = existing?.users?.find((u) => u.email === email);

  let userId;

  if (found) {
    console.log(`User already exists: ${email} — updating password & role`);
    const { data, error } = await supabase.auth.admin.updateUserById(found.id, {
      password,
      email_confirm: true,
    });
    if (error) throw new Error(`Update ${email}: ${error.message}`);
    userId = data.user.id;
  } else {
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });
    if (error) throw new Error(`Create ${email}: ${error.message}`);
    userId = data.user.id;
    console.log(`Created user: ${email}`);
  }

  const { error: profileError } = await supabase.from("profiles").upsert(
    { id: userId, email, role },
    { onConflict: "id" }
  );

  if (profileError) {
    console.warn(`Profile upsert warning for ${email}: ${profileError.message}`);
  } else {
    console.log(`Profile set: ${email} → role "${role}"`);
  }
}

async function main() {
  const env = loadEnv();
  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
    process.exit(1);
  }

  const supabase = createClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  for (const user of USERS) {
    await seedUser(supabase, user);
  }

  console.log("\nDone! Test accounts:");
  console.log("  Admin → admin@gmail.com / 123456");
  console.log("  User  → user@gmail.com / 123456");
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
