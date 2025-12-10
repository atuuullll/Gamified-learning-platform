import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";
import communityRoutes from "./routes/community.routes.js";
import contentRoutes from "./routes/content.routes.js";
import { rateLimitMiddleware, securityHeadersMiddleware, sanitizeInputMiddleware } from "./middleware/security.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(securityHeadersMiddleware);
app.use(rateLimitMiddleware);
app.use(sanitizeInputMiddleware);

app.use(cors({ origin: ["http://localhost:3000", "http://localhost:3001"], credentials: true }));
app.use(express.json());

// Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/community", communityRoutes);
app.use("/api/v1/content", contentRoutes);

app.get("/", (req, res) => {
  res.send("Backend API is Running with File Persistence!");
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Endpoint not found" });
});

// Global Error Handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ 
    message: "Something went wrong!", 
    error: process.env.NODE_ENV === 'development' ? err.message : undefined 
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});