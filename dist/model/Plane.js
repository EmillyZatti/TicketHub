"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Transport_1 = require("./Transport");
class Plane extends Transport_1.Transport {
    constructor(model, capacity, transportType) {
        super(model, capacity, transportType);
    }
    getPrice() {
        return 600;
    }
    setPrice(price) {
        this.price = price;
    }
    toString() {
        return `Modelo: ${this.getModel()} 
      Capacidade: ${this.getCapacity()}
      Assentos: ${this.getSeats()}
      Tipo de Transporte: ${this.getTransportType()}
      Preco: ${this.getPrice()}`;
    }
}
exports.default = Plane;
//# sourceMappingURL=Plane.js.map