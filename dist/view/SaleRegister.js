"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prompt_sync_1 = __importDefault(require("prompt-sync"));
const SaleStatus_1 = require("../enuns/SaleStatus");
const Cities_1 = require("../enuns/Cities");
const Sale_1 = __importDefault(require("../service/Sale"));
const PdfGenerator_1 = __importDefault(require("../service/PdfGenerator"));
class SaleRegister {
    constructor(control) {
        this.prompt = (0, prompt_sync_1.default)();
        this.control = control;
        this.tickets = [];
    }
    doSale() {
        let sale = new Sale_1.default(this.control.getSalePriceCalculator());
        let client = this.addClient();
        let employee = this.addEmployee();
        let aux = "S";
        sale.setClient(client);
        sale.setEmployee(employee);
        do {
            this.addTicketOnSale(client, sale);
            aux = this.prompt("Deseja enviar mais algum ticket? : \nS = Sim \nN = Nao");
        } while (aux.toUpperCase() === "S");
        sale.setStatus(SaleStatus_1.SaleStatus.PENDENTE);
        this.payment(sale);
        sale.setStatus(SaleStatus_1.SaleStatus.REALIZADA);
        const pdfGenerator = new PdfGenerator_1.default();
        pdfGenerator.generateSalePdf(sale);
        this.control.db.addNewSale(sale);
        console.log(sale.toString());
    }
    addClient() {
        var _a;
        let clients = this.control.db.getAllClients();
        console.log("\n------------------\nLISTA DE CLIENTES\n------------------");
        for (let i = 0; i < clients.length; i++) {
            console.log(`ID: ${i} Nome: ${(_a = clients[i]) === null || _a === void 0 ? void 0 : _a.getName()}\n`);
        }
        let clientOption;
        do {
            clientOption = parseInt(this.prompt(`\Digite o ID do cliente que esta fazendo a compra:`), 10);
        } while (isNaN(clientOption) || !Number.isInteger(clientOption));
        let clientSelected = this.control.db.getClient(clientOption);
        console.log("--------------------------------------");
        console.log(`cliente selecionado: ${clientSelected.getName()} \n`);
        return clientSelected;
    }
    addEmployee() {
        var _a;
        let employees = this.control.db.getAllEmployees();
        console.log("\n-----------------------\nLISTA DE FUNCIONARIOS\n-----------------------");
        for (let i = 0; i < employees.length; i++) {
            console.log(`ID: ${i} Nome: ${(_a = employees[i]) === null || _a === void 0 ? void 0 : _a.getName()}`);
        }
        while (true) {
            let employeeOption = parseInt(this.prompt("\nDigite o ID do funcionario:"));
            let employee = employees[employeeOption];
            if (employee) {
                console.log(`Funcionario selecionado: ${employee.getName()}`);
                return employee;
            }
            console.log("Valor invalido");
        }
    }
    addTicketOnSale(cli, sale) {
        var _a;
        let client = cli;
        let cities = Object.values(Cities_1.Cities);
        let transports = this.control.db.getAllTransport();
        let origin;
        let travelDate = new Date();
        let destination;
        let originID;
        let destinationID;
        let transport;
        console.log("\n----------------\nCidades\n----------------");
        for (let i = 0; i < cities.length; i++) {
            console.log(`ID ${i} Nome: ${cities[i]}`);
        }
        do {
            originID = parseInt(this.prompt("Digite o ID da cidade de origem:"));
            destinationID = parseInt(this.prompt("Digite o ID da cidade de destino:"));
            if (originID === destinationID) {
                console.log("As cidades de origem e destino nao podem ser iguais! Vamos tentar novamente");
            }
            else {
                origin = cities[originID];
                destination = cities[destinationID];
            }
        } while (originID === destinationID);
        console.log("\n----------------\nTransportes\n----------------");
        for (let i = 0; i < transports.length; i++) {
            console.log(`ID: ${i} Nome: ${(_a = transports[i]) === null || _a === void 0 ? void 0 : _a.getModel()}`);
        }
        let transportID = parseInt(this.prompt("Digite o ID do transporte: "));
        transport = transports[transportID];
        if (!transport) {
            console.log("Transporte invalido");
            return;
        }
        let seatNumber;
        let reserved = false;
        do {
            transport.showSeats();
            seatNumber = parseInt(this.prompt("Escolha o assento: ")) - 1;
            reserved = transport.reservationSeat(client, seatNumber);
        } while (!reserved);
        let ticket = this.control.getNewTicket(client, transport, travelDate, origin, destination, seatNumber);
        ticket.setOrigin(origin);
        ticket.setDestination(destination);
        this.tickets.push(ticket);
        sale.addTicketOnSale(ticket);
    }
    payment(sale) {
        let choice = this.prompt(`Valor a pagar: ${sale.getSalePrice()} \nEscolha a forma de Pagamento: \n1 - PIX \n2 - CREDITO \n3 - DEBITO \n4 - DINHEIRO`);
        switch (choice) {
            case "1":
                console.log("Pagamento Efetuado");
                break;
            case "2":
                console.log("Pagamento Efetuado");
                break;
            case "3":
                console.log("Pagamento Efetuado");
                break;
            case "4":
                let value = parseFloat(this.prompt("Digite o valor recebido:"));
                if (value > sale.getSalePrice()) {
                    console.log(`Troco: R$ ${value - sale.getSalePrice()}`);
                }
                console.log("Pagamento Efetuado");
                break;
            default:
                console.log("Valor invalido");
                break;
        }
    }
}
exports.default = SaleRegister;
//# sourceMappingURL=SaleRegister.js.map