// Sends a phone notification (via the free ntfy app) when someone visits the site.
// Subscribe to this topic in the ntfy app to get the alerts.
const NTFY_TOPIC = "radiant-visits-7107627096e09c240e";

const BOT = /bot|crawl|spider|slurp|preview|lighthouse|headless|facebookexternalhit|pingdom|uptime|monitor|scan/i;

export default async (req, context) => {
  if (req.method !== "POST") return new Response(null, { status: 405 });
  const ua = req.headers.get("user-agent") || "";
  if (!ua || BOT.test(ua)) return new Response(null, { status: 204 });

  let data = {};
  try { data = JSON.parse(await req.text()); } catch {}
  const page = String(data.page || "/").slice(0, 120);
  const ref = String(data.ref || "").slice(0, 120);

  const g = context.geo || {};
  const place = [g.city, g.subdivision && g.subdivision.code, g.country && g.country.code !== "US" ? g.country.name : ""]
    .filter(Boolean).join(", ") || "Unknown location";
  const device = /iphone|android|mobile/i.test(ua) ? "phone" : /ipad|tablet/i.test(ua) ? "tablet" : "computer";

  let from = "";
  if (ref) {
    try {
      const host = new URL(ref).hostname.replace(/^www\./, "");
      if (!host.endsWith("radiant-appearance.com") && !host.endsWith("netlify.app")) from = "\nCame from: " + host;
    } catch {}
  }

  try {
    await fetch("https://ntfy.sh/" + NTFY_TOPIC, {
      method: "POST",
      headers: { Title: "New website visitor", Tags: "eyes" },
      body: place + "\nViewing: " + page + " (on a " + device + ")" + from,
    });
  } catch {}
  return new Response(null, { status: 204 });
};

export const config = { path: "/api/visit" };
