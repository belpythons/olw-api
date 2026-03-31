import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // Reset database from the leaves to the root to avoid foreign key constraints
  await prisma.submission.deleteMany();
  await prisma.comment.deleteMany();
  await prisma.note.deleteMany();
  await prisma.userProgress.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.topic.deleteMany();
  await prisma.roadmap.deleteMany();
  await prisma.user.deleteMany();

  // 1. Create Users
  const passwordHash = await bcrypt.hash('password123', 10);
  
  await prisma.user.create({
    data: {
      email: 'admin@olw.com',
      password: passwordHash,
      role: 'ADMIN'
    }
  });

  await prisma.user.create({
    data: {
      email: 'student@olw.com',
      password: passwordHash,
      role: 'USER'
    }
  });

  // 2. Create Roadmaps & Lessons
  const reactRoadmap = await prisma.roadmap.create({
    data: {
      title: 'Frontend React Developer',
      description: 'Panduan definitif untuk menjadi Frontend React Developer profesional di tahun ini. Pelajari dasar-dasar internet, HTML, CSS, JavaScript, hingga advanced topics di ekosistem React ecosystem.',
      coverImageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1000&auto=format&fit=crop',
      estimatedHours: 120,
      level: 'BEGINNER',
      topics: {
        create: [
          {
            title: 'Internet Fundamentals',
            lessons: {
              create: [
                {
                  title: 'How does the internet work?',
                  type: 'VIDEO',
                  videoUrl: 'https://www.youtube.com/embed/bMknfKXIFA8',
                  duration: 600,
                  content: '# Konsep Dasar Internet\n\nPelajari konsep dasar internet, protokol HTTP, DNS, dan cara browser berkomunikasi dengan server. Memahami ini sangat penting sebelum Anda terjun menulis kode.',
                }
              ]
            }
          },
          {
            title: 'React Basics',
            lessons: {
              create: [
                {
                  title: 'React Crash Course',
                  type: 'VIDEO',
                  videoUrl: 'https://www.youtube.com/embed/bMknfKXIFA8',
                  duration: 3600,
                  content: '# React.js\n\nVideo ini akan mengajarkan Anda dasar-dasar komponen di dalam React: Props, State, Hooks, dan Event Handling.',
                },
                {
                  title: 'Final Project: Build a Todo App',
                  type: 'CHALLENGE',
                  content: '# Proyek Akhir\n\nPraktekkan apa yang sudah Anda pelajari dengan membuat aplikasi Todo List menggunakan React.\n\nKriteria penilaian:\n1. State management berfungsi.\n2. Desain rapi.\n\nSilakan **unggah *source code* dalam format `.zip`** menggunakan form di bawah.',
                  duration: 7200,
                }
              ]
            }
          }
        ]
      }
    }
  });

  const nodeRoadmap = await prisma.roadmap.create({
    data: {
      title: 'Backend Node.js Developer',
      description: 'Pelajari cara membangun backend API yang scalable dan RESTful menggunakan Node.js, ekosistem framework Express.js, serta Prisma ORM.',
      coverImageUrl: 'https://images.unsplash.com/photo-1627398225058-204bca99af3b?q=80&w=1000&auto=format&fit=crop',
      estimatedHours: 90,
      level: 'INTERMEDIATE',
      topics: {
        create: [
          {
            title: 'Node.js Basics',
            lessons: {
              create: [
                {
                  title: 'Node.js Full Course for Beginners',
                  type: 'VIDEO',
                  videoUrl: 'https://www.youtube.com/embed/Oe421EPjeBE',
                  duration: 4500,
                  content: 'Pahami cara kerja ekosistem internal Node.js secara keseluruhan: V8 Engine, arsitektur asynchronous Event Loop, sistem Modules (CommonJS vs ES Modules), beserta utilitas File System bawaan.',
                }
              ]
            }
          }
        ]
      }
    }
  });

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
