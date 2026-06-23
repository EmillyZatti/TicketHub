import MainController from "../control/MainController";
import Client from "../model/Client";
import Employee from "../model/Employee";
import Sale from "../service/Sale";
export default class SaleRegister {
    private prompt;
    private control;
    private tickets;
    constructor(control: MainController);
    doSale(): void;
    addClient(): Client;
    addEmployee(): Employee;
    addTicketOnSale(cli: Client, sale: Sale): void;
    payment(sale: Sale): void;
}
//# sourceMappingURL=SaleRegister.d.ts.map