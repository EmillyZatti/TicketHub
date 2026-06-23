"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prompt_sync_1 = __importDefault(require("prompt-sync"));
const TransportType_1 = require("../enuns/TransportType");
class TransportRegister {
    constructor(control) {
        this.prompt = (0, prompt_sync_1.default)();
        this.control = control;
    }
    addTransport() {
        let model;
        let seats = [];
        let capacity;
        console.log("1- Ônibus\n2- Avião");
        switch (this.prompt("Escolha o tipo de transporte: ")) {
            case "1":
                model = this.prompt("Digite o modelo do transporte:");
                capacity = parseInt(this.prompt("Digite a quantidade de assentos do transporte:"));
                for (let i = 0; i <= capacity; i++) {
                    seats.push(i);
                }
                let bus = this.control.getNewBus(model, capacity, TransportType_1.TransportType.ONIBUS);
                this.control.db.addNewTransport(bus);
                console.log("Onibus adicionado com sucesso!");
                break;
            case "2":
                model = this.prompt("Digite o modelo do transporte:");
                capacity = parseInt(this.prompt("Digite a quantidade de assentos do transporte:"));
                for (let i = 0; i <= capacity; i++) {
                    seats.push(i);
                }
                let plane = this.control.getNewPlane(model, capacity, TransportType_1.TransportType.AVIAO);
                this.control.db.addNewTransport(plane);
                console.log("Aviao adicionado com sucesso!");
                break;
            default:
                console.log("Tipo invalido!");
                return;
        }
    }
}
exports.default = TransportRegister;
//# sourceMappingURL=TransportRegister.js.map