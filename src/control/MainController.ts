import DataBase from "../db/Database";
import { Cities } from "../enuns/Cities";
import Bus from "../model/Bus";
import Client from "../model/Client";
import Employee from "../model/Employee";
import Plane from "../model/Plane";
import Ticket from "../model/Ticket";
import { Transport } from "../model/Transport";
import PersonValidator from "../service/PersonValidator";
import Sale from "../service/Sale";
import SalePriceCalculator from "../service/SalePriceCalculator";
import salePriceCalculator from "../service/SalePriceCalculator";
import MainScreen from "../view/MainScreen";

export default class MainController {
  public db: DataBase = new DataBase();
  public salePriceCalculator = new salePriceCalculator();
  public personValidator: PersonValidator = new PersonValidator();

  constructor() {
    new MainScreen(this);
  }

  public getNewClient(name: string, cpf: string, age: number) {
    return new Client(name, age, cpf);
  }

  public getNewBus(model: string, capacity: number, transportType: string) {
    return new Bus(model, capacity, transportType);
  }

  public getNewPlane(model: string, capacity: number, transportType: string) {
    return new Plane(model, capacity, transportType);
  }

  public getNewSale() {
    return new Sale(this.salePriceCalculator);
  }

  public getNewEmployee(name: string, cpf: string, age: number) {
    return new Employee(name, age, cpf);
  }

  public getNewTicket(
    client: Client,
    transport: Transport,
    travelDate: Date,
    origin: Cities,
    destination: Cities,
    seatNumber: number,
  ) {
    return new Ticket(
      client,
      transport,
      travelDate,
      origin,
      destination,
      seatNumber,
    );
  }

  public getSalePriceCalculator() {
    return new SalePriceCalculator();
  }
}
