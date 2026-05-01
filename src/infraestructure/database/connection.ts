import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

// Conexión a la base de datos sales_db
const connectionString = 'postgres://postgres:0@localhost:5432/sales_db';

const client = postgres(connectionString, { prepare: false });
export const db = drizzle(client, { schema });