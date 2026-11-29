
import type { OpenAPIV3 } from "openapi-types";

export const swaggerSpec: OpenAPIV3.Document = {
    openapi: "3.0.3",

    info: {
        title: "Car Management API",
        version: "1.0.0",
        description: "API documentation for Car Management System",
    },

    servers: [
        {
            url: "http://localhost:3000",
            description: "Local development server",
        },
    ],

    components: {
        securitySchemes: {
            bearerAuth: {
                type: "http",
                scheme: "bearer",
                bearerFormat: "JWT",
            },
        },

        schemas: {
            LoginRequest: {
                type: "object",
                required: ["email", "password"],
                properties: {
                    email: {
                        type: "string",
                        format: "email",
                        example: "admin@example.com",
                    },
                    password: {
                        type: "string",
                        example: "password123",
                    },
                },
            },

            CarRequest: {
                type: "object",
                required: ["licensePlate", "brand", "model"],
                properties: {
                    licensePlate: {
                        type: "string",
                        example: "กข-1234",
                    },
                    brand: {
                        type: "string",
                        example: "Toyota",
                    },
                    model: {
                        type: "string",
                        example: "Camry",
                    },
                    note: {
                        type: "string",
                        nullable: true,
                        example: "Company vehicle",
                    },
                },
            },
        },
    },

    paths: {
        "/api/auth/login": {
            post: {
                tags: ["Authentication"],
                summary: "Login",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/LoginRequest",
                            },
                        },
                    },
                },
                responses: {
                    "200": { description: "Login successful" },
                    "400": { description: "Invalid request body" },
                    "401": { description: "Invalid email or password" },
                },
            },
        },

        "/api/cars": {
            get: {
                tags: ["Cars"],
                summary: "Get all cars",
                security: [{ bearerAuth: [] }],
                responses: {
                    "200": { description: "Cars retrieved successfully" },
                    "401": { description: "Unauthorized" },
                },
            },

            post: {
                tags: ["Cars"],
                summary: "Create a car",
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/CarRequest",
                            },
                        },
                    },
                },
                responses: {
                    "201": { description: "Car created successfully" },
                    "400": { description: "Invalid input or duplicate license plate" },
                    "401": { description: "Unauthorized" },
                },
            },
        },

        "/api/cars/{id}": {
            get: {
                tags: ["Cars"],
                summary: "Get car by ID",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "string", format: "uuid" },
                    },
                ],
                responses: {
                    "200": { description: "Car retrieved successfully" },
                    "404": { description: "Car not found" },
                },
            },

            put: {
                tags: ["Cars"],
                summary: "Update a car",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "string", format: "uuid" },
                    },
                ],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/CarRequest",
                            },
                        },
                    },
                },
                responses: {
                    "200": { description: "Car updated successfully" },
                    "400": { description: "Invalid input" },
                    "404": { description: "Car not found" },
                },
            },

            delete: {
                tags: ["Cars"],
                summary: "Delete a car (soft delete)",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "string", format: "uuid" },
                    },
                ],
                responses: {
                    "200": { description: "Car deleted successfully" },
                    "404": { description: "Car not found" },
                },
            },
        },

        "/api/cars/{id}/history": {
            get: {
                tags: ["Car History"],
                summary: "Get car history",
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: "id",
                        in: "path",
                        required: true,
                        schema: { type: "string", format: "uuid" },
                    },
                ],
                responses: {
                    "200": { description: "Car history retrieved successfully" },
                    "404": { description: "Car not found" },
                },
            },
        },
    },
};
