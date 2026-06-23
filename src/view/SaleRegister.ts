import PromptSync from "prompt-sync";
import MainController from "../control/MainController";
import Ticket from "../model/Ticket";
import { SaleStatus } from "../enuns/SaleStatus";
import Client from "../model/Client";
import Employee from "../model/Employee";
import { Cities } from "../enuns/Cities";
import Sale from "../service/Sale";
import PdfGenerator from "../service/PdfGenerator";

export default class SaleRegister {
  private prompt = PromptSync();
  private control: MainController;
  private tickets: Ticket[];

  public constructor(control: MainController) {
    this.control = control;
    this.tickets = [];
  }

  public doSale(): void {
    let sale = new Sale(this.control.getSalePriceCalculator());
    let client = this.addClient();
    let employee = this.addEmployee();
    let aux = "S";

    sale.setClient(client);
    sale.setEmployee(employee);

    do {
      this.addTicketOnSale(client, sale);
      aux = this.prompt(
        "Deseja enviar mais algum ticket? : \nS = Sim \nN = Nao",
      );
    } while (aux.toUpperCase() === "S");

    sale.setStatus(SaleStatus.PENDENTE);
    this.payment(sale);
    sale.setStatus(SaleStatus.REALIZADA);

    const pdfGenerator = new PdfGenerator();
    pdfGenerator.generateSalePdf(sale);

    this.control.db.addNewSale(sale);

    console.log(sale.toString());
  }

  public addClient(): Client {
    let clients: Client[] = this.control.db.getAllClients();
    console.log("\n------------------\nLISTA DE CLIENTES\n------------------");
    for (let i = 0; i < clients.length; i++) {
      console.log(`ID: ${i} Nome: ${clients[i]?.getName()}\n`);
    }

    let clientOption: number;
    do {
      clientOption = parseInt(
        this.prompt(`\Digite o ID do cliente que esta fazendo a compra:`),
        10,
      );
    } while (isNaN(clientOption) || !Number.isInteger(clientOption));
    let clientSelected = this.control.db.getClient(clientOption);
    console.log("--------------------------------------");
    console.log(`cliente selecionado: ${clientSelected.getName()} \n`);
    return clientSelected;
  }

  public addEmployee(): Employee {
    let employees: Employee[] = this.control.db.getAllEmployees();
    console.log(
      "\n-----------------------\nLISTA DE FUNCIONARIOS\n-----------------------",
    );
    for (let i = 0; i < employees.length; i++) {
      console.log(`ID: ${i} Nome: ${employees[i]?.getName()}`);
    }
    while (true) {
      let employeeOption = parseInt(
        this.prompt("\nDigite o ID do funcionario:"),
      );

      let employee = employees[employeeOption];

      if (employee) {
        console.log(`Funcionario selecionado: ${employee.getName()}`);

        return employee;
      }

      console.log("Valor invalido");
    }
  }

  public addTicketOnSale(cli: Client, sale: Sale) {
    let client = cli;
    let cities = Object.values(Cities);
    let transports = this.control.db.getAllTransport();
    let origin!: Cities;
    let travelDate = new Date();
    let destination!: Cities;
    let originID;
    let destinationID;
    let transport;

    console.log("\n----------------\nCidades\n----------------");
    for (let i = 0; i < cities.length; i++) {
      console.log(`ID ${i} Nome: ${cities[i]}`);
    }

    do {
      originID = parseInt(this.prompt("Digite o ID da cidade de origem:"));
      destinationID = parseInt(
        this.prompt("Digite o ID da cidade de destino:"),
      );

      if (originID === destinationID) {
        console.log(
          "As cidades de origem e destino nao podem ser iguais! Vamos tentar novamente",
        );
      } else {
        origin = cities[originID] as Cities;
        destination = cities[destinationID] as Cities;
      }
    } while (originID === destinationID);

    console.log("\n----------------\nTransportes\n----------------");

    for (let i = 0; i < transports.length; i++) {
      console.log(`ID: ${i} Nome: ${transports[i]?.getModel()}`);
    }

    let transportID = parseInt(this.prompt("Digite o ID do transporte: "));

    transport = transports[transportID];

    if (!transport) {
      console.log("Transporte invalido");
      return;
    }

    let seatNumber;
    let reserved = false;

    do {
      transport.showSeats();
      seatNumber = parseInt(this.prompt("Escolha o assento: ")) - 1;
      reserved = transport.reservationSeat(client, seatNumber);
    } while (!reserved);

    let ticket = this.control.getNewTicket(
      client,
      transport,
      travelDate,
      origin,
      destination,
      seatNumber,
    );
    ticket.setOrigin(origin);
    ticket.setDestination(destination);
    this.tickets.push(ticket);
    sale.addTicketOnSale(ticket);
  }

  public payment(sale: Sale) {
    let choice = this.prompt(
      `Valor a pagar: ${sale.getSalePrice()} \nEscolha a forma de Pagamento: \n1 - PIX \n2 - CREDITO \n3 - DEBITO \n4 - DINHEIRO`,
    );

    switch (choice) {
      case "1":
        console.log("Pagamento Efetuado");
        break;
      case "2":
        console.log("Pagamento Efetuado");
        break;
      case "3":
        console.log("Pagamento Efetuado");
        break;
      case "4":
        let value = parseFloat(this.prompt("Digite o valor recebido:"));
        if (value > sale.getSalePrice()) {
          console.log(`Troco: R$ ${value - sale.getSalePrice()}`);
        }
        console.log("Pagamento Efetuado");
        break;
      default:
        console.log("Valor invalido");
        break;
    }
  }
}
