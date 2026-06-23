import MyError from "../service/MyError";
import Client from "./Client";

export abstract class Transport {
  abstract getPrice(): number;
  abstract toString(): string;

  protected model: string;
  protected seats: (Client | null)[];
  private capacity: number;
  private transportType: string;
  protected price!: number;

  constructor(model: string, capacity: number, transportType: string) {
    this.model = model;
    this.capacity = capacity;
    this.seats = new Array(capacity).fill(null);
    this.transportType = transportType;
  }

  getModel(): string {
    return this.model;
  }

  setModel(model: string) {
    this.model = model;
  }

  getSeats(): (Client | null)[] {
    return this.seats;
  }

  getCapacity(): number {
    return this.capacity;
  }

  setCapacity(capacity: number) {
    this.capacity = capacity;
  }

  getTransportType(): string {
    return this.transportType;
  }

  setTransportType(transportType: string) {
    this.transportType = transportType;
  }

  showSeats() {
    this.seats.forEach((seat, index) => {
      if (seat === null) {
        console.log(`Assento ${index + 1}: Livre`);
      } else {
        console.log(`Assento ${index + 1}: Ocupado`);
      }
    });
  }

  reservationSeat(client: Client, seatNumber: number): boolean {
    try {
      if (seatNumber < 0 || seatNumber >= this.capacity) {
        throw new MyError("Assento invalido");
      }

      if (this.seats[seatNumber] !== null) {
        throw new MyError("Assento ocupado");
      }

      this.seats[seatNumber] = client;

      return true;
    } catch (error) {
      console.log(error);
      return false;
    }
  }
}
