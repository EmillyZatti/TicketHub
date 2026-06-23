import { CalculatorOperation } from "../enuns/CalculatorOperation";
import { PaymentMethod } from "../enuns/PaymentMethod";
import { SaleStatus } from "../enuns/SaleStatus";
import Client from "../model/Client";
import Employee from "../model/Employee";
import Ticket from "../model/Ticket";
import SalePriceCalculator from "./SalePriceCalculator";

export default class Sale {
  private tickets: Ticket[] = [];
  private client!: Client;
  private employee!: Employee;
  private status!: SaleStatus;
  private calculator: SalePriceCalculator;
  private salePrice: number = 0;

  constructor(calculator: SalePriceCalculator) {
    this.calculator = calculator;
  }

  public addTicketOnSale(ticket: Ticket): void {
    this.tickets.push(ticket);
    let price = this.calculator.calculate(
      ticket,
      1,
      CalculatorOperation.ADICAO,
    );
    this.salePrice += price;
  }

  public getTickets(): Ticket[] {
    return this.tickets;
  }

  public getClient(): Client {
    return this.client;
  }

  public setClient(client: Client) {
    this.client = client;
  }

  public getEmployee(): Employee {
    return this.employee;
  }

  public setEmployee(employee: Employee) {
    this.employee = employee;
  }

  public getStatus(): SaleStatus {
    return this.status;
  }

  public setStatus(status: SaleStatus) {
    this.status = status;
  }

  public getSalePrice(): number {
    return this.salePrice;
  }

  public toString(): string {
    let saleItensData = "";
    let saleData = `
    Vendedor:
              ${this.employee.toString()}
    
    Cliente: 
              ${this.client.toString()}
    Valor Total da Compra: ${this.getSalePrice()}
    Produtos Vendidos:
    `;

    for (let i = 0; i < this.tickets.length; i++) {
      saleItensData += ` Cidade Origem: 
        ${this.tickets[i]?.getOrigin()}
        
        Cidade Destino: 
        ${this.tickets[i]?.getDestination()}
        
        Data da Viagem:
        ${this.tickets[i]?.getTravelDate()}
        
        Transporte: 
        ${this.tickets[i]?.getTransport().getModel()}
        
        Assento:
        ${this.tickets[i]?.getSeatNumber()}
        
        Valor do ticket:
        ${this.tickets[i]?.getPrice()}
        `;
    }

    return saleData + saleItensData;
  }
}
