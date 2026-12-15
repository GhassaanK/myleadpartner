// ONE-TIME: copies text written in the code into Sanity. Never overwrites what's already there.
// 1. SANITY_WRITE_TOKEN=... in .env.local   2. npm run dev   3. In a second terminal:
//    npm run migrate:sanity -- about privacy     (parts: home, pricing, services, about, privacy, posts)
import { readFileSync } from "node:fs";

const env = Object.fromEntries(
  readFileSync(".env.local", "utf8")
    .split(/\r?\n/)
    .filter((l) => l.includes("=") && !l.trim().startsWith("#"))
    .map((l) => [l.slice(0, l.indexOf("=")).trim(), l.slice(l.indexOf("=") + 1).trim().replace(/^["']|["']$/g, "")]),
);
const token = env.SANITY_WRITE_TOKEN;
if (!token) {
  console.error("Add SANITY_WRITE_TOKEN=your-token to .env.local first.");
  process.exit(1);
}
const args = process.argv.slice(2);
const parts = ["home", "pricing", "services", "about", "privacy", "posts", "update"];
const include = args.filter((a) => parts.includes(a)).map((a) => `only=${a}`).join("&");
if (!include) {
  console.error(`Say what to copy, e.g. npm run migrate:sanity -- about privacy (parts: ${parts.join(", ")})`);
  process.exit(1);
}
const res = await fetch(`http://localhost:3000/api/sanity-migrate${include ? `?${include}` : ""}`, {
  method: "POST",
  headers: { "x-migrate-token": token },
}).catch(() => null);
if (!res) {
  console.error("Couldn't reach http://localhost:3000. Is npm run dev running?");
  process.exit(1);
}
const data = await res.json();
console.log(res.ok ? "Done. Imported:" : "Failed:", JSON.stringify(data, null, 2));
