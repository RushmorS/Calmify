import prisma from "../config/prismaClient.js";

// ================== PHẦN DÀNH CHO USER (XEM) ==================
const getAllCategories = async () => {
  return await prisma.category.findMany({
    orderBy: { createdAt: 'desc' } 
  });
};

const getExercisesByCategory = async (categoryId) => {
  const category = await prisma.category.findUnique({
    where: { id: parseInt(categoryId) }
  });
  
  if (!category) throw new Error("Phương pháp này không tồn tại");

  const exercises = await prisma.exercise.findMany({
    where: { categoryId: parseInt(categoryId) }
  });

  return { category, exercises };
};

const getExerciseDetail = async (exerciseId) => {
  const id = parseInt(exerciseId);
  const exercise = await prisma.exercise.findUnique({
    where: { id: id },
    include: { category: true }, 
  });
  if (!exercise) throw new Error("Bài tập không tồn tại");
  const suggestions = await prisma.exercise.findMany({
    where: {
      categoryId: exercise.categoryId,
      id: { not: id }, 
    },
    take: 3, 
  });
  return { ...exercise, suggestions };
};

// ================== PHẦN DÀNH CHO ADMIN (QUẢN LÝ) ==================
const createCategory = async (data) => {
  return await prisma.category.create({ data });
};

const updateCategory = async (id, data) => {
  return await prisma.category.update({
    where: { id: parseInt(id) },
    data,
  });
};

const deleteCategory = async (id) => {
  return await prisma.category.delete({
    where: { id: parseInt(id) },
  });
};
const createExercise = async (data) => {
  return await prisma.exercise.create({ data });
};

const updateExercise = async (id, data) => {
  return await prisma.exercise.update({
    where: { id: parseInt(id) },
    data,
  });
};

const deleteExercise = async (id) => {
  return await prisma.exercise.delete({
    where: { id: parseInt(id) },
  });
};

export default {
    getAllCategories,
    getExercisesByCategory,
    getExerciseDetail,
    createCategory,
    updateCategory,
    deleteCategory,
    createExercise,
    updateExercise,
    deleteCategory,
    deleteExercise
}