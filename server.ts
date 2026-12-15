import express from "express";
import { createServer } from "http";
import { createServer as createViteServer } from "vite";
import path from "path";

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const PORT = 3000;

  // API routes FIRST
  app.get("/api/market", async (req, res) => {
    const marketType = req.query.type === "1M" ? "1M" : "30S";
    const timestamp = Date.now();
    const apiUrl = marketType === "30S" 
      ? `https://draw.ar-lottery01.com/WinGo/WinGo_30S/GetHistoryIssuePage.json?t=${timestamp}`
      : `https://draw.ar-lottery01.com/WinGo/WinGo_1M/GetHistoryIssuePage.json?ts=${timestamp}`;

    try {
      // Attempt to fetch live data
      const response = await fetch(apiUrl, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          "Accept": "application/json, text/plain, */*",
          "Accept-Language": "en-US,en;q=0.9",
          "Referer": "https://ar-lottery01.com/"
        }
      });

      if (!response.ok) {
        throw new Error(`API responded with status: ${response.status}`);
      }

      const data = await response.json();
      res.json({ success: true, source: 'live', data });
    } catch (error) {
      console.error("Live API fetch failed, using advanced simulation fallback:", error);
      // Fallback simulation if API is blocked (403) or offline
      res.json({ 
        success: false, 
        source: 'simulation', 
        error: error instanceof Error ? error.message : String(error) 
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === "true" ? false : { server: httpServer },
      },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
