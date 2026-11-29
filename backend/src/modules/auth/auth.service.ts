import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import * as authRepository from "./auth.repository.js";
import type { LoginInput } from "./auth.schema.js";
import type { AuthUser } from "../../types/auth.js";

function getJwtSecret(): string {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
        throw new Error("Missing environment variable: JWT_SECRET");
    }

    return secret;
}

export async function login(input: LoginInput) {
    const user = await authRepository.getByEmail(input.email);

    if (!user) {
        throw new Error("Invalid email or password");
    }

    const isPasswordValid = await bcrypt.compare(input.password, user.passwordHash);

    if (!isPasswordValid) {
        throw new Error("Invalid email or password");
    }

    const authUser: AuthUser = {
        id: user.id,
        employeeCode: user.employeeCode,
        name: user.name,
        email: user.email,
        role: user.role,
    };

    const accessToken = jwt.sign(
        {
            sub: user.id,
            role: user.role,
        },
        getJwtSecret(),
        {
            expiresIn: "1h",
        }
    );

    return {
        user: authUser,
        accessToken,
        tokenType: "Bearer",
        expiresIn: 3600,
    };
}
