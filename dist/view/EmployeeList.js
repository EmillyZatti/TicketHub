"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prompt_sync_1 = __importDefault(require("prompt-sync"));
class EmployeeList {
    constructor(control) {
        this.control = control;
        this.prompt = (0, prompt_sync_1.default)();
    }
    list() {
        console.log("\n 1 - Lista Todos os Funcionarios \n 2 - Filtrar por nome \n 3 - Filtrar por ID");
        let aux = parseInt(this.prompt("Selecione uma das opcoes acima:"));
        switch (aux) {
            case 1:
                this.getAllEmployees();
                break;
            case 2:
                this.getEmployeeByName();
                break;
            case 3:
                this.getEmployeeById();
                break;
        }
    }
    getAllEmployees() {
        var _a;
        let arr = this.control.db.getAllEmployees();
        console.log("\n-----------------------\nLISTA DE FUNCIONARIOS\n-----------------------\n");
        for (let i = 0; i < arr.length; i++) {
            console.log(`ID: ${i} Nome:${(_a = arr[i]) === null || _a === void 0 ? void 0 : _a.getName()}`);
        }
    }
    getEmployeeByName() {
        var _a, _b, _c;
        let name = this.prompt(`Digite o nome do funcionario:`);
        let arr = this.control.db.getEmployee(name);
        for (let i = 0; i < arr.length; i++) {
            console.log(`
      Nome:${(_a = arr[i]) === null || _a === void 0 ? void 0 : _a.getName()}
      CPF:${(_b = arr[i]) === null || _b === void 0 ? void 0 : _b.getCpf()}
      Idade:${(_c = arr[i]) === null || _c === void 0 ? void 0 : _c.getAge()}`);
        }
    }
    getEmployeeById() {
        let id = parseInt(this.prompt(`Digite o ID do funcionario:`));
        let employee = this.control.db.getEmployee(id);
        console.log(`ID: ${id} Nome: ${employee.getName()}`);
    }
}
exports.default = EmployeeList;
//# sourceMappingURL=EmployeeList.js.map