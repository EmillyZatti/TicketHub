import PromptSync from "prompt-sync";
import MainController from "../control/MainController";
import ClientRegister from "./ClientRegister";
import EmployeeRegister from "./EmployeeRegister";
import SaleRegister from "./SaleRegister";
import TransportRegister from "./TransportRegister";
import EmployeeList from "./EmployeeList";

export default class MainScreen {
  private control: MainController;
  private clientRegister: ClientRegister;
  private employeeRegister: EmployeeRegister;
  private transportRegister: TransportRegister;
  private saleRegister: SaleRegister;
  private employeeList: EmployeeList;
  private prompt;

  constructor(control: MainController) {
    this.control = control;
    this.clientRegister = new ClientRegister(control);
    this.employeeRegister = new EmployeeRegister(control);
    this.transportRegister = new TransportRegister(control);
    this.saleRegister = new SaleRegister(control);
    this.employeeList = new EmployeeList(control);
    this.prompt = PromptSync();
    this.mainMenu();
  }

  private mainMenu(): void {
    let continues: boolean = true;

    while (continues) {
      let choice = parseInt(
        this.prompt(
          `Escolha\n 1 - Cadastro para Cliente \n 2 - Cadastro de Colaborador \n 3 - Cadastro de Transporte \n 4 - Registro de Venda \n 5 - Listar Funcionarios \n 6 - Sair`,
        ),
      );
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
