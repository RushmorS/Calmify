import express from "express";
import exerciseController from "../controllers/exerciseController.js";
import authMiddleware from "../middlewares/auth.middleware.js";
const router = express.Router();

// ================= API DÀNH CHO USER ================
router.get('/categories', authMiddleware, exerciseController.getCategories);
router.get('/categories/:id', authMiddleware, exerciseController.getExercisesByCategoryId);
router.get('/detail/:id', authMiddleware, exerciseController.getExerciseDetail);
// ================= API DÀNH CHO ADMIN =================
router.post('/categories', authMiddleware, exerciseController.createCategory);
router.put('/categories/:id', authMiddleware, exerciseController.updateCategory);
router.delete('/categories/:id', authMiddleware, exerciseController.deleteCategory);
router.post('/add', authMiddleware, exerciseController.createExercise);
router.put('/update/:id', authMiddleware, exerciseController.updateExercise);
router.delete('/delete/:id', authMiddleware, exerciseController.deleteExercise);

export default router;
