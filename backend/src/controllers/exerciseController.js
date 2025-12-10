import exerciseService  from "../services/exerciseService.js";

// ================== CONTROLLER CHO USER ==================
const getCategories = async (req, res) => {
  try {
    const data = await exerciseService.getAllCategories();
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getExercisesByCategoryId = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await exerciseService.getExercisesByCategory(id);
    res.json({ success: true, data });
  } catch (error) {
    res.status(404).json({ success: false, message: error.message });
  }
};

const getExerciseDetail = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await exerciseService.getExerciseDetail(id);
    res.json({ success: true, data });
  } catch (error) {
    res.status(404).json({ success: false, message: error.message });
  }
};

// ================== CONTROLLER CHO ADMIN ==================


const createCategory = async (req, res) => {
  try {
    const newCat = await exerciseService.createCategory(req.body);
    res.status(201).json({ success: true, data: newCat, message: "Tạo phương pháp thành công" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateCategory = async (req, res) => {
  try {
    const updated = await exerciseService.updateCategory(req.params.id, req.body);
    res.json({ success: true, data: updated, message: "Cập nhật thành công" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteCategory = async (req, res) => {
  try {
    await exerciseService.deleteCategory(req.params.id);
    res.json({ success: true, message: "Đã xóa phương pháp và các bài tập liên quan" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const createExercise = async (req, res) => {
  try {
    const data = req.body;
    if (data.categoryId) data.categoryId = parseInt(data.categoryId);
    const newEx = await exerciseService.createExercise(data);
    res.status(201).json({ success: true, data: newEx, message: "Thêm bài tập thành công" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateExercise = async (req, res) => {
  try {
    const data = req.body;
    if (data.categoryId) data.categoryId = parseInt(data.categoryId);
    
    const updated = await exerciseService.updateExercise(req.params.id, data);
    res.json({ success: true, data: updated, message: "Cập nhật bài tập thành công" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteExercise = async (req, res) => {
  try {
    await exerciseService.deleteExercise(req.params.id);
    res.json({ success: true, message: "Đã xóa bài tập" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export default {
  getCategories,
  getExercisesByCategoryId,
  getExerciseDetail,
  createCategory,
  updateCategory,
  deleteCategory,
  createExercise,
  updateExercise,
  deleteExercise
}