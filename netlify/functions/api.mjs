import { getStore } from "@netlify/blobs";
import { createHmac, timingSafeEqual, randomUUID } from "node:crypto";

const J = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const same = (a, b) => a.length === b.length && timingSafeEqual(a, b);
const token = () => createHmac("sha256", process.env.ADMIN_PASSWORD || "").update("torera-admin").digest("hex");
const authed = (req) => {
  if (!process.env.ADMIN_PASSWORD) return false;
  const got = (req.headers.get("authorization") || "").replace("Bearer ", "");
  return same(Buffer.from(got), Buffer.from(token()));
};

export default async (req) => {
  const store = getStore("torera");
  const p = new URL(req.url).pathname.replace(/^\/api\/?/, "");

  if (p === "products" && req.method === "GET") return J(await store.get("products", { type: "json" }));

  if (p === "login" && req.method === "POST") {
    const { password } = await req.json().catch(() => ({}));
    const pw = process.env.ADMIN_PASSWORD || "";
    return pw && same(Buffer.from(String(password || "")), Buffer.from(pw)) ? J({ token: token() }) : J({ error: "Wrong password" }, 401);
  }

  if (p.startsWith("img/") && req.method === "GET") {
    const id = p.slice(4).replace(/[^a-z0-9-]/gi, "");
    const data = await store.get("img-" + id, { type: "arrayBuffer" });
    return data
      ? new Response(data, { headers: { "content-type": "image/jpeg", "cache-control": "public, max-age=31536000, immutable" } })
      : new Response("Not found", { status: 404 });
  }

  if (!authed(req)) return J({ error: "Not allowed" }, 401);

  if (p === "products" && req.method === "PUT") {
    const d = await req.json().catch(() => null);
    if (!Array.isArray(d) || d.length > 500) return J({ error: "Bad data" }, 400);
    await store.setJSON("products", d);
    return J({ ok: true });
  }

  if (p === "upload" && req.method === "POST") {
    const b = await req.arrayBuffer();
    if (!b.byteLength || b.byteLength > 4_000_000) return J({ error: "Image too large" }, 400);
    const id = randomUUID();
    await store.set("img-" + id, b);
    return J({ url: "/api/img/" + id });
  }

  return J({ error: "Not found" }, 404);
};

export const config = { path: "/api/*" };
