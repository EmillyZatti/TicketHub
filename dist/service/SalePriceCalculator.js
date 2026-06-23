"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const CalculatorOperation_1 = require("../enuns/CalculatorOperation");
class SalePriceCalculator {
    constructor() {
        this.price = 0;
    }
    calculate(ticket, quantity, operation) {
        if (operation === CalculatorOperation_1.CalculatorOperation.ADICAO) {
            this.price = ticket.getPrice() * quantity;
            return this.price;
        }
        if (operation === CalculatorOperation_1.CalculatorOperation.SUBTRACAO) {
            this.price = ticket.getPrice() * quantity;
            return this.price;
        }
        return 0;
    }
}
exports.default = SalePriceCalculator;
//# sourceMappingURL=SalePriceCalculator.js.map