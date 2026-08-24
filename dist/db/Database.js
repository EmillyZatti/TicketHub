"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Bus_1 = __importDefault(require("../model/Bus"));
const Plane_1 = __importDefault(require("../model/Plane"));
const MyError_1 = __importDefault(require("../service/MyError"));
class DataBase {
    constructor() {
        this.transportDB = [];
        this.clientDB = [];
        this.employeeDB = [];
        this.saleDB = [];
        this.ticketDB = [];
    }
    getEmployee(value) {
        if (typeof value === "number") {
            if (!this.employeeDB[value]) {
                throw new MyError_1.default("Funcionario Inexistente");
            }
            return this.employeeDB[value];
        }
        return this.employeeDB.filter((employee) => employee.getName().toLowerCase() === value.toLowerCase());
    }
    addNewClient(client) {
        this.clientDB.push(client);
    }
    getClient(id) {
        if (!this.clientDB[id]) {
            throw new Error(`Cliente Inexistente`);
        }
        return this.clientDB[id];
    }
    getAllClients() {
        return this.clientDB;
    }
    addNewEmployee(employee) {
        this.employeeDB.push(employee);
    }
    getAllEmployees() {
        return this.employeeDB;
    }
    addNewTransport(transport) {
        return this.transportDB.push(transport);
    }
    getAllTransport() {
        return this.transportDB;
    }
    getAllPlanes() {
        return this.getAllTransport().filter((transport) => transport instanceof Plane_1.default);
    }
    getPlaneByModel(model) {
        return this.getAllTransport().filter((transport) => transport.getModel() === model);
    }
    getAllBus() {
        return this.getAllTransport().filter((transport) => transport instanceof Bus_1.default);
    }
    getBusByModel(model) {
        return this.getAllTransport().filter((transport) => transport.getModel() === model);
    }
    addNewSale(sale) {
        this.saleDB.push(sale);
    }
    getSale(index) {
        return this.saleDB[index];
    }
    getSales() {
        return this.saleDB;
    }
    getTickets() {
        return this.ticketDB;
    }
}
exports.default = DataBase;
//# sourceMappingURL=Database.js.map