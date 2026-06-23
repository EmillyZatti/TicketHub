"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Ticket {
    constructor(client, transport, travelDate, origin, destination, seatNumber) {
        this.client = client;
        this.transport = transport;
        this.travelDate = travelDate;
        this.origin = origin;
        this.destination = destination;
        this.seatNumber = seatNumber;
    }
    getPrice() {
        return this.transport.getPrice();
    }
    getClient() {
        return this.client;
    }
    setClient(client) {
        this.client = client;
    }
    getTransport() {
        return this.transport;
    }
    setTransport(transport) {
        this.transport = transport;
    }
    getTravelDate() {
        return this.travelDate;
    }
    setTravelDate(travelDate) {
        this.travelDate = travelDate;
    }
    getOrigin() {
        return this.origin;
    }
    setOrigin(origin) {
        this.origin = origin;
    }
    getDestination() {
        return this.destination;
    }
    setDestination(destination) {
        this.destination = destination;
    }
    getSeatNumber() {
        return this.seatNumber + 1;
    }
    toString() {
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
exports.default = Ticket;
//# sourceMappingURL=Ticket.js.map