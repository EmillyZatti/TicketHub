"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prompt_sync_1 = __importDefault(require("prompt-sync"));
const ClientRegister_1 = __importDefault(require("./ClientRegister"));
const EmployeeRegister_1 = __importDefault(require("./EmployeeRegister"));
const SaleRegister_1 = __importDefault(require("./SaleRegister"));
const TransportRegister_1 = __importDefault(require("./TransportRegister"));
const EmployeeList_1 = __importDefault(require("./EmployeeList"));
class MainScreen {
    constructor(control) {
        this.control = control;
        this.clientRegister = new ClientRegister_1.default(control);
        this.employeeRegister = new EmployeeRegister_1.default(control);
        this.transportRegister = new TransportRegister_1.default(control);
        this.saleRegister = new SaleRegister_1.default(control);
        this.employeeList = new EmployeeList_1.default(control);
        this.prompt = (0, prompt_sync_1.default)();
        this.mainMenu();
    }
    mainMenu() {
        let continues = true;
        while (continues) {
            let choice = parseInt(this.prompt(`Escolha\n 1 - Cadastro para Cliente \n 2 - Cadastro de Colaborador \n 3 - Cadastro de Transporte \n 4 - Registro de Venda \n 5 - Listar Funcionarios \n 6 - Sair`));
            switch (choice) {
                case 1:
                    this.clientRegister.addClient();
                    break;
                case 2:
                    this.employeeRegister.addEmployee();
                    break;
                case 3:
                    this.transportRegister.addTransport();
                    break;
                case 4:
                    this.saleRegister.doSale();
                    break;
                case 5:
                    this.employeeList.list();
                    break;
                case 6:
                    return;
            }
        }
    }
}
exports.default = MainScreen;
//# sourceMappingURL=MainScreen.js.map