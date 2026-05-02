import type {DeleteCustomerUseCase} from "../../application/use-cases/customer/delete-customer.usecase.ts";
import type {UpdateCustomerUseCase} from "../../application/use-cases/customer/update-customer.usescase.ts";
import type {GetCustomerByIdUseCase} from "../../application/use-cases/customer/get-customer-by-id.usecase.ts";
import type {GetCustomersUseCase} from "../../application/use-cases/customer/get-customers.usecase.ts";
import type {CreateCustomerUseCase} from "../../application/use-cases/customer/create-customer.usecase.ts";

export class CustomerController {
    constructor(
        private readonly createCustomer: CreateCustomerUseCase,
        private readonly getAllCustomers: GetCustomersUseCase,
        private readonly getByIdCustomer: GetCustomerByIdUseCase,
        private readonly updateCustomer: UpdateCustomerUseCase,
        private readonly deleteCustomer: DeleteCustomerUseCase
    ) {}

    async getAll() {
        try {
            const customers = await this.getAllCustomers.execute();

            return {
                success: true,
                data: customers
            };

        } catch (error) {
            return this.handleError(error);
        }
    }

    async getById(id: string) {
        try {
            const customer = await this.getByIdCustomer.execute(id);

            return {
                success: true,
                data: customer
            };

        } catch (error) {
            return this.handleError(error);
        }
    }

    async create(data: any) {
        try {
            this.validateCreate(data);

            const customer = await this.createCustomer.execute(data);

            return {
                success: true,
                data: customer
            };

        } catch (error) {
            return this.handleError(error);
        }
    }

    async update(id: string, data: any) {
        try {
            const customer = await this.updateCustomer.execute(id, data);

            return {
                success: true,
                data: customer
            };

        } catch (error) {
            return this.handleError(error);
        }
    }

    async delete(id: string) {
        try {
            await this.deleteCustomer.execute(id);

            return {
                success: true,
                data: null
            };

        } catch (error) {
            return this.handleError(error);
        }
    }

    private validateCreate(data: any) {
        if (!data.name) throw new Error("Customer name is required");
        if (!data.email) throw new Error("Email is required");
    }

    private handleError(error: any) {
        console.error(error);
        return {
            success: false,
            message: error.message || "Internal Server Error",
        };
    }
}