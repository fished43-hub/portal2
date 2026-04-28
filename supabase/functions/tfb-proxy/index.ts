import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const UPSTREAM = "https://api.staging.tfb.tsl.io";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey, X-TFB-Token",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    // Strip the /functions/v1/tfb-proxy prefix to get the upstream path
    const url = new URL(req.url);
    const upstreamPath = url.pathname.replace(/^\/functions\/v1\/tfb-proxy/, "") || "/";
    const upstreamUrl = `${UPSTREAM}${upstreamPath}${url.search}`;

    // The client passes the TFB API token in X-TFB-Token header
    const tfbToken = req.headers.get("X-TFB-Token");

    const upstreamHeaders: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (tfbToken) {
      upstreamHeaders["Authorization"] = `Token ${tfbToken}`;
    }

    const body = req.method !== "GET" && req.method !== "HEAD"
      ? await req.text()
      : undefined;

    const upstreamRes = await fetch(upstreamUrl, {
      method: req.method,
      headers: upstreamHeaders,
      body,
    });

    const responseBody = upstreamRes.status === 204 ? null : await upstreamRes.text();

    return new Response(responseBody, {
      status: upstreamRes.status,
      headers: {
        ...corsHeaders,
        "Content-Type": upstreamRes.headers.get("Content-Type") ?? "application/json",
      },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "Proxy error" }),
      {
        status: 502,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
