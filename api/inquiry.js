/**
 * POST /api/inquiry — Vercel serverless function (Node 18+, no dependencies)
 *
 * Sends booking + contact inquiries by email through Resend (https://resend.com).
 * Set these in Vercel → Project → Settings → Environment Variables:
 *   RESEND_API_KEY   your Resend API key
 *   OWNER_EMAIL      where new inquiries go (the business owner's inbox)
 *   FROM_EMAIL       verified sender, e.g. "The Teuila Tables <hello@yourdomain.com>"
 *                    (until a domain is verified you can use "onboarding@resend.dev",
 *                     which only delivers to your own Resend account email)
 *
 * Without these variables the function runs in demo mode: it validates the request
 * and returns { ok:false, demo:true } so nothing is sent and the site shows the
 * Instagram-DM fallback. No booking is ever auto-confirmed.
 */

const hits = new Map(); // light, per-instance rate limit

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clip = (s, n) => String(s ?? "").trim().slice(0, n);
const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);

function rows(pairs) {
  return pairs
    .filter(([, v]) => v && (!Array.isArray(v) || v.length))
    .map(([k, v]) => `<tr><td style="padding:6px 14px 6px 0;color:#7a6a62;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:6px 0;color:#2e211c;white-space:pre-wrap">${esc(Array.isArray(v) ? v.join(", ") : v)}</td></tr>`)
    .join("");
}
function shell(title, inner) {
  return `<div style="background:#fbf6ee;padding:28px;font-family:Helvetica,Arial,sans-serif">
  <div style="max-width:600px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #eee3d3">
  <div style="background:#7a1f3d;color:#fbf6ee;padding:22px 28px"><div style="font-family:Georgia,serif;font-size:22px">The Teuila Tables</div><div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#e8d8b6">${esc(title)}</div></div>
  <div style="padding:24px 28px;font-size:14px;line-height:1.6">${inner}</div>
  <div style="padding:16px 28px;background:#f9e8e7;font-size:12px;color:#7a6a62">@theteuila_tables · Serving Nevada</div></div></div>`;
}

async function send(key, msg) {
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(msg),
  });
  if (!r.ok) throw new Error(`Resend ${r.status}: ${await r.text()}`);
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ ok: false, error: "Method not allowed" }); }

  // rate limit: 6 requests / 10 min per IP per instance
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "anon";
  const now = Date.now(), list = (hits.get(ip) || []).filter((t) => now - t < 600000);
  if (list.length >= 6) return res.status(429).json({ ok: false, error: "Too many requests — please try again later or DM us on Instagram." });
  list.push(now); hits.set(ip, list);

  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = null; } }
  if (!b || typeof b !== "object") return res.status(400).json({ ok: false, error: "Invalid request." });
  if (b.hp) return res.status(200).json({ ok: true }); // honeypot: silently accept bots

  const name = clip(b.name, 100), email = clip(b.email, 160), phone = clip(b.phone, 30);
  if (name.length < 2 || !isEmail(email)) return res.status(400).json({ ok: false, error: "Please include your name and a valid email." });

  const type = b.type === "booking" ? "booking" : "contact";
  let subject, ownerHtml, custHtml, attachments = [];

  if (type === "booking") {
    const services = (Array.isArray(b.services) ? b.services : []).map((s) => clip(s, 40)).slice(0, 6);
    const eventType = clip(b.eventType, 60), eventDate = clip(b.eventDate, 10), guests = clip(b.guests, 6);
    if (!services.length || !eventType || !/^\d{4}-\d{2}-\d{2}$/.test(eventDate) || !guests) return res.status(400).json({ ok: false, error: "Some event details are missing — please review your request." });
    if (phone.replace(/\D/g, "").length < 10) return res.status(400).json({ ok: false, error: "Please include a valid phone number." });

    const f = {
      Services: services, Wishlist: (Array.isArray(b.wishlist) ? b.wishlist : []).map((s) => clip(s, 120)).slice(0, 40),
      "Event type": eventType, "Event date": eventDate, "Event time": clip(b.eventTime, 5), Guests: guests,
      Venue: clip(b.venue, 200), Setting: clip(b.setting, 20), Theme: clip(b.theme, 120),
      Colors: (Array.isArray(b.colors) ? b.colors : []).map((s) => clip(s, 120)).slice(0, 6),
      Preferences: clip(b.preferences, 1500), "Allergies / dietary": clip(b.allergies, 600), Budget: clip(b.budget, 40), Requests: clip(b.requests, 1500),
      Name: name, Email: email, Phone: phone, Instagram: clip(b.instagram, 60), "Preferred contact": clip(b.contactMethod, 20),
    };
    (Array.isArray(b.photos) ? b.photos : []).slice(0, 4).forEach((p, i) => {
      const m = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(String(p && p.data || ""));
      if (m && m[2].length < 1400000) attachments.push({ filename: `inspiration-${i + 1}.${m[1] === "jpeg" ? "jpg" : m[1]}`, content: m[2] });
    });
    subject = `New ${eventType} inquiry — ${eventDate} · ${name}`;
    ownerHtml = shell("New event inquiry", `<p style="margin:0 0 14px"><b>Not booked yet.</b> Review and reply to approve or decline.</p><table style="border-collapse:collapse;width:100%">${rows(Object.entries(f))}</table>${attachments.length ? `<p style="color:#7a6a62">${attachments.length} inspiration photo(s) attached.</p>` : ""}`);
    custHtml = shell("We received your request", `<p>Hi ${esc(name.split(" ")[0])},</p><p>Thank you for reaching out to The Teuila Tables! We received your request for a <b>${esc(eventType)}</b> on <b>${esc(eventDate)}</b>.</p><p><b>Please note your date is not booked yet.</b> We'll review your details and get back to you with a personalized proposal. Your booking is confirmed only after you approve the proposal and your deposit is received.</p><table style="border-collapse:collapse;width:100%">${rows([["Services", services], ["Guests", guests], ["Theme", f.Theme], ["Colors", f.Colors]])}</table><p>Sweetly,<br/>The Teuila Tables</p>`);
  } else {
    const message = clip(b.message, 3000), topic = clip(b.topic, 40) || "General question";
    if (message.length < 5) return res.status(400).json({ ok: false, error: "Please include a message." });
    subject = `Website message: ${topic} — ${name}`;
    ownerHtml = shell("New website message", `<table style="border-collapse:collapse;width:100%">${rows([["Topic", topic], ["Name", name], ["Email", email], ["Phone", phone], ["Message", message]])}</table>`);
    custHtml = shell("Thanks for your message", `<p>Hi ${esc(name.split(" ")[0])},</p><p>Thanks for contacting The Teuila Tables — we received your message and will reply soon.</p><p>Sweetly,<br/>The Teuila Tables</p>`);
  }

  const key = process.env.RESEND_API_KEY, owner = process.env.OWNER_EMAIL, from = process.env.FROM_EMAIL || "The Teuila Tables <onboarding@resend.dev>";
  if (!key || !owner) return res.status(503).json({ ok: false, demo: true, error: "Email is not configured yet." });

  try {
    await send(key, { from, to: [owner], reply_to: email, subject, html: ownerHtml, attachments: attachments.length ? attachments : undefined });
    try { await send(key, { from, to: [email], subject: type === "booking" ? "We received your event request ✦ The Teuila Tables" : "Thanks for your message ✦ The Teuila Tables", html: custHtml }); }
    catch (e) { console.error("customer confirmation failed", e.message); }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e.message);
    return res.status(502).json({ ok: false, error: "We couldn't send your request right now." });
  }
};
