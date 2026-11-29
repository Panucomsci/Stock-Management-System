import "dotenv/config";
import bcrypt from "bcryptjs";
import { pool } from "../config/database.js";

async function setAdminPassword() {
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
        throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD are required");
    }

    if (password.length < 8) {
        throw new Error("Password must be at least 8 characters");
    }

    try {
        const passwordHash = await bcrypt.hash(password, 12);

        const [result] = await pool.execute(
            `UPDATE users
             SET passwordHash = ?, updatedAt = NOW(3)
             WHERE email = ? AND role = 'ADMIN'`,
            [passwordHash, email]
        );

        console.log("Admin password updated successfully");
    } finally {
        await pool.end();
    }
}

setAdminPassword().catch((error) => {
    console.error("Failed to update admin password:", error);
    process.exitCode = 1;
});
