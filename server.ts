import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import axios from "axios";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // News API Proxy (Mocking for now or using a real one if possible)
  // Since I don't have a real News API key, I'll provide some mock data or use a public RSS feed if I can find one.
  // For now, let's just return some static news to satisfy the requirement.
  app.get("/api/news", async (req, res) => {
    try {
      // In a real app, you'd call a news API here.
      // const response = await axios.get(`https://newsapi.org/v2/everything?q=FMCG+India+Pan+Masala&apiKey=${process.env.NEWS_API_KEY}`);
      // res.json(response.data.articles);

      const mockNews = [
        {
          title: "DS Group expands its mouth freshener portfolio with new premium variants",
          link: "https://www.dsgroup.com/media-center",
          snippet: "DS Group, a multi-business corporation and one of the leading FMCG conglomerates, has announced the launch of new premium variants in its mouth freshener division.",
          source: "DS Group Media",
          date: new Date().toISOString(),
          category: "Brand"
        },
        {
          title: "FMCG industry sees 12% growth in mouth freshener segment in Q1 2024",
          link: "https://www.fmcg-news.com",
          snippet: "The Indian FMCG sector has reported a robust growth in the mouth freshener and pan masala segment, driven by rural demand and premiumization.",
          source: "FMCG News",
          date: new Date().toISOString(),
          category: "Industry"
        },
        {
          title: "New regulations proposed for pan masala packaging in India",
          link: "https://www.legal-news.in",
          snippet: "The government is considering stricter regulations for the packaging and labeling of pan masala products to increase health awareness.",
          source: "Legal Insights",
          date: new Date().toISOString(),
          category: "Regulation"
        }
      ];
      res.json(mockNews);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch news" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
