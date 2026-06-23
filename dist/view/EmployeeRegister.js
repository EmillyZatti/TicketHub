"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prompt_sync_1 = __importDefault(require("prompt-sync"));
class EmployeeRegister {
    constructor(control) {
        this.control = control;
        this.prompt = (0, prompt_sync_1.default)();
    }
    addEmployee() {
        let aux = "S";
        do {
            try {
                let name = this.prompt("Digite o nome do colaborador:");
                this.control.personValidator.validateName(name);
                let cpf = this.prompt("DIgite o CPF do colaborador:");
                this.control.personValidator.validateCPF(cpf);
                let age = parseInt(this.prompt("Digite a idade do colaborador:"));
                let employee = this.control.getNewEmployee(name, cpf, age);
                this.control.db.addNewEmployee(employee);
                aux = this.prompt("Deseja cadastrar colaborador?: \nS = Sim \nN = Nao");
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
exports.default = EmployeeRegister;
//# sourceMappingURL=EmployeeRegister.js.map