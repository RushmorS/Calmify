import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1] || req.cookies?.token;

    if (!token) {
      return res.status(401).json({ success: false, message: "No token provided" });
    }

    const decoded = jwt.verify(token, JWT_SECRET);

    console.log("Nội dung Token:", decoded); 
    const userId = decoded.id; 

    if (!userId) {
      console.error("Lỗi: Token hợp lệ nhưng không chứa 'id'");
      return res.status(401).json({ success: false, message: "Token missing ID" });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId }, 
      select: {
        id: true,
        email: true,
      },
    });

    if (!user) {
      return res.status(401).json({ success: false, message: "User not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Auth Middleware Error:", error.message);
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
};

export default authMiddleware;