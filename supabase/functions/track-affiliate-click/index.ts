import { createClient } from "npm:@supabase/supabase-js@2.120.0";

const PROJECT_URL = "https://olvxgccgrvimvxalgkpk.supabase.co";
const PUBLISHABLE_KEY = "sb_publishable_X8P6EoDqyPwKJVwhJ63RUQ_TUHDcUZU";
const ALLOWED_ORIGINS = new Set([
  "https://sathsaramihaga.github.io",
]);

const corsHeaders = (origin: string | null) => ({
  "Access-Control-Allow-Origin": origin && ALLOWED_ORIGINS.has(origin) ? origin : "https://sathsaramihaga.github.io",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
});

function jsonResponse(body: Record<string, unknown>, status: number, origin: string | null) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(origin), "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

async function sha256(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function getServiceKey(): string | null {
  const direct = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (direct) return direct;
  const secretKeys = Deno.env.get("SUPABASE_SECRET_KEYS");
  if (!secretKeys) return null;
  try {
    const parsed = JSON.parse(secretKeys);
    return parsed.default || parsed.service_role || null;
  } catch {
    return null;
  }
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders(origin) });
  }
  if (req.method !== "POST") return jsonResponse({ error: "Method not allowed" }, 405, origin);
  if (!origin || !ALLOWED_ORIGINS.has(origin)) return jsonResponse({ error: "Origin not allowed" }, 403, origin);
  if (req.headers.get("apikey") !== PUBLISHABLE_KEY) return jsonResponse({ error: "Invalid API key" }, 401, origin);

  let payload: { product_id?: unknown; store?: unknown };
  try {
    payload = await req.json();
  } catch {
    return jsonResponse({ error: "Invalid JSON" }, 400, origin);
  }

  const productId = typeof payload.product_id === "string" ? payload.product_id.trim() : "";
  const store = typeof payload.store === "string" ? payload.store.trim().slice(0, 80) : "";
  if (!productId || productId.length > 180) return jsonResponse({ error: "Invalid product" }, 400, origin);

  const serviceKey = getServiceKey();
  if (!serviceKey) {
    console.error("Supabase service key is not configured for track-affiliate-click");
    return jsonResponse({ error: "Click tracking is temporarily unavailable" }, 503, origin);
  }

  const client = createClient(PROJECT_URL, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data: product, error: productError } = await client
    .from("products")
    .select("id,store")
    .eq("id", productId)
    .eq("is_active", true)
    .maybeSingle();

  if (productError || !product) return jsonResponse({ error: "Product not found" }, 404, origin);

  const forwardedFor = req.headers.get("x-forwarded-for") || "";
  const ip = forwardedFor.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  const userAgent = (req.headers.get("user-agent") || "").slice(0, 180);
  const day = new Date().toISOString().slice(0, 10);
  const visitorHash = await sha256(day + ":" + ip + ":" + userAgent);

  const since = new Date(Date.now() - 60_000).toISOString();
  const { count, error: countError } = await client
    .from("affiliate_click_events")
    .select("id", { count: "exact", head: true })
    .eq("visitor_hash", visitorHash)
    .gte("created_at", since);

  if (countError) {
    console.error("Click rate-limit lookup failed:", countError.message);
    return jsonResponse({ error: "Click tracking is temporarily unavailable" }, 503, origin);
  }
  if ((count || 0) >= 20) return jsonResponse({ error: "Too many clicks. Please try again shortly." }, 429, origin);

  const { error: insertError } = await client.from("affiliate_click_events").insert({
    product_id: productId,
    store: store || product.store || "",
    visitor_hash: visitorHash,
  });
  if (insertError) {
    console.error("Click event insert failed:", insertError.message);
    return jsonResponse({ error: "Could not record click" }, 500, origin);
  }

  const { data: totalClicks, error: incrementError } = await client.rpc("increment_product_clicks", {
    p_product_id: productId,
  });
  if (incrementError || totalClicks === null) {
    console.error("Product click counter update failed:", incrementError?.message || "product inactive");
    return jsonResponse({ error: "Could not update click total" }, 500, origin);
  }

  return jsonResponse({ success: true, clicks: totalClicks }, 200, origin);
});
