import { SaleStatus } from "../enuns/SaleStatus";
import Client from "../model/Client";
import Employee from "../model/Employee";
import Ticket from "../model/Ticket";
import SalePriceCalculator from "./SalePriceCalculator";
export default class Sale {
    private tickets;
    private client;
    private employee;
    private status;
    private calculator;
    private salePrice;
    constructor(calculator: SalePriceCalculator);
    addTicketOnSale(ticket: Ticket): void;
    getTickets(): Ticket[];
    getClient(): Client;
    setClient(client: Client): void;
    getEmployee(): Employee;
    setEmployee(employee: Employee): void;
    getStatus(): SaleStatus;
    setStatus(status: SaleStatus): void;
    getSalePrice(): number;
    toString(): string;
}
//# sourceMappingURL=Sale.d.ts.map