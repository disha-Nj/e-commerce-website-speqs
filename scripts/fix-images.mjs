import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { createClient } from "@supabase/supabase-js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const BROKEN = "https://images.unsplash.com/photo-1622519407650-3df9883f76e5?w=800&q=80";
const REPLACEMENT = "https://images.unsplash.com/photo-1572635196233-39b4b1ff4e8c?w=800&q=80";

function loadEnv() {
  const content = readFileSync(join(__dirname, "..", ".env.local"), "utf-8");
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

async function main() {
  const env = loadEnv();
  const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);

  const { data: products, error } = await supabase.from("products").select("id, images");
  if (error) throw new Error(error.message);

  let updated = 0;
  for (const product of products ?? []) {
    if (!product.images?.some((img) => img.includes("1622519407650"))) continue;
    const newImages = product.images.map((img) =>
      img.includes("1622519407650") ? REPLACEMENT : img
    );
    const { error: updateError } = await supabase
      .from("products")
      .update({ images: newImages })
      .eq("id", product.id);
    if (updateError) console.warn(`Failed ${product.id}:`, updateError.message);
    else updated++;
  }

  console.log(`Updated ${updated} product(s) in Supabase.`);
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
