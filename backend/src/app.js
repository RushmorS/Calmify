import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";

// ⚠️ PHẢI TẠO app TRƯỚC
const app = express();

// Các import routes
import authRoutes from "./routes/authRoutes.js";
import emotionRoutes from "./routes/emotionRoutes.js";
import exerciseRoutes from "./routes/exerciseRoutes.js";
import testRoutes from "./routes/testRoutes.js";

// Path
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middlewares
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: false,
  })
);

// [CẤU HÌNH CORS CHUẨN]
app.use(
  cors({
    // Cho phép cả localhost và 127.0.0.1 để tránh lỗi trình duyệt
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      process.env.FRONTEND_URL, // Nếu có biến môi trường thì dùng thêm
    ].filter(Boolean), // Lọc bỏ giá trị null/undefined nếu không có env
    credentials: true, // <--- QUAN TRỌNG: Cho phép nhận Cookie/Token
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// --- KHÔNG CÒN FAKE USER Ở ĐÂY NỮA (TỐT) ---

// Test API
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend API is working!" });
});

// 🚀 ROUTES
app.use("/api/auth", authRoutes);
// app.use("/api/emotions", emotionRoutes);
app.use("/api/exercises", exerciseRoutes);
app.use("/api/tests", testRoutes);

// Static FE
app.use(express.static(path.join(__dirname, "../../frontend/dist")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../../frontend/dist/index.html"));
});

// Error handler
app.use((err, req, res, next) => {
  console.error("❌ App Error:", err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

export default app;
