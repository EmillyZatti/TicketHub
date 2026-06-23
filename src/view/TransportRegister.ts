import PromptSync from "prompt-sync";
import MainController from "../control/MainController";
import { TransportType } from "../enuns/TransportType";

export default class TransportRegister {
  private prompt = PromptSync();
  private control: MainController;

  constructor(control: MainController) {
    this.control = control;
  }

  public addTransport(): void {
    let model;
    let seats: number[] = [];
    let capacity;

    console.log("1- Ônibus\n2- Avião");
    switch (this.prompt("Escolha o tipo de transporte: ")) {
      case "1":
        model = this.prompt("Digite o modelo do transporte:");
        capacity = parseInt(
          this.prompt("Digite a quantidade de assentos do transporte:"),
        );
        for (let i = 0; i <= capacity; i++) {
          seats.push(i);
        }
        let bus = this.control.getNewBus(model, capacity, TransportType.ONIBUS);
        this.control.db.addNewTransport(bus);
        console.log("Onibus adicionado com sucesso!");
        break;
      case "2":
        model = this.prompt("Digite o modelo do transporte:");
        capacity = parseInt(
          this.prompt("Digite a quantidade de assentos do transporte:"),
        );
        for (let i = 0; i <= capacity; i++) {
          seats.push(i);
        }
        let plane = this.control.getNewPlane(
          model,
          capacity,
          TransportType.AVIAO,
        );
        this.control.db.addNewTransport(plane);
        console.log("Aviao adicionado com sucesso!");
        break;
      default:
        console.log("Tipo invalido!");
        return;
    }
  }
}
