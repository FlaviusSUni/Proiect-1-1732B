import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";
import productRouter from "./routes/productRoute.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

// Basic health check
app.get("/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/product", productRouter);

// 404 handler
app.use((req, res, next) => {
    res.status(404).json({ error: "Not Found" });
});

// centralized error handler
app.use((err, req, res, next) => {
    console.error(err);
    const status = err.status || 500;
    res.status(status).json({ error: err.message || "Internal Server Error" });
});

const server = app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

// Graceful shutdown
process.on("SIGINT", () => {
    console.log("Shutting down server...");
    server.close(() => process.exit(0));
});

export default app;