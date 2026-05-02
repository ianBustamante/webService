import pool from "../database/connection";

import type { ProductRepository } from "../../domain/repositories/product.repository";
import { Product } from "../../domain/entities/product.entity";

export class ProductRepositoryImpl implements ProductRepository {

    async create(product: Product): Promise<Product> {
        if (!product.code) {
            throw new Error("Product code is required");
        }

        const sql = `INSERT INTO products (code, description, category, price, stock, taxable) 
                     VALUES (?, ?, ?, ?, ?, ?)`;

        // En MariaDB, boolean se guarda como 1 o 0
        const isTaxable = product.taxable ? 1 : 0;

        await pool.query(sql, [
            product.code,
            product.description,
            product.category,
            product.price,
            product.stock,
            isTaxable
        ]);

        return product;
    }

    async findAll(): Promise<Product[]> {
        // Ejecutamos la consulta y sacamos las filas (rows)
        const [rows] = await pool.query("SELECT * FROM products");

        return (rows as any[]).map(row => this.toDomain(row));
    }

    async findByCode(code: string): Promise<Product | null> {
        const [rows] = await pool.query("SELECT * FROM products WHERE code = ?", [code]);
        const items = rows as any[];

        return items.length > 0 ? this.toDomain(items[0]) : null;
    }

    async update(code: string, data: Partial<Product>): Promise<Product> {
        // Construimos el UPDATE de forma dinámica
        const fields: string[] = [];
        const values: any[] = [];

        if (data.description !== undefined) { fields.push("description = ?"); values.push(data.description); }
        if (data.category !== undefined) { fields.push("category = ?"); values.push(data.category); }
        if (data.price !== undefined) { fields.push("price = ?"); values.push(data.price); }
        if (data.stock !== undefined) { fields.push("stock = ?"); values.push(data.stock); }
        if (data.taxable !== undefined) { fields.push("taxable = ?"); values.push(data.taxable ? 1 : 0); }

        if (fields.length > 0) {
            const sql = `UPDATE products SET ${fields.join(", ")} WHERE code = ?`;
            values.push(code); // Añadimos el código al final para el WHERE
            await pool.query(sql, values);
        }

        const updated = await this.findByCode(code);

        if (!updated) {
            throw new Error("Product not found after update");
        }

        return updated;
    }

    async delete(code: string): Promise<void> {
        await pool.query("DELETE FROM products WHERE code = ?", [code]);
    }

    // 🔥 Mapper DB → Domain
    private toDomain(row: any): Product {
        return new Product(
            row.code,
            row.description,
            row.category,
            Number(row.price),
            row.stock,
            Boolean(row.taxable) // Convertimos el 1 o 0 de MariaDB a Boolean para tu App
        );
    }
}