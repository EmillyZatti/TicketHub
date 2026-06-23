"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Transport = void 0;
class Transport {
    constructor(model, capacity, transportType) {
        this.model = model;
        this.capacity = capacity;
        this.seats = new Array(capacity).fill(null);
        this.transportType = transportType;
    }
    getModel() {
        return this.model;
    }
    setModel(model) {
        this.model = model;
    }
    getSeats() {
        return this.seats;
    }
    getCapacity() {
        return this.capacity;
    }
    setCapacity(capacity) {
        this.capacity = capacity;
    }
    getTransportType() {
        return this.transportType;
    }
    setTransportType(transportType) {
        this.transportType = transportType;
    }
    showSeats() {
        this.seats.forEach((seat, index) => {
            if (seat === null) {
                console.log(`Assento ${index + 1}: Livre`);
            }
            else {
                console.log(`Assento ${index + 1}: Ocupado`);
            }
        });
    }
    reservationSeat(client, seatNumber) {
        try {
            if (seatNumber < 0 || seatNumber >= this.capacity) {
                throw new Error("Assento invalido");
            }
            if (this.seats[seatNumber] !== null) {
                throw new Error("Assento ocupado");
            }
            this.seats[seatNumber] = client;
            return true;
        }
        catch (error) {
            console.log(error);
            return false;
        }
        finally {
        }
    }
}
exports.Transport = Transport;
//# sourceMappingURL=Transport.js.map