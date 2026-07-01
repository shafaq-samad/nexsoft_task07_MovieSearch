import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { fallbackMovies } from "./src/fallbackMovies.ts";

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());
  app.use((req, res, next) => {
    const origin = req.headers.origin;
    if (origin) {
      res.setHeader("Access-Control-Allow-Origin", origin);
    } else {
      res.setHeader("Access-Control-Allow-Origin", "*");
    }
    res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");

    if (req.method === "OPTIONS") {
      return res.sendStatus(204);
    }

    next();
  });

  // Check if API key is configured
  const getApiKey = () => {
    return process.env.OMDB_API_KEY || process.env.VITE_OMDB_API_KEY || "";
  };

  // Log OMDb API key status (masked for security)
  const key = getApiKey();
  if (key) {
    console.log(`[OMDb API] Key is configured (starts with ${key.substring(0, 3)}...)`);
  } else {
    console.log("[OMDb API] No key found. Running in high-fidelity local preview mode.");
  }

  // API Route: Search movies
  app.get("/api/movies", async (req, res) => {
    const query = (req.query.s as string || "").trim();
    const page = parseInt(req.query.page as string || "1", 10);
    const type = (req.query.type as string || "").trim();
    const year = (req.query.year as string || "").trim();
    const genre = (req.query.genre as string || "").trim();
    const sortBy = (req.query.sortBy as string || "").trim();

    const apiKey = getApiKey();

    if (apiKey) {
      try {
        // Fetch from real OMDb API
        const url = new URL("https://www.omdbapi.com/");
        const params: Record<string, string> = {
          apikey: apiKey,
          s: query || "matrix",
          page: String(page),
        };
        if (type) params.type = type;
        if (year) params.y = year;
        
        url.search = new URLSearchParams(params).toString();
        const response = await fetch(url.toString());
        const data = await response.json();

        if (data.Response === "False") {
          return res.json({
            movies: [],
            totalPages: 1,
            totalResults: 0,
            isFallback: false,
            error: data.Error || "No movies found."
          });
        }

        const totalResults = parseInt(data.totalResults, 10) || 0;
        const totalPages = Math.max(Math.ceil(totalResults / 10), 1);

        return res.json({
          movies: data.Search || [],
          totalPages,
          totalResults,
          isFallback: false
        });
      } catch (error: any) {
        console.error("OMDb API fetch error, falling back to local database:", error.message);
        // Fallback to local on error
      }
    }

    // High-fidelity fallback / preview local database search
    let filtered = [...fallbackMovies];

    // 1. Text Search Filter (Title, Genre, Actors, Plot)
    if (query) {
      const q = query.toLowerCase();
      filtered = filtered.filter(
        (m) =>
          m.Title.toLowerCase().includes(q) ||
          m.Genre.toLowerCase().includes(q) ||
          m.Actors.toLowerCase().includes(q) ||
          m.Plot.toLowerCase().includes(q)
      );
    }

    // 2. Type Filter
    if (type) {
      filtered = filtered.filter((m) => m.Type.toLowerCase() === type.toLowerCase());
    }

    // 3. Year Filter
    if (year) {
      filtered = filtered.filter((m) => m.Year === year);
    }

    // 4. Genre Filter
    if (genre) {
      filtered = filtered.filter((m) =>
        m.Genre.toLowerCase().includes(genre.toLowerCase())
      );
    }

    // 5. Sorting
    if (sortBy === "rating") {
      filtered.sort((a, b) => parseFloat(b.imdbRating) - parseFloat(a.imdbRating));
    } else if (sortBy === "year-desc") {
      filtered.sort((a, b) => parseInt(b.Year, 10) - parseInt(a.Year, 10));
    } else if (sortBy === "year-asc") {
      filtered.sort((a, b) => parseInt(a.Year, 10) - parseInt(b.Year, 10));
    } else if (sortBy === "title") {
      filtered.sort((a, b) => a.Title.localeCompare(b.Title));
    }

    // 6. Pagination (10 per page)
    const itemsPerPage = 8;
    const totalResults = filtered.length;
    const totalPages = Math.max(Math.ceil(totalResults / itemsPerPage), 1);
    const startIndex = (page - 1) * itemsPerPage;
    const paginated = filtered.slice(startIndex, startIndex + itemsPerPage);

    // Format like OMDb simple response
    const formattedMovies = paginated.map((m) => ({
      Title: m.Title,
      Year: m.Year,
      imdbID: m.imdbID,
      Type: m.Type,
      Poster: m.Poster,
    }));

    return res.json({
      movies: formattedMovies,
      totalPages,
      totalResults,
      isFallback: true,
    });
  });

  // API Route: Get movie details by id
  app.get("/api/movies/:id", async (req, res) => {
    const id = req.params.id;
    const apiKey = getApiKey();

    if (apiKey) {
      try {
        const url = `https://www.omdbapi.com/?apikey=${apiKey}&i=${id}&plot=full`;
        const response = await fetch(url);
        const data = await response.json();
        if (data.Response !== "False") {
          return res.json({ movie: data, isFallback: false });
        }
      } catch (error: any) {
        console.error("OMDb Details fetch error, falling back:", error.message);
      }
    }

    // Local details lookup
    const movie = fallbackMovies.find((m) => m.imdbID === id);
    if (movie) {
      return res.json({ movie, isFallback: true });
    }

    return res.status(404).json({ error: "Movie not found in preview collection." });
  });

  // Mount Vite development middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Server] Running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Error starting fullstack server:", err);
});
