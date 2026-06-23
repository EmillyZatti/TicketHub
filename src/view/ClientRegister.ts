import PromptSync from "prompt-sync";
import MainController from "../control/MainController";
import PersonValidator from "../service/PersonValidator";

export default class ClientRegister {
  private prompt;
  private control: MainController;

  constructor(control: MainController) {
    this.control = control;
    this.prompt = PromptSync();
  }

  public addClient(): void {
    let aux = "S";

    do {
      try {
        let name = this.prompt("Digite o nome do Cliente:");
        let cpf = this.prompt("Digite o cpf do Cliente:");
        let age = parseInt(this.prompt("Digite a idade do Cliente:"));

        let client = this.control.getNewClient(name, cpf, age);
        let validator = new PersonValidator();
        validator.validate(client);

        this.control.db.addNewClient(client);
        aux = this.prompt(
          "Deseja Cadastrar mais um Cliente? \nS = Sim \nN = Nao",
        );
      } catch (error) {
        console.error(error);
        console.log("Vamos tentar novamente!");
      } finally {
      }
    } while (aux.toUpperCase() === "S");
  }
}
