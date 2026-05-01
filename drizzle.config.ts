import { defineConfig } from "drizzle-kit";

export default defineConfig({
    // 1. Le decimos dónde está tu código de las tablas
    schema: "./src/infraestructure/database/schema.ts",

    // 2. Le decimos que ahora hablamos el idioma de Postgres
    dialect: "postgresql",

    // 3. Le damos las llaves para entrar a la base de datos
    dbCredentials: {
        url: "postgres://postgres:0@localhost:5432/sales_db",
    },

    verbose: true,
    strict: true,
});