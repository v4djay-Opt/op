/* Production regression test — run against a live prod server:
   PORT=3100 NODE_ENV=production node server.js
   node scripts/regression-test.mjs [baseUrl] */
const BASE = process.argv[2] || "http://127.0.0.1:3100";
let pass = 0, fail = 0;
const check = (name, ok, extra = "") =>
  ok ? pass++ : (fail++, console.log(`FAIL  ${name} ${extra}`));
const get = async (p) => fetch(BASE + p);
let n = 0;
const post = (p, b, headers = {}) =>
  fetch(BASE + p, { method: "POST", headers: { "Content-Type": "application/json", "x-forwarded-for": `10.99.0.${++n}`, ...headers }, body: typeof b === "string" ? b : JSON.stringify(b) });

/* 1. full sitemap crawl — every public URL must be 200 */
const sm = await (await get("/sitemap.xml")).text();
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
let bad = 0;
for (const u of urls) { const r = await get(u); if (r.status !== 200) { bad++; console.log(`  sitemap fail ${r.status} ${u}`); } }
check(`sitemap crawl (${urls.length} urls)`, bad === 0);

/* 2. security headers */
const h = (await get("/")).headers;
check("csp set", !!h.get("content-security-policy"));
check("nosniff", h.get("x-content-type-options") === "nosniff");

/* 3. sensitive file exposure */
for (const p of ["/.env", "/.env.local", "/.git/config", "/package.json", "/server.js", "/.htaccess"]) {
  check(`hidden ${p}`, (await get(p)).status === 404);
}

/* 4. API validation battery */
check("GET /api/contact 405", (await get("/api/contact")).status === 405);
check("contact empty 400", (await post("/api/contact", {})).status === 400);
check("contact bad email 400", (await post("/api/contact", { name: "a", email: "bad", message: "x" })).status === 400);
const hp = await post("/api/contact", { name: "a", email: "a@b.co", message: "x", site_url: "spam" });
check("honeypot silent-drop", hp.status === 200 && (await hp.json()).success === true);
check("malformed json 400", (await post("/api/contact", "{bad json")).status === 400);
check("oversized body 413", (await post("/api/contact", JSON.stringify({ name: "x".repeat(200000) }))).status === 413);
const stream = new ReadableStream({ start(c) { c.enqueue(new TextEncoder().encode(JSON.stringify({ name: "x".repeat(200000) }))); c.close(); } });
let chunkedOk = false;
try {
  const r = await fetch(BASE + "/api/contact", { method: "POST", headers: { "Content-Type": "application/json", "x-forwarded-for": "10.99.1.1" }, body: stream, duplex: "half" });
  chunkedOk = r.status === 413;
} catch { chunkedOk = true; /* connection cut = limit enforced */ }
check("chunked no-length enforced", chunkedOk);
/* rate limit: send until 429 appears within 15 requests */
let saw429 = false;
for (let i = 0; i < 15; i++) { const r = await post("/api/contact", { name: "a", email: "a@b.co", message: "x" }, { "x-forwarded-for": "10.77.7.7" }); if (r.status === 429) { saw429 = true; break; } }
check("rate limit fires", saw429);
/* removed payment endpoint must 404 */
check("/api/payment removed", (await post("/api/payment", { planName: "x", amount: 1 })).status === 404);
check("/payment/success removed", (await get("/payment/success")).status === 404);
/* traversal + unknown */
check("traversal 404", (await get("/%2e%2e/%2e%2e/etc/passwd")).status === 404);
check("unknown 404", (await get("/nonexistent-xyz")).status === 404);

console.log(`\n${pass} passed / ${fail} failed`);
process.exit(fail ? 1 : 0);
