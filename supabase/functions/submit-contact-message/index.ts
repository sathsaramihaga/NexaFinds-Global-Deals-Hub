import { createClient } from "npm:@supabase/supabase-js@2.120.0";

const PROJECT_URL = "https://olvxgccgrvimvxalgkpk.supabase.co";
const PUBLISHABLE_KEY = "sb_publishable_X8P6EoDqyPwKJVwhJ63RUQ_TUHDcUZU";
const ALLOWED_ORIGINS = new Set(["https://sathsaramihaga.github.io"]);
const ALLOWED_TYPES = new Set([
  "Book Ad Banner / Sponsored Placement",
  "Submit Amazon / Brand Product Deal",
  "General Shopper Question",
  "Partnership / Affiliate Network",
]);

const corsHeaders = (origin: string | null) => ({
  "Access-Control-Allow-Origin": origin && ALLOWED_ORIGINS.has(origin) ? origin : "https://sathsaramihaga.github.io",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
});

function respond(body: Record<string, unknown>, status: number, origin: string | null) {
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
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders(origin) });
  if (req.method !== "POST") return respond({ error: "Method not allowed" }, 405, origin);
  if (!origin || !ALLOWED_ORIGINS.has(origin)) return respond({ error: "Origin not allowed" }, 403, origin);
  if (req.headers.get("apikey") !== PUBLISHABLE_KEY) return respond({ error: "Invalid API key" }, 401, origin);

  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return respond({ error: "Invalid JSON" }, 400, origin);
  }

  // Quietly discard automated honeypot submissions.
  if (typeof payload.website === "string" && payload.website.trim()) {
    return respond({ success: true }, 200, origin);
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const inquiryType = typeof payload.inquiry_type === "string" ? payload.inquiry_type : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  if (name.length < 2 || name.length > 80) return respond({ error: "Enter a name between 2 and 80 characters." }, 400, origin);
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return respond({ error: "Enter a valid email address." }, 400, origin);
  if (!ALLOWED_TYPES.has(inquiryType)) return respond({ error: "Choose a valid inquiry type." }, 400, origin);
  if (message.length < 10 || message.length > 3000) return respond({ error: "Message must be between 10 and 3000 characters." }, 400, origin);

  const serviceKey = getServiceKey();
  if (!serviceKey) {
    console.error("Supabase secret key is not configured for contact-message submission");
    return respond({ error: "The contact form is temporarily unavailable." }, 503, origin);
  }

  const client = createClient(PROJECT_URL, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const forwardedFor = req.headers.get("x-forwarded-for") || "";
  const ip = forwardedFor.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  const userAgent = (req.headers.get("user-agent") || "").slice(0, 180);
  const visitorHash = await sha256(ip + ":" + userAgent);
  const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();

  const { count, error: countError } = await client
    .from("contact_messages")
    .select("id", { count: "exact", head: true })
    .eq("visitor_hash", visitorHash)
    .gte("created_at", since);

  if (countError) {
    console.error("Contact rate-limit lookup failed:", countError.message);
    return respond({ error: "The contact form is temporarily unavailable." }, 503, origin);
  }
  if ((count || 0) >= 5) return respond({ error: "Message limit reached. Please try again later." }, 429, origin);

  const { error } = await client.from("contact_messages").insert({
    name,
    email,
    inquiry_type: inquiryType,
    message,
    visitor_hash: visitorHash,
  });
  if (error) {
    console.error("Contact message insert failed:", error.message);
    return respond({ error: "Your message could not be saved. Please try again." }, 500, origin);
  }

  return respond({ success: true }, 200, origin);
});
