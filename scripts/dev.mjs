// Local test server: serves index.html and runs api/ask.js, like Vercel does.
// Run from the web/ folder:  node scripts/dev.mjs   then open http://localhost:3000
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";

// Load keys from .env.local (Node 18.0 has no --env-file flag).
if (existsSync(".env.local")) {
  for (const line of readFileSync(".env.local", "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/);
    if (m && m[2] && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}
// Node 18.0 lacks Response.json(); Vercel's Node has it.
if (typeof Response.json !== "function") {
  Response.json = (data, init = {}) =>
    new Response(JSON.stringify(data), { ...init, headers: { "content-type": "application/json" } });
}

const { POST } = await import("../api/ask.js");
const PORT = Number(process.env.PORT) || 3000;

createServer(async (req, res) => {
  try {
    if (req.method === "POST" && req.url === "/api/ask") {
      let body = "";
      for await (const chunk of req) body += chunk;
      const out = await POST(new Request("http://localhost/api/ask", { method: "POST", body, headers: { "content-type": "application/json" } }));
      res.writeHead(out.status, { "content-type": "application/json" });
      res.end(await out.text());
      return;
    }
    if (req.method === "GET" && (req.url === "/" || req.url.startsWith("/?"))) {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      res.end(readFileSync("index.html"));
      return;
    }
    res.writeHead(404).end("Not found");
  } catch (err) {
    console.error(err);
    res.writeHead(500).end("Server error");
  }
}).listen(PORT, () => {
  console.log(`Outdoor Dining Helper on http://localhost:${PORT}`);
  console.log(`Tavily key: ${process.env.TAVILY_API_KEY ? "set" : "missing"} | Anthropic key: ${process.env.ANTHROPIC_API_KEY ? "set" : "missing"}`);
});
