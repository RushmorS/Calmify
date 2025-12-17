import { PrismaClient } from "@prisma/client";
import * as testService from "../services/testService.js";
const prisma = new PrismaClient();

// ======================= GET TEST BY ID =======================
export const getTestById = async (req, res) => {
  try {
    const testCodeOrId = req.params.code; // FE gọi bằng ID testType

    // NOTE: Vì FE gọi bằng ID (parseInt(req.params.code)), ta sẽ tìm theo ID
    const id = parseInt(testCodeOrId);

    // 1. Lấy thông tin Test Type
    const testType = await prisma.testType.findUnique({
      where: { id: id },
    });

    if (!testType) {
      return res.status(404).json({ message: "Không tìm thấy Test Type" });
    }

    const testCode = testType.code;

    // --- LẤY THANG ĐIỂM (OPTIONS) TỪ BẢNG testscale ---
    const scaleOptions = await prisma.testScale.findMany({
      where: { testCode },
      orderBy: { value: "asc" },
    });

    // Chuẩn bị options theo định dạng FE yêu cầu
    const optionsForFE = scaleOptions.map((opt) => ({
      id: opt.id,
      optionText: opt.label,
      score: opt.value,
    }));

    // 2. Lấy các câu hỏi
    const questions = await prisma.question.findMany({
      where: { testCode: testCode },
      orderBy: { questionOrder: "asc" }, // <--- ĐÚNG: Phải dùng 'questionOrder'
    });

    if (!questions.length) {
      return res
        .status(404)
        .json({ message: "Không có câu hỏi cho bài test này" });
    }

    return res.json({
      testName: testType.name,
      testCode, // QUAN TRỌNG: Gửi testCode về cho FE
      description: testType.description || "",
      // 3. Gán options đã lấy từ DB vào từng câu hỏi
      questions: questions.map((q) => ({
        id: q.id,
        questionText: q.content,
        category: q.category,
        options: optionsForFE,
      })),
    });
  } catch (error) {
    console.error("❌ Lỗi getTestById:", error);
    return res.status(500).json({ message: "Lỗi Server" });
  }
};

// ======================= SUBMIT TEST =======================
export const submitTest = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { testCode, answers } = req.body;
    const userId = req.user.id;

    console.log("📥 Submit Test:", { userId, testCode, answers });

    if (!testCode || !Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ message: "Answers cannot be empty" });
    }

    const result = await testService.saveTestResult(userId, testCode, answers);

    return res.status(201).json({
      success: true,
      message: "Đã lưu kết quả thành công",
      data: result,
    });
  } catch (err) {
    console.error("❌ Submit Test Error:", err);
    return res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};
export const getTestResultById = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const result = await prisma.assessment.findUnique({
      where: { id },
    });

    if (!result) {
      return res.status(404).json({ message: "Không tìm thấy kết quả" });
    }

    return res.json({
      id: result.id,
      totalScore: result.finalScore,
      level: result.resultDetail.severity,
      description: result.resultDetail.description,
      advice: result.resultDetail.advice,
    });
  } catch (err) {
    console.error("❌ getTestResultById error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};
