// import { config } from "dotenv";
// import { drizzle } from 'drizzle-orm/neon-http';
// import { schema } from './schema';

// config({ path: ".env" }); // or .env.local

// export const db = drizzle(process.env.DATABASE_URL!, { schema });

// drizzle.ts - Configuration pour PostgreSQL local
import { config } from "dotenv";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { schema } from "./schema";

config({ path: ".env" }); // or .env.local

// Connexion PostgreSQL locale
const connectionString = process.env.DATABASE_URL!;
const sql = postgres(connectionString);

export const db = drizzle(sql, { schema });
