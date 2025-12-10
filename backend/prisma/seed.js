// prisma/seed.js
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Đang tạo dữ liệu mẫu...');

  // Xóa dữ liệu cũ để tránh trùng lặp (tùy chọn)
  await prisma.exercise.deleteMany();
  await prisma.category.deleteMany();

  // 1. Tạo Category: THIỀN
  const thien = await prisma.category.create({
    data: {
      title: 'Thiền Chánh Niệm',
      description: 'Tìm lại sự bình yên nội tâm qua từng hơi thở.',
      thumbnail: 'https://img.freepik.com/free-photo/woman-meditating-nature_1098-1426.jpg',
      exercises: {
        create: [
          {
            title: 'Thiền 5 phút buổi sáng',
            description: 'Khởi động ngày mới đầy năng lượng.',
            instruction: '1. Ngồi thẳng lưng.\n2. Nhắm mắt nhẹ.\n3. Hít thở sâu.',
            videoUrl: 'https://www.youtube.com/embed/inpok4MKVLM',
            thumbnail: 'https://i.ytimg.com/vi/inpok4MKVLM/maxresdefault.jpg'
          },
          {
            title: 'Thiền buông thư',
            description: 'Giúp thư giãn toàn thân trước khi ngủ.',
            instruction: 'Nằm ngửa thoải mái, thả lỏng từng phần cơ thể.',
            videoUrl: 'https://www.youtube.com/embed/2OEL4P1Rz04',
            thumbnail: 'https://img.freepik.com/free-photo/sleep-relax_1098-1234.jpg'
          }
        ]
      }
    }
  });

  // 2. Tạo Category: YOGA
  await prisma.category.create({
    data: {
      title: 'Yoga Trị Liệu',
      description: 'Cải thiện sức khỏe thể chất và tinh thần.',
      thumbnail: 'https://img.freepik.com/free-vector/yoga-position_23-2148154946.jpg',
      exercises: {
        create: [
          {
            title: 'Yoga giảm đau lưng',
            description: 'Bài tập cho dân văn phòng.',
            instruction: 'Thực hiện nhẹ nhàng, không cố quá sức.',
            videoUrl: 'https://www.youtube.com/embed/LiUnFJ8PdbQ',
            thumbnail: 'https://i.ytimg.com/vi/LiUnFJ8PdbQ/maxresdefault.jpg'
          }
        ]
      }
    }
  });

  console.log('✅ Đã tạo xong dữ liệu mẫu!');
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());