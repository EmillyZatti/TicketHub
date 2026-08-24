import Bus from "../model/Bus";
import Client from "../model/Client";
import Employee from "../model/Employee";
import Plane from "../model/Plane";
import Ticket from "../model/Ticket";
import { Transport } from "../model/Transport";
import Sale from "../service/Sale";
export default class DataBase {
    private transportDB;
    private clientDB;
    private employeeDB;
    private saleDB;
    private ticketDB;
    getEmployee(id: number): Employee;
    getEmployee(name: string): Employee[];
    addNewClient(client: Client): void;
    getClient(id: number): Client;
    getAllClients(): Client[];
    addNewEmployee(employee: Employee): void;
    getAllEmployees(): Employee[];
    addNewTransport(transport: Transport): number;
    getAllTransport(): Transport[];
    getAllPlanes(): Plane[];
    getPlaneByModel(model: string): Plane[];
    getAllBus(): Bus[];
    getBusByModel(model: string): Bus[];
    addNewSale(sale: Sale): void;
    getSale(index: number): Sale;
    getSales(): Sale[];
    getTickets(): Ticket[];
}
//# sourceMappingURL=Database.d.ts.map