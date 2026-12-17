import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function greet(name) {
  const clean = String(name ?? "").trim();
  if (!clean) {
    throw new Error("name is required");
  }
  return `Hello, ${clean}!`;
}

export const app = express();

app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    version: process.env.APP_VERSION ?? "dev",
    environment: process.env.APP_ENV ?? "local",
  });
});

app.get("/api/greet", (req, res) => {
  try {
    res.json({ message: greet(req.query.name) });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
