"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prompt_sync_1 = __importDefault(require("prompt-sync"));
class ClientRegister {
    constructor(control) {
        this.control = control;
        this.prompt = (0, prompt_sync_1.default)();
    }
    addClient() {
        let aux = "S";
        do {
            try {
                let name = this.prompt("Digite o nome do Cliente:");
                this.control.personValidator.validateName(name);
                let cpf = this.prompt("Digite o cpf do Cliente:");
                this.control.personValidator.validateCPF(cpf);
                let age = parseInt(this.prompt("Digite a idade do Cliente:"));
                let client = this.control.getNewClient(name, cpf, age);
                this.control.db.addNewClient(client);
                aux = this.prompt("Deseja Cadastrar mais um Cliente? \nS = Sim \nN = Nao");
            }
            catch (error) {
                console.error(error);
                console.log("Vamos tentar novamente!");
            }
            finally {
            }
        } while (aux === "S");
    }
}
exports.default = ClientRegister;
//# sourceMappingURL=ClientRegister.js.map