"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const CalculatorOperation_1 = require("../enuns/CalculatorOperation");
class Sale {
    constructor(calculator) {
        this.tickets = [];
        this.salePrice = 0;
        this.calculator = calculator;
    }
    addTicketOnSale(ticket) {
        this.tickets.push(ticket);
        let price = this.calculator.calculate(ticket, 1, CalculatorOperation_1.CalculatorOperation.ADICAO);
        this.salePrice += price;
    }
    getTickets() {
        return this.tickets;
    }
    getClient() {
        return this.client;
    }
    setClient(client) {
        this.client = client;
    }
    getEmployee() {
        return this.employee;
    }
    setEmployee(employee) {
        this.employee = employee;
    }
    getStatus() {
        return this.status;
    }
    setStatus(status) {
        this.status = status;
    }
    getSalePrice() {
        return this.salePrice;
    }
    toString() {
        var _a, _b, _c, _d, _e, _f;
        let saleItensData = "";
        let saleData = `
    Vendedor:
              ${this.employee.toString()}
    
    Cliente: 
              ${this.client.toString()}
    Valor Total da Compra: ${this.getSalePrice()}
    Produtos Vendidos:
    `;
        for (let i = 0; i < this.tickets.length; i++) {
            saleItensData += ` Cidade Origem: 
        ${(_a = this.tickets[i]) === null || _a === void 0 ? void 0 : _a.getOrigin()}
        
        Cidade Destino: 
        ${(_b = this.tickets[i]) === null || _b === void 0 ? void 0 : _b.getDestination()}
        
        Data da Viagem:
        ${(_c = this.tickets[i]) === null || _c === void 0 ? void 0 : _c.getTravelDate()}
        
        Transporte: 
        ${(_d = this.tickets[i]) === null || _d === void 0 ? void 0 : _d.getTransport().getModel()}
        
        Assento:
        ${(_e = this.tickets[i]) === null || _e === void 0 ? void 0 : _e.getSeatNumber()}
        
        Valor do ticket:
        ${(_f = this.tickets[i]) === null || _f === void 0 ? void 0 : _f.getPrice()}
        `;
        }
        return saleData + saleItensData;
    }
}
exports.default = Sale;
//# sourceMappingURL=Sale.js.map