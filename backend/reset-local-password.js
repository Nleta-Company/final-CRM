import "dotenv/config";
import bcrypt from "bcrypt";
import prisma from "./src/config/prisma.js";

const email = "info@nleta.org.in";
const newPassword = "Nleta@12345";

try {
  const passwordHash = await bcrypt.hash(newPassword, 12);

  const user = await prisma.user.update({
    where: { email },
    data: { passwordHash, status: "ACTIVE" },
    select: { email: true, status: true },
  });

  console.log("Password reset successful:", user);
} catch (error) {
  console.error("Password reset failed:", error);
} finally {
  await prisma.$disconnect();
}
