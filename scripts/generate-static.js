import fs from "node:fs";
import path from "node:path";
import server from "../dist/server/server.js";

async function generate() {
  console.log("Generating static index.html...");
  const req = new Request("http://localhost/");
  const res = await server.fetch(req);
  if (!res.ok) {
    throw new Error(`Failed to render page: ${res.status} ${res.statusText}`);
  }
  const html = await res.text();
  
  // Create dist/client directory if it doesn't exist
  fs.mkdirSync(path.resolve("dist/client"), { recursive: true });
  
  fs.writeFileSync(path.resolve("dist/client/index.html"), html);
  console.log("Successfully generated dist/client/index.html!");
}

generate().catch((err) => {
  console.error("Prerendering failed:", err);
  process.exit(1);
});
