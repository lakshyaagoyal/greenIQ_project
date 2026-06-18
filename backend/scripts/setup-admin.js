/**
 * Super Admin Setup Script
 * 
 * Usage:
 *   node scripts/setup-admin.js                  # Interactive mode
 *   node scripts/setup-admin.js --email admin@greeniq.edu --password newpass  # Quick mode
 *   node scripts/setup-admin.js --list            # List all admin users
 * 
 * This script creates or promotes a user to super admin status.
 * It also logs the action for audit purposes.
 */

const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");
const readline = require("readline");

const prisma = new PrismaClient();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => resolve(answer));
  });
}

async function listAdmins() {
  const admins = await prisma.user.findMany({
    where: { role: "admin" },
    select: { id: true, name: true, email: true, role: true, createdAt: true, classname: true },
    orderBy: { createdAt: "desc" },
  });

  console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("  📋 Super Admin Accounts");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  
  if (admins.length === 0) {
    console.log("  No admin accounts found.");
  } else {
    admins.forEach((admin, i) => {
      console.log(`  ${i + 1}. ${admin.name} (${admin.email})`);
      console.log(`     Role: ${admin.role}  |  Created: ${admin.createdAt.toISOString().split("T")[0]}`);
      console.log(`     ID: ${admin.id}`);
      console.log("");
    });
  }
  console.log(`  Total: ${admins.length} admin(s)`);
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
}

async function setupAdmin(email, password, name, phonenumber) {
  // Check if user exists
  let user = await prisma.user.findUnique({ where: { email } });

  if (user) {
    console.log(`\n📋 User "${user.name}" (${email}) already exists with role: ${user.role}`);
    
    if (user.role === "admin") {
      console.log("✅ User is already an admin. Updating password if provided...");
    } else {
      console.log(`⬆️  Promoting user from "${user.role}" to "admin"...`);
    }

    // Update password if provided
    if (password) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      user = await prisma.user.update({
        where: { email },
        data: { 
          role: "admin",
          password: hashedPassword,
          ...(name ? { name } : {}),
          ...(phonenumber ? { phonenumber } : {}),
        },
      });
      console.log("✅ Password updated successfully.");
    } else {
      user = await prisma.user.update({
        where: { email },
        data: { role: "admin" },
      });
    }
  } else {
    // Create new admin user
    if (!password) {
      password = "admin123";
      console.log("📌 No password provided. Using default: admin123");
    }
    if (!name) name = "Super Admin";
    if (!phonenumber) phonenumber = "0000000000";

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        phonenumber,
        classname: "Administration",
        role: "admin",
      },
    });
    console.log("✅ New admin user created successfully.");
  }

  // Log the action
  await prisma.activityLog.create({
    data: {
      userId: user.id,
      action: "SUPER_ADMIN_SETUP",
      resource: `User:${user.id}`,
      details: `Super admin setup completed for ${email}`,
    },
  });

  console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
  console.log(`  ✅ Admin Setup Complete`);
  console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
  console.log(`  Name:     ${user.name}`);
  console.log(`  Email:    ${user.email}`);
  console.log(`  Role:     ${user.role}`);
  console.log(`  Phone:    ${user.phonenumber || "N/A"}`);
  console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`);

  return user;
}

async function main() {
  const args = process.argv.slice(2);

  if (args.includes("--list") || args.includes("-l")) {
    await listAdmins();
    process.exit(0);
  }

  if (args.includes("--email") || args.includes("-e")) {
    const emailIndex = args.indexOf("--email") >= 0 ? args.indexOf("--email") : args.indexOf("-e");
    const email = args[emailIndex + 1];
    const passwordIndex = args.indexOf("--password") >= 0 ? args.indexOf("--password") : args.indexOf("-p");
    const password = passwordIndex >= 0 ? args[passwordIndex + 1] : null;
    const nameIndex = args.indexOf("--name") >= 0 ? args.indexOf("--name") : args.indexOf("-n");
    const name = nameIndex >= 0 ? args[nameIndex + 1] : null;
    const phoneIndex = args.indexOf("--phone") >= 0 ? args.indexOf("--phone") : args.indexOf("--ph");
    const phone = phoneIndex >= 0 ? args[phoneIndex + 1] : null;

    if (!email) {
      console.error("❌ Error: --email flag requires an email address.");
      process.exit(1);
    }

    await setupAdmin(email, password, name, phone);
    process.exit(0);
  }

  // Interactive mode
  console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("  🛡️  Super Admin Setup Wizard");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

  const email = await ask("  Enter admin email: ");
  const password = await ask("  Enter password (leave blank for default 'admin123'): ");
  const name = await ask("  Enter name (leave blank for 'Super Admin'): ");
  const phonenumber = await ask("  Enter phone (optional): ");

  console.log("");
  await setupAdmin(
    email.trim(),
    password.trim() || null,
    name.trim() || null,
    phonenumber.trim() || null
  );

  rl.close();
}

main()
  .catch((e) => {
    console.error("❌ Setup failed:", e.message);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
