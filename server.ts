import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route - System health check
  app.get("/api/health", (req, res) => {
    res.json({
      status: "healthy",
      service: "InsightDesk Analytics Engine",
      version: "1.0.0",
      timestamp: new Date().toISOString(),
      database: "In-Memory Data Warehouse (SQLite/TypeScript Simulated)",
    });
  });

  // API Route - Mock Data Warehouse Ingestion Status
  app.get("/api/warehouse/status", (req, res) => {
    res.json({
      initialized: true,
      lastIngested: new Date().toISOString(),
      rowCounts: {
        fact_support_tickets: 1500,
        dim_customers: 250,
        dim_agents: 15,
        dim_products: 8,
        dim_sla_tiers: 3,
      },
    });
  });

  // Vite middleware for dev mode, static files for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[InsightDesk Server] Listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
