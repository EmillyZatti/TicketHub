import MainController from "../control/MainController";
import PromptSync from "prompt-sync";

export default class EmployeeList {
  private control: MainController;
  private prompt;
  constructor(control: MainController) {
    this.control = control;
    this.prompt = PromptSync();
  }

  public list() {
    console.log(
      "\n 1 - Lista Todos os Funcionarios \n 2 - Filtrar por nome \n 3 - Filtrar por ID",
    );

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

  public getAllEmployees() {
    let arr = this.control.db.getAllEmployees();

    console.log(
      "\n-----------------------\nLISTA DE FUNCIONARIOS\n-----------------------\n",
    );

    for (let i = 0; i < arr.length; i++) {
      console.log(`ID: ${i} Nome:${arr[i]?.getName()}`);
    }
  }

  public getEmployeeByName() {
    let name = this.prompt(`Digite o nome do funcionario:`);
    let arr = this.control.db.getEmployee(name);

    for (let i = 0; i < arr.length; i++) {
      console.log(`
      Nome:${arr[i]?.getName()}
      CPF:${arr[i]?.getCpf()}
      Idade:${arr[i]?.getAge()}`);
    }
  }

  public getEmployeeById() {
    let id = parseInt(this.prompt(`Digite o ID do funcionario:`));
    let employee = this.control.db.getEmployee(id);
    console.log(`ID: ${id} Nome: ${employee.getName()}`);
  }
}
