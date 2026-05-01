import { pgTable, varchar, boolean, integer, numeric, serial, timestamp } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const products = pgTable("products", {
    code: varchar("code", { length: 50 }).primaryKey(),
    description: varchar("description", { length: 255 }).notNull(),
    category: varchar("category", { length: 200 }).notNull(),
    price: numeric("price", { precision: 10, scale: 2 }).notNull(),
    stock: integer("stock").notNull(),
    taxable: boolean("taxable").notNull()
});

export const customers = pgTable("customers", {
    id: varchar("id", { length: 50 }).primaryKey(),
    name: varchar("name", { length: 200 }).notNull(),
    email: varchar("email", { length: 200 }).notNull()
});

export const orders = pgTable("orders", {
    id: serial("id").primaryKey(),
    customerId: varchar("customer_id", { length: 50 }).notNull(),
    createdAt: timestamp("created_at").defaultNow(),
});

export const orderDetails = pgTable("order_details", {
    id: serial("id").primaryKey(),
    orderId: integer("order_id").notNull(),
    productCode: varchar("product_code", { length: 50 }).notNull(),
    quantity: integer("quantity").notNull(),
    unitPrice: numeric("unit_price", { precision: 10, scale: 2 }).notNull(),
});

export const customersRelations = relations(customers, ({ many }) => ({
    orders: many(orders),
}));

export const ordersRelations = relations(orders, ({ one, many }) => ({
    customer: one(customers, {
        fields: [orders.customerId],
        references: [customers.id],
    }),
    details: many(orderDetails),
}));

export const orderDetailsRelations = relations(orderDetails, ({ one }) => ({
    order: one(orders, {
        fields: [orderDetails.orderId],
        references: [orders.id],
    }),
    product: one(products, {
        fields: [orderDetails.productCode],
        references: [products.code],
    }),
}));

export const productsRelations = relations(products, ({ many }) => ({
    orderDetails: many(orderDetails),
}));