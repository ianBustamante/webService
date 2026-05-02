import pool from "../database/connection";
import type { CustomerRepository } from "../../domain/repositories/customer.repository";
import type { Customer } from "../../domain/entities/customer.entity";

export class CustomerRepositoryImpl implements CustomerRepository {

    async create(customer: Customer): Promise<Customer> {
        const sql = `INSERT INTO customers (code, name, email) VALUES (?, ?, ?)`;

        await pool.query(sql, [customer.code, customer.name, customer.email]);

        return { ...customer };
    }

    async findAll(): Promise<Customer[]> {
        const [rows] = await pool.query("SELECT * FROM customers");

        return (rows as any[]).map(row => this.toDomain(row));
    }

    async findById(code: string): Promise<Customer | null> {
        const [rows] = await pool.query("SELECT * FROM customers WHERE code = ?", [code]);
        const items = rows as any[];

        return items.length > 0 ? this.toDomain(items[0]) : null;
    }

    async update(code: string, data: Partial<Customer>): Promise<Customer> {
        const fields: string[] = [];
        const values: any[] = [];

        if (data.name !== undefined) { fields.push("name = ?"); values.push(data.name); }
        if (data.email !== undefined) { fields.push("email = ?"); values.push(data.email); }

        if (fields.length > 0) {
            const sql = `UPDATE customers SET ${fields.join(", ")} WHERE code = ?`;
            values.push(code);
            await pool.query(sql, values);
        }

        const updated = await this.findById(code);

        if (!updated) throw new Error("Customer not found after update");

        return updated;
    }

    async delete(code: string): Promise<void> {
        await pool.query("DELETE FROM customers WHERE code = ?", [code]);
    }

    private toDomain(row: any): Customer {
        return {
            code: row.code,
            name: row.name,
            email: row.email,
            purchaseHistory: [],
        };
    }
}