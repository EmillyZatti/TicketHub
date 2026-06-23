"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Database_1 = __importDefault(require("../db/Database"));
const Bus_1 = __importDefault(require("../model/Bus"));
const Client_1 = __importDefault(require("../model/Client"));
const Employee_1 = __importDefault(require("../model/Employee"));
const Plane_1 = __importDefault(require("../model/Plane"));
const Ticket_1 = __importDefault(require("../model/Ticket"));
const PersonValidator_1 = __importDefault(require("../service/PersonValidator"));
const Sale_1 = __importDefault(require("../service/Sale"));
const SalePriceCalculator_1 = __importDefault(require("../service/SalePriceCalculator"));
const SalePriceCalculator_2 = __importDefault(require("../service/SalePriceCalculator"));
const MainScreen_1 = __importDefault(require("../view/MainScreen"));
class MainController {
    constructor() {
        this.db = new Database_1.default();
        this.salePriceCalculator = new SalePriceCalculator_2.default();
        this.personValidator = new PersonValidator_1.default();
        new MainScreen_1.default(this);
    }
    getNewClient(name, cpf, age) {
        return new Client_1.default(name, age, cpf);
    }
    getNewBus(model, capacity, transportType) {
        return new Bus_1.default(model, capacity, transportType);
    }
    getNewPlane(model, capacity, transportType) {
        return new Plane_1.default(model, capacity, transportType);
    }
    getNewSale() {
        return new Sale_1.default(this.salePriceCalculator);
    }
    getNewEmployee(name, cpf, age) {
        return new Employee_1.default(name, age, cpf);
    }
    getNewTicket(client, transport, travelDate, origin, destination, seatNumber) {
        return new Ticket_1.default(client, transport, travelDate, origin, destination, seatNumber);
    }
    getSalePriceCalculator() {
        return new SalePriceCalculator_1.default();
    }
}
exports.default = MainController;
//# sourceMappingURL=MainController.js.map