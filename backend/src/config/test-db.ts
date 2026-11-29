
import "dotenv/config";
import { pool } from "./database.js";

async function testDatabase() {
    try {
        const [rows] = await pool.query("SELECT 1 AS connected");

        console.log("MySQL connected");
        console.log(rows);
    } catch (error) {
        console.error("MySQL failed:", error);
        process.exitCode = 1;
    } finally {
        await pool.end();
    }
}

testDatabase();
