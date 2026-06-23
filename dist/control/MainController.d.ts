import DataBase from "../db/Database";
import { Cities } from "../enuns/Cities";
import Bus from "../model/Bus";
import Client from "../model/Client";
import Employee from "../model/Employee";
import Plane from "../model/Plane";
import Ticket from "../model/Ticket";
import { Transport } from "../model/Transport";
import PersonValidator from "../service/PersonValidator";
import Sale from "../service/Sale";
import SalePriceCalculator from "../service/SalePriceCalculator";
export default class MainController {
    db: DataBase;
    salePriceCalculator: SalePriceCalculator;
    personValidator: PersonValidator;
    constructor();
    getNewClient(name: string, cpf: string, age: number): Client;
    getNewBus(model: string, capacity: number, transportType: string): Bus;
    getNewPlane(model: string, capacity: number, transportType: string): Plane;
    getNewSale(): Sale;
    getNewEmployee(name: string, cpf: string, age: number): Employee;
    getNewTicket(client: Client, transport: Transport, travelDate: Date, origin: Cities, destination: Cities, seatNumber: number): Ticket;
    getSalePriceCalculator(): SalePriceCalculator;
}
//# sourceMappingURL=MainController.d.ts.map