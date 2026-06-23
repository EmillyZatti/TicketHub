import { Transport } from "./Transport";

export default class Bus extends Transport {
  constructor(model: string, capacity: number, transportType: string) {
    super(model, capacity, transportType);
  }
  getPrice(): number {
    return 150;
  }

  setPrice(price: number): void {
    this.price = price;
  }

  toString(): string {
    return `Modelo: ${this.getModel()} 
      Capacidade: ${this.getCapacity()}
      Assentos: ${this.getSeats()}
      Tipo de Transporte: ${this.getTransportType()}
      Preco: ${this.getPrice()}`;
  }
}
