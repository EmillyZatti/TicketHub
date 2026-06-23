import PromptSync from "prompt-sync";
import MainController from "../control/MainController";
import Employee from "../model/Employee";
import PersonValidator from "../service/PersonValidator";

export default class EmployeeRegister {
  private prompt;
  private control: MainController;

  constructor(control: MainController) {
    this.control = control;
    this.prompt = PromptSync();
  }

  public addEmployee(): void {
    let aux = "S";

    do {
      try {
        let name = this.prompt("Digite o nome do colaborador:");

        let cpf = this.prompt("Digite o CPF do colaborador:");

        let age = parseInt(this.prompt("Digite a idade do colaborador:"));

        let employee = this.control.getNewEmployee(name, cpf, age);
        let validator = new PersonValidator();
        validator.validate(employee);
        this.control.db.addNewEmployee(employee);

        aux = this.prompt("Deseja cadastrar colaborador?: \nS = Sim \nN = Nao");
      } catch (error) {
        console.error(error);
        console.log("Vamos tentar novamente!");
      } finally {
      }
    } while (aux.toUpperCase() === "S");
  }
}
