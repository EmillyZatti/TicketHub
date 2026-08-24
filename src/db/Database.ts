import Bus from "../model/Bus";
import Client from "../model/Client";
import Employee from "../model/Employee";
import Plane from "../model/Plane";
import Ticket from "../model/Ticket";
import { Transport } from "../model/Transport";
import MyError from "../service/MyError";
import Sale from "../service/Sale";

export default class DataBase {
  private transportDB: Transport[] = [];
  private clientDB: Client[] = [];
  private employeeDB: Employee[] = [];
  private saleDB: Sale[] = [];
  private ticketDB: Ticket[] = [];

  public getEmployee(id: number): Employee;
  public getEmployee(name: string): Employee[];

  public getEmployee(value: number | string): Employee | Employee[] {
    if (typeof value === "number") {
      if (!this.employeeDB[value]) {
        throw new MyError("Funcionario Inexistente");
      }

      return this.employeeDB[value];
    }

    return this.employeeDB.filter(
      (employee) => employee.getName().toLowerCase() === value.toLowerCase(),
    );
  }

  public addNewClient(client: Client) {
    this.clientDB.push(client);
  }

  public getClient(id: number): Client {
    if (!this.clientDB[id]) {
      throw new Error(`Cliente Inexistente`);
    }

    return this.clientDB[id];
  }

  public getAllClients(): Client[] {
    return this.clientDB;
  }

  public addNewEmployee(employee: Employee) {
    this.employeeDB.push(employee);
  }

  public getAllEmployees(): Employee[] {
    return this.employeeDB;
  }

  public addNewTransport(transport: Transport) {
    return this.transportDB.push(transport);
  }

  public getAllTransport(): Transport[] {
    return this.transportDB;
  }

  public getAllPlanes(): Plane[] {
    return this.getAllTransport().filter(
      (transport) => transport instanceof Plane,
    );
  }

  public getPlaneByModel(model: string): Plane[] {
    return this.getAllTransport().filter(
      (transport): transport is Plane => transport.getModel() === model,
    );
  }

  public getAllBus(): Bus[] {
    return this.getAllTransport().filter(
      (transport) => transport instanceof Bus,
    );
  }

  public getBusByModel(model: string): Bus[] {
    return this.getAllTransport().filter(
      (transport): transport is Bus => transport.getModel() === model,
    );
  }

  public addNewSale(sale: Sale) {
    this.saleDB.push(sale);
  }

  public getSale(index: number): Sale {
    return this.saleDB[index]!;
  }

  public getSales(): Sale[] {
    return this.saleDB;
  }

  public getTickets(): Ticket[] {
    return this.ticketDB;
  }
}
