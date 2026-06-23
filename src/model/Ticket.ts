import { Cities } from "../enuns/Cities";
import Client from "./Client";
import { Transport } from "./Transport";

export default class Ticket {
  constructor(
    private client: Client,
    private transport: Transport,
    private travelDate: Date,
    private origin: Cities,
    private destination: Cities,
    private seatNumber: number,
  ) {}

  getPrice(): number {
    return this.transport.getPrice();
  }

  getClient(): Client {
    return this.client;
  }

  setClient(client: Client) {
    this.client = client;
  }

  getTransport(): Transport {
    return this.transport;
  }

  setTransport(transport: Transport) {
    this.transport = transport;
  }

  getTravelDate(): Date {
    return this.travelDate;
  }

  setTravelDate(travelDate: Date) {
    this.travelDate = travelDate;
  }

  getOrigin(): Cities {
    return this.origin;
  }

  setOrigin(origin: Cities) {
    this.origin = origin;
  }

  getDestination(): Cities {
    return this.destination;
  }

  setDestination(destination: Cities) {
    this.destination = destination;
  }

  getSeatNumber(): number {
    return this.seatNumber + 1;
  }

  toString(): string {
    return `
          Cliente: ${this.getClient()}
          Origem: ${this.getOrigin()} 
          Destino: ${this.getDestination()}  
          Transporte: ${this.getTransport()}  
          Assento: ${this.getSeatNumber()}
          Data da Viagem: ${this.getTravelDate()}
          Preco: ${this.getPrice()}`;
  }
}
