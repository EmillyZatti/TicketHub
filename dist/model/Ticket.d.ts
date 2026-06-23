import { Cities } from "../enuns/Cities";
import Client from "./Client";
import { Transport } from "./Transport";
export default class Ticket {
    private client;
    private transport;
    private travelDate;
    private origin;
    private destination;
    private seatNumber;
    constructor(client: Client, transport: Transport, travelDate: Date, origin: Cities, destination: Cities, seatNumber: number);
    getPrice(): number;
    getClient(): Client;
    setClient(client: Client): void;
    getTransport(): Transport;
    setTransport(transport: Transport): void;
    getTravelDate(): Date;
    setTravelDate(travelDate: Date): void;
    getOrigin(): Cities;
    setOrigin(origin: Cities): void;
    getDestination(): Cities;
    setDestination(destination: Cities): void;
    getSeatNumber(): number;
    toString(): string;
}
//# sourceMappingURL=Ticket.d.ts.map