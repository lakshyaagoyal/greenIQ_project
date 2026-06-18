const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Clean existing data
  await prisma.activityLog.deleteMany();
  await prisma.notice.deleteMany();
  await prisma.fee.deleteMany();
  await prisma.result.deleteMany();
  await prisma.attendance.deleteMany();
  await prisma.testAttempt.deleteMany();
  await prisma.testQuestion.deleteMany();
  await prisma.test.deleteMany();
  await prisma.answer.deleteMany();
  await prisma.question.deleteMany();
  await prisma.date.deleteMany();
  await prisma.meeting.deleteMany();
  await prisma.material.deleteMany();
  await prisma.course.deleteMany();
  await prisma.subject.deleteMany();
  await prisma.class.deleteMany();
  await prisma.user.deleteMany();

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash("password123", salt);

  // Create admin user
  const admin = await prisma.user.create({
    data: {
      name: "Dr. Admin",
      email: "admin@greeniq.edu",
      password: hashedPassword,
      phonenumber: "9999999999",
      classname: "Administration",
      role: "admin",
    },
  });
  console.log("✅ Admin created: admin@greeniq.edu / password123");

  // Create classes
  const classes = await Promise.all([
    prisma.class.create({ data: { name: "Class 9-A" } }),
    prisma.class.create({ data: { name: "Class 9-B" } }),
    prisma.class.create({ data: { name: "Class 10-A" } }),
    prisma.class.create({ data: { name: "Class 10-B" } }),
    prisma.class.create({ data: { name: "Class 11-A" } }),
    prisma.class.create({ data: { name: "Class 11-B" } }),
    prisma.class.create({ data: { name: "Class 12-A" } }),
    prisma.class.create({ data: { name: "Class 12-B" } }),
  ]);

  // Create subjects
  const subjects = await Promise.all([
    prisma.subject.create({ data: { name: "Mathematics", classId: classes[2].id } }),
    prisma.subject.create({ data: { name: "Physics", classId: classes[2].id } }),
    prisma.subject.create({ data: { name: "Chemistry", classId: classes[2].id } }),
    prisma.subject.create({ data: { name: "English", classId: classes[2].id } }),
    prisma.subject.create({ data: { name: "Computer Science", classId: classes[2].id } }),
    prisma.subject.create({ data: { name: "Biology", classId: classes[2].id } }),
  ]);

  // Create mentor/teacher users
  const mentorPassword = await bcrypt.hash("mentor123", salt);
  const mentors = await Promise.all([
    prisma.user.create({ data: { name: "Prof. Sarah Johnson", email: "sarah@greeniq.edu", password: mentorPassword, phonenumber: "9111111111", classname: "Class 10-A", role: "mentor" } }),
    prisma.user.create({ data: { name: "Dr. Michael Chen", email: "michael@greeniq.edu", password: mentorPassword, phonenumber: "9222222222", classname: "Class 10-A", role: "mentor" } }),
    prisma.user.create({ data: { name: "Dr. Emily Williams", email: "emily@greeniq.edu", password: mentorPassword, phonenumber: "9333333333", classname: "Class 10-B", role: "mentor" } }),
    prisma.user.create({ data: { name: "Prof. James Rodriguez", email: "james@greeniq.edu", password: mentorPassword, phonenumber: "9444444444", classname: "Class 10-A", role: "mentor" } }),
  ]);
  console.log("✅ Mentors created: mentor@greeniq.edu / mentor123");

  // Create student users
  const studentPassword = await bcrypt.hash("student123", salt);
  const studentNames = [
    { name: "Alice Johnson", email: "alice@example.com", phone: "9555555501", classname: "Class 10-A" },
    { name: "Bob Smith", email: "bob@example.com", phone: "9555555502", classname: "Class 10-A" },
    { name: "Charlie Davis", email: "charlie@example.com", phone: "9555555503", classname: "Class 9-A" },
    { name: "Diana Martinez", email: "diana@example.com", phone: "9555555504", classname: "Class 11-A" },
    { name: "Ethan Wilson", email: "ethan@example.com", phone: "9555555505", classname: "Class 12-B" },
    { name: "Fiona Brown", email: "fiona@example.com", phone: "9555555506", classname: "Class 9-B" },
    { name: "George Taylor", email: "george@example.com", phone: "9555555507", classname: "Class 10-A" },
    { name: "Hannah Lee", email: "hannah@example.com", phone: "9555555508", classname: "Class 11-B" },
  ];

  const students = await Promise.all(
    studentNames.map((s) =>
      prisma.user.create({
        data: {
          name: s.name,
          email: s.email,
          password: studentPassword,
          phonenumber: s.phone,
          classname: s.classname,
          role: "student",
          classes: { connect: classes.find((c) => c.name === s.classname) ? { id: classes.find((c) => c.name === s.classname).id } : undefined },
        },
      })
    )
  );
  console.log("✅ Students created: student@example.com / student123");

  // Connect students to their classes
  for (const student of students) {
    const cls = classes.find((c) => c.name === student.classname);
    if (cls) {
      await prisma.user.update({
        where: { id: student.id },
        data: { classes: { connect: { id: cls.id } } },
      });
    }
  }

  // Create attendance records
  const statuses = ["PRESENT", "ABSENT", "LATE", "EXCUSED"];
  const attendanceDates = Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    if (d.getDay() !== 0 && d.getDay() !== 6) return d;
    return null;
  }).filter(Boolean);

  for (const student of students) {
    for (const date of attendanceDates) {
      const status = Math.random() > 0.2 ? "PRESENT" : statuses[Math.floor(Math.random() * statuses.length)];
      const cls = classes.find((c) => c.name === student.classname);
      if (cls) {
        await prisma.attendance.create({
          data: { studentId: student.id, classId: cls.id, date, status, markedBy: admin.id },
        });
      }
    }
  }
  console.log(`✅ Created ${students.length * attendanceDates.length} attendance records`);

  // Create fee records
  const feeTypes = ["TUITION", "EXAM", "LAB", "LIBRARY", "SPORTS", "HOSTEL", "TRANSPORT"];
  for (const student of students) {
    for (const feeType of feeTypes.slice(0, 4)) {
      const amount = Math.floor(Math.random() * 5000) + 1000;
      const paidAmount = Math.random() > 0.3 ? amount : Math.floor(Math.random() * amount);
      const status = paidAmount >= amount ? "PAID" : paidAmount > 0 ? "PARTIAL" : "PENDING";
      const dueDate = new Date();
      dueDate.setMonth(dueDate.getMonth() + 1);
      await prisma.fee.create({
        data: {
          studentId: student.id,
          studentName: student.name,
          feeType,
          amount,
          paidAmount,
          dueDate,
          status,
          paymentDate: status === "PAID" ? new Date() : null,
          semester: "Semester 1",
          academicYear: "2024-2025",
        },
      });
    }
  }
  console.log(`✅ Created fee records for ${students.length} students`);

  // Create result records
  const examNames = ["Unit Test 1", "Unit Test 2", "Mid-Term Exam", "Weekly Quiz"];
  const subjectNames = ["Mathematics", "Physics", "Chemistry", "English", "Computer Science"];
  for (const student of students) {
    for (const examName of examNames) {
      for (const subject of subjectNames) {
        if (Math.random() > 0.3) {
          const totalMarks = examName === "Weekly Quiz" ? 20 : 100;
          const marksObtained = Math.floor(Math.random() * (totalMarks * 0.6)) + Math.floor(totalMarks * 0.3);
          const percentage = (marksObtained / totalMarks) * 100;
          const grade = percentage >= 90 ? "A+" : percentage >= 80 ? "A" : percentage >= 70 ? "B+" : percentage >= 60 ? "B" : percentage >= 50 ? "C" : "D";
          const examDate = new Date();
          examDate.setDate(examDate.getDate() - Math.floor(Math.random() * 60));
          await prisma.result.create({
            data: {
              studentId: student.id,
              examName,
              subject,
              marksObtained,
              totalMarks,
              grade,
              examDate,
              semester: "Semester 1",
            },
          });
        }
      }
    }
  }
  console.log(`✅ Created result records`);

  // Create notices
  const noticeData = [
    { title: "Mid-Term Examination Schedule Released", content: "The mid-term examinations for all classes will commence from March 15, 2024. Please check the schedule on the academic calendar page.", type: "EXAM", priority: "HIGH" },
    { title: "Annual Sports Day - Save the Date", content: "The annual sports day is scheduled for April 10, 2024. All students are encouraged to participate.", type: "EVENT", priority: "NORMAL" },
    { title: "Fee Payment Deadline Extended", content: "The deadline for tuition fee payment has been extended to March 5, 2024. Late payments will incur a penalty.", type: "FEE", priority: "URGENT" },
    { title: "Holiday Notice: Holi", content: "The institution will remain closed on March 25, 2024 on account of Holi.", type: "HOLIDAY", priority: "NORMAL" },
    { title: "New Computer Science Lab Inauguration", content: "The new state-of-the-art Computer Science lab will be inaugurated on February 28, 2024.", type: "GENERAL", priority: "NORMAL" },
    { title: "Important: Parent-Teacher Meeting", content: "The parent-teacher meeting for Class 10 and Class 12 will be held on March 2, 2024 at 10:00 AM.", type: "IMPORTANT", priority: "HIGH" },
  ];

  for (const notice of noticeData) {
    await prisma.notice.create({
      data: {
        title: notice.title,
        content: notice.content,
        type: notice.type,
        priority: notice.priority,
        authorId: admin.id,
        author: admin.name,
        targetRole: "all",
        published: true,
      },
    });
  }
  console.log(`✅ Created ${noticeData.length} notices`);

  // Log the seed
  await prisma.activityLog.create({
    data: {
      userId: admin.id,
      action: "SEED_DATA",
      resource: "System",
      details: "Demo data seeded successfully",
    },
  });

  console.log("\n🎉 Database seeded successfully!");
  console.log("\n📋 Login Credentials:");
  console.log("   Admin:  admin@greeniq.edu / password123");
  console.log("   Mentor: sarah@greeniq.edu / mentor123");
  console.log("   Mentor: michael@greeniq.edu / mentor123");
  console.log("   Student: alice@example.com / student123");
  console.log("   Student: bob@example.com / student123\n");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
